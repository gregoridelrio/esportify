"use client"

import { calculateDistance } from "@/lib/distance"
import {
  Bookmark,
  Droplets,
  MapPin,
  Navigation,
  Star,
} from "lucide-react"

const courts = [
  {
    id: 1,
    name: "Mesas de ping-pong del parque",
    sport: "Ping Pong",
    neighborhood: "Poblenou",
    address: "Parc del Poblenou, Barcelona",
    latitude: 41.3996,
    longitude: 2.2047,
    description:
      "Un espacio al aire libre para disfrutar de una partida de ping-pong con amigos.",
    amenities: ["Fuente de agua"],
  },
  {
    id: 2,
    name: "Zona de calistenia",
    sport: "Calistenia",
    neighborhood: "Gràcia",
    address: "Parc de la Creueta del Coll, Barcelona",
    latitude: 41.4185,
    longitude: 2.1485,
    description:
      "Entrena al aire libre y aprovecha las instalaciones para tu rutina de ejercicio.",
    amenities: ["Espacio al aire libre"],
  },
  {
    id: 3,
    name: "Pista de petanca",
    sport: "Petanca",
    neighborhood: "Eixample",
    address: "Barcelona",
    latitude: 41.3874,
    longitude: 2.1686,
    description:
      "Un lugar para reunirse, practicar petanca y disfrutar del deporte en el barrio.",
    amenities: ["Espacio al aire libre"],
  },
]

type CourtListProps = {
  location: {
    latitude: number
    longitude: number
  } | null
}

export function CourtList({ location }: CourtListProps) {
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
        {sortedCourts.map((court) => (
          <article
            key={court.id}
            className="group flex flex-col overflow-hidden rounded-xl border border-[#e5e7eb] bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#eaedff]">
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              >
                <MapPin
                  size={40}
                  strokeWidth={1.3}
                  className="text-[#006b47]/50"
                />
              </div>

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
        ))}
      </div>
    </section>
  )
}
