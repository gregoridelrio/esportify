"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"

type CourtMapProps = {
  courtName: string
  latitude: number
  longitude: number
}

export function CourtMap({
  courtName,
  latitude,
  longitude,
}: CourtMapProps) {
  const [isMapLoaded, setIsMapLoaded] = useState(false)

  return (
    <div className="h-80 w-full overflow-hidden rounded-xl">
      {isMapLoaded ? (
        <iframe
          title={`Ubicación de ${courtName}`}
          src={`https://www.google.com/maps?q=${latitude},${longitude}&output=embed`}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 bg-slate-100 px-6 text-center">
          <MapPin className="h-10 w-10 text-slate-500" />

          <div className="space-y-1">
            <p className="font-semibold text-slate-800">
              Mapa no cargado
            </p>
            <p className="text-sm text-slate-600">
              Pulsa el botón para cargar el mapa de esta pista.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsMapLoaded(true)}
            className="rounded-full bg-[#006b47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00563a]"
          >
            Cargar mapa
          </button>
        </div>
      )}
    </div>
  )
}
