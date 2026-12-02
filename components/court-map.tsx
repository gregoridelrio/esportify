"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"
import { useCookieConsent } from "@/components/cookie-consent"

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
  const { preferences, openCookieSettings } = useCookieConsent()

  const canLoadMap = preferences?.externalServices === true

  function handleMapClick() {
    if (canLoadMap) {
      setIsMapLoaded(true)
    } else {
      openCookieSettings()
    }
  }

  return (
    <div className="h-80 w-full overflow-hidden rounded-xl">
      {canLoadMap && isMapLoaded ? (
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
              {canLoadMap
                ? "Tu consentimiento está guardado. Puedes cargar el mapa cuando quieras."
                : "Para utilizar Google Maps, primero debes aceptar los servicios externos en las preferencias de cookies."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleMapClick}
            className="rounded-full bg-[#006b47] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00563a]"
          >
            {canLoadMap
              ? "Cargar mapa"
              : preferences
                ? "Gestionar preferencias"
                : "Configurar cookies"}
          </button>
        </div>
      )}
    </div>
  )
}
