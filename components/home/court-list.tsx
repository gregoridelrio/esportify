"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { calculateDistance } from "@/lib/distance"
import {
  Bookmark,
  Droplets,
  MapPin,
  Navigation,
} from "lucide-react"

type Court = {
  id: string
  name: string
  sport: string
  neighborhood: string | null
  address: string | null
  latitude: number
  longitude: number
  description: string | null
  amenities: string[]
  imageUrl: string | null
}

type CourtListProps = {
  location: {
    latitude: number
    longitude: number
  } | null
}

export function CourtList({ location }: CourtListProps) {
  const [courts, setCourts] = useState<Court[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchCourts() {
      const supabase = createClient()

      const [{ data, error }, { data: images, error: imagesError }] =
        await Promise.all([
          supabase.rpc("get_courts"),
          supabase
            .from("court_images")
            .select("court_id, storage_path, display_order")
            .order("display_order", { ascending: true }),
        ])

      if (error) {
        setError("No se han podido cargar las pistas.")
        setLoading(false)
        console.error("Error al cargar las pistas:", error)
        return
      }

      if (imagesError) {
        console.error("Error al cargar las imágenes:", imagesError)
      }

      const firstImageByCourt = new Map<string, string>()

      for (const image of images ?? []) {
        if (!firstImageByCourt.has(image.court_id)) {
          const { data: publicUrl } = supabase.storage
            .from("court-images")
            .getPublicUrl(image.storage_path)

          firstImageByCourt.set(image.court_id, publicUrl.publicUrl)
        }
      }

      setCourts(
        (data as Court[]).map((court) => ({
          ...court,
          imageUrl: firstImageByCourt.get(court.id) ?? null,
        })),
      )
      setLoading(false)
    }

    fetchCourts()
  }, [])
  if (loading) {
    return (
      <section id="explorar" className="py-8 text-center text-sm text-[#626879]">
        Cargando pistas...
      </section>
    )
  }

  if (error) {
    return (
      <section id="explorar" className="py-8 text-center text-sm text-red-600">
        {error}
      </section>
    )
  }
  const sortedCourts = location
    ? [...courts].sort((a, b) => {
        const distanceA = calculateDistance(location, {
          latitude: a.latitude,
          longitude: a.longitude,
        })

        const distanceB = calculateDistance(location, {
          latitude: b.latitude,
          longitude: b.longitude,
        })

        return distanceA - distanceB
      })
    : courts

  return (
    <section
      id="explorar"
      aria-labelledby="courts-heading"
      className="space-y-6"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sortedCourts.map((court) => {
  console.log("ID de la pista:", court.id)

  return (
          <article
            key={court.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
          >
          <div className="relative aspect-[16/10] overflow-hidden bg-[#eaedff]">
            {court.imageUrl ? (
              <img
                src={court.imageUrl}
                alt={`Fotografía de ${court.name}`}
                className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center"
              >
                <MapPin
                  size={40}
                  strokeWidth={1.3}
                  className="text-[#006b47]/50"
                />
              </div>
            )}

              <span className="absolute left-3 top-3 rounded-md bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#131b2e] shadow-sm backdrop-blur">
                {court.neighborhood}
              </span>

              <button
                type="button"
                aria-label={`Guardar ${court.name} en favoritos`}
                className="absolute right-3 top-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#131b2e] shadow-sm transition-colors hover:text-red-600"
              >
                <Bookmark size={18} />
              </button>

              <span className="absolute bottom-3 left-3 rounded bg-[#c3f400] px-2 py-1 text-[11px] font-bold text-[#161e00]">
                Espacio público
              </span>
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5">
              <div>
                <div className="mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#006b47]">
                    {court.sport}
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#131b2e] transition-colors group-hover:text-[#006b47]">
                  {court.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#626879]">
                  {court.description}
                </p>
              </div>

              <div className="mt-auto space-y-3 border-t border-[#e5e7eb] pt-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[#626879]">
                  {court.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="inline-flex items-center gap-1"
                    >
                      <Droplets size={14} className="text-[#006b47]" />
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#006b47]">
                    <MapPin size={15} />
                    {location
                      ? `A ${calculateDistance(location, {
                          latitude: court.latitude,
                          longitude: court.longitude,
                        }).toLocaleString("es-ES", {
                          maximumFractionDigits: 1,
                        })} km`
                      : "Pulsa Cerca de mí"}
                  </span>

                  <button
                    type="button"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#eaedff] px-3.5 py-2 text-sm font-semibold text-[#131b2e] transition-colors hover:bg-[#006b47] hover:text-white"
                  >
                    <Navigation size={15} />
                    Cómo llegar
                  </button>
                </div>
              </div>
            </div>
          </article>
        )
})}
      </div>
    </section>
  )
}
