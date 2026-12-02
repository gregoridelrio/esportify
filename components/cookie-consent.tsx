"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"

type CookiePreferences = {
  externalServices: boolean
}

type CookieConsentContextType = {
  preferences: CookiePreferences | null
  isReady: boolean
  openCookieSettings: () => void
}

const STORAGE_KEY = "esportify-cookie-consent"

const CookieConsentContext =
  createContext<CookieConsentContextType | null>(null)

export function useCookieConsent() {
  const context = useContext(CookieConsentContext)

  if (!context) {
    throw new Error(
      "useCookieConsent debe utilizarse dentro de CookieConsentProvider"
    )
  }

  return context
}

type CookieConsentProviderProps = {
  children: ReactNode
}

export function CookieConsentProvider({
  children,
}: CookieConsentProviderProps) {
  const [preferences, setPreferences] =
    useState<CookiePreferences | null>(null)

  const [isReady, setIsReady] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [showConfiguration, setShowConfiguration] = useState(false)
  const [externalServices, setExternalServices] = useState(false)

  useEffect(() => {
    try {
      const storedConsent = localStorage.getItem(STORAGE_KEY)

      if (storedConsent) {
        const parsed = JSON.parse(storedConsent)

        if (
          parsed.version === 1 &&
          typeof parsed.externalServices === "boolean"
        ) {
          setPreferences({
            externalServices: parsed.externalServices,
          })
          setExternalServices(parsed.externalServices)
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }

    setIsReady(true)
  }, [])

  function savePreferences(nextPreferences: CookiePreferences) {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          version: 1,
          ...nextPreferences,
        })
      )
    } catch {
      // Si el navegador bloquea el almacenamiento,
      // mantenemos la elección durante esta sesión.
    }

    setPreferences(nextPreferences)
    setExternalServices(nextPreferences.externalServices)
    setIsSettingsOpen(false)
    setShowConfiguration(false)
  }

  function acceptAll() {
    savePreferences({
      externalServices: true,
    })
  }

  function rejectOptional() {
    savePreferences({
      externalServices: false,
    })
  }

  function openCookieSettings() {
    setExternalServices(preferences?.externalServices ?? false)
    setIsSettingsOpen(true)
    setShowConfiguration(true)
  }

  const showBanner = isReady && (!preferences || isSettingsOpen)

  return (
    <CookieConsentContext.Provider
      value={{
        preferences,
        isReady,
        openCookieSettings,
      }}
    >
      {children}

      {showBanner && (
        <div
          className="fixed inset-x-0 bottom-0 z-[100] border-t border-gray-200 bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
          role="dialog"
          aria-label="Preferencias de cookies"
          aria-modal="false"
        >
          <div className="mx-auto max-w-7xl px-5 py-6 md:px-10">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-lg font-bold text-[#131b2e]">
                  Tu privacidad importa
                </h2>

                <p className="text-sm leading-relaxed text-gray-600">
                  Utilizamos tecnologías necesarias para el funcionamiento
                  de Esportify. Si nos das permiso, también podremos cargar
                  servicios externos como Google Maps, que pueden utilizar
                  cookies y tratar información de tu dispositivo.
                </p>

                <p className="text-sm text-gray-600">
                  Puedes consultar nuestra{" "}
                  <a
                    href="/cookie-policy"
                    className="font-medium text-[#006b47] underline underline-offset-2"
                  >
                    política de cookies
                  </a>
                  .
                </p>
              </div>

              {!showConfiguration ? (
                <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
                  <button
                    type="button"
                    onClick={acceptAll}
                    className="rounded-full bg-[#006b47] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00563a]"
                  >
                    Aceptar todas
                  </button>

                  <button
                    type="button"
                    onClick={rejectOptional}
                    className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-[#131b2e] transition-colors hover:bg-gray-50"
                  >
                    Rechazar
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowConfiguration(true)}
                    className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-[#131b2e] transition-colors hover:bg-gray-50"
                  >
                    Configurar
                  </button>
                </div>
              ) : (
                <div className="w-full space-y-4 lg:max-w-md">
                  <div className="rounded-lg border border-gray-200 p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="font-semibold text-[#131b2e]">
                          Cookies técnicas necesarias
                        </p>
                        <p className="text-sm text-gray-600">
                          Permiten el funcionamiento y la seguridad de
                          Esportify.
                        </p>
                        <span className="text-xs font-medium text-[#006b47]">
                          Siempre activas
                        </span>
                      </div>
                    </div>
                  </div>

                  <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-gray-200 p-4">
                    <input
                      type="checkbox"
                      checked={externalServices}
                      onChange={(event) =>
                        setExternalServices(event.target.checked)
                      }
                      className="mt-1 h-4 w-4 accent-[#006b47]"
                    />

                    <span className="space-y-1">
                      <span className="block font-semibold text-[#131b2e]">
                        Servicios externos
                      </span>
                      <span className="block text-sm text-gray-600">
                        Permite cargar servicios como Google Maps, que
                        pueden instalar cookies y tratar información
                        del dispositivo.
                      </span>
                    </span>
                  </label>

                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      type="button"
                      onClick={() =>
                        savePreferences({ externalServices })
                      }
                      className="rounded-full bg-[#006b47] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00563a]"
                    >
                      Guardar preferencias
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (preferences) {
                          setIsSettingsOpen(false)
                        } else {
                          setShowConfiguration(false)
                        }
                      }}
                      className="rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-[#131b2e] transition-colors hover:bg-gray-50"
                    >
                      Volver
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </CookieConsentContext.Provider>
  )
}
