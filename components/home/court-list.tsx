"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { calculateDistance } from "@/lib/distance"
import Link from "next/link"
import {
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
  searchTerm: string
  selectedSports: string[]
  selectedNeighborhoods: string[]
  onAvailableFiltersChange: (
    sports: string[],
    neighborhoods: string[],
  ) => void
}

export function CourtList({
  location,
  searchTerm,
  selectedSports,
  selectedNeighborhoods,
  onAvailableFiltersChange,
}: CourtListProps) {
  const [courts, setCourts] = useState<Court[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [visibleCount, setVisibleCount] = useState(3)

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

      const mappedCourts = ((data ?? []) as Court[]).map((court) => ({
        ...court,
        imageUrl: firstImageByCourt.get(court.id) ?? null,
      }))

      setCourts(mappedCourts)

      const availableSports = [
        ...new Set(mappedCourts.map((court) => court.sport)),
      ].sort((a, b) => a.localeCompare(b, "es"))

      const availableNeighborhoods = [
        ...new Set(
          mappedCourts
            .map((court) => court.neighborhood)
            .filter(
              (neighborhood): neighborhood is string =>
                Boolean(neighborhood),
            ),
        ),
      ].sort((a, b) => a.localeCompare(b, "es"))

      onAvailableFiltersChange(
        availableSports,
        availableNeighborhoods,
      )

      setLoading(false)
    }

    fetchCourts()
  }, [])

  useEffect(() => {
    setVisibleCount(3)
  }, [searchTerm, selectedSports, selectedNeighborhoods])

  if (loading) {
    return (
      <section
        id="explorar"
        className="py-8 text-center text-sm text-[#626879]"
      >
        Cargando pistas...
      </section>
    )
  }

  if (error) {
    return (
      <section
        id="explorar"
        className="py-8 text-center text-sm text-red-600"
      >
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

  const normalizeText = (value: string) =>
    value
      .toLocaleLowerCase("es")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()

  const filteredCourts = sortedCourts.filter((court) => {
    const term = normalizeText(searchTerm)

    const matchesSearch =
      !term ||
      [
        court.name,
        court.sport,
        court.neighborhood,
        court.address,
        court.description,
      ].some((value) =>
        value ? normalizeText(value).includes(term) : false,
      )

    const matchesSport =
      selectedSports.length === 0 ||
      selectedSports.some(
        (sport) => normalizeText(sport) === normalizeText(court.sport),
      )

    const matchesNeighborhood =
      selectedNeighborhoods.length === 0 ||
      selectedNeighborhoods.some(
        (neighborhood) =>
          court.neighborhood !== null &&
          normalizeText(neighborhood) ===
            normalizeText(court.neighborhood),
      )

    return matchesSearch && matchesSport && matchesNeighborhood
  })

  const visibleCourts: Court[] = filteredCourts.slice(0, visibleCount)

  return (
    <section
      id="explorar"
      aria-labelledby="courts-heading"
      className="space-y-6"
    >
      {filteredCourts.length === 0 && (
        <p className="py-8 text-center text-sm text-[#626879]">
          No se han encontrado pistas que coincidan con tu búsqueda.
        </p>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleCourts.map((court) => (
          <article
            key={court.id}
            className="group relative flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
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
                      <Droplets
                        size={14}
                        className="text-[#006b47]"
                      />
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

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${court.latitude},${court.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-20 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#eaedff] px-3.5 py-2 text-sm font-semibold text-[#131b2e] transition-colors hover:bg-[#006b47] hover:text-white"
                  >
                    <Navigation size={15} />
                    Cómo llegar
                  </a>
                </div>
              </div>
            </div>

            <Link
              href={`/courts/${court.id}`}
              aria-label={`Ver detalles de ${court.name}`}
              className="absolute inset-0 z-10 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006b47]"
            />
          </article>
        ))}
      </div>

      {filteredCourts.length > visibleCount && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((current) => current + 3)}
            className="rounded-xl bg-[#006b47] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005239] cursor-pointer"
          >
            Cargar más canchas
          </button>
        </div>
      )}
    </section>
  )
}
