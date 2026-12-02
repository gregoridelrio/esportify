import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function CookiePolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8ff] text-[#131b2e]">
      <Navbar />

      <main className="flex-1">
        <section className="border-y border-[#e8e5ef] bg-white px-4 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-4xl">
            <span className="text-sm font-bold uppercase tracking-wider text-[#006b47]">
              Transparencia y privacidad
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Política de cookies
            </h1>

            <p className="mt-5 leading-relaxed text-gray-600">
              Te explicamos qué cookies y tecnologías similares pueden
              utilizarse en Esportify y cómo puedes gestionarlas.
            </p>
          </div>
        </section>

        <section className="px-4 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-4xl space-y-10">
            <section>
              <h2 className="text-xl font-bold">
                1. ¿Qué son las cookies?
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Las cookies son pequeños archivos que se almacenan en
                el navegador cuando visitas una página web. Permiten
                recordar información sobre la navegación, mantener
                sesiones o habilitar determinadas funcionalidades.
              </p>

              <p className="mt-3 leading-relaxed text-gray-600">
                También existen tecnologías similares, como el
                almacenamiento local del navegador, que pueden
                utilizarse con finalidades técnicas equivalentes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                2. ¿Quién utiliza cookies en Esportify?
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Esportify puede utilizar tecnologías propias y de
                proveedores externos para permitir el funcionamiento
                de determinadas características de la plataforma.
              </p>

              <p className="mt-3 leading-relaxed text-gray-600">
                Actualmente no utilizamos herramientas de analítica
                web ni cookies publicitarias propias.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                3. Cookies técnicas de autenticación
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  El área privada de administración utiliza Supabase Auth
                  para gestionar las sesiones de acceso.
                </p>

                <p>
                  Para ello, se utilizan cookies técnicas que permiten
                  mantener la sesión autenticada y garantizar el correcto
                  funcionamiento del acceso privado.
                </p>

                <p>
                  Estas cookies están destinadas exclusivamente a las
                  funciones de autenticación y seguridad de la administración
                  y no se utilizan para publicidad ni para elaborar perfiles
                  de navegación.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                4. Google Maps y servicios externos
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  Las páginas de detalle de las pistas pueden incorporar
                  mapas proporcionados por Google Maps para mostrar
                  ubicaciones y facilitar indicaciones.
                </p>

                <p>
                  Al cargar contenido externo, el navegador puede
                  conectarse con servidores de Google y recibir o
                  transmitir información técnica. Google puede utilizar
                  cookies u otras tecnologías de almacenamiento según
                  sus propias condiciones y configuración.
                </p>

                <p>
                  Antes de activar integraciones externas que requieran
                  consentimiento, se deberá ofrecer un mecanismo para
                  obtenerlo previamente y permitir su rechazo.
                </p>

                <p>
                  Puedes consultar la{" "}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#006b47] hover:underline"
                  >
                    política de privacidad de Google
                  </a>.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                5. Geolocalización
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                La función «Cerca de mí» utiliza el permiso de
                geolocalización del navegador cuando decides activarla.
                Las coordenadas se utilizan localmente para calcular
                distancias y ordenar los resultados; no se almacenan
                en una cookie de Esportify ni se envían a Supabase
                según el funcionamiento actual de la aplicación.
              </p>

              <p className="mt-3 leading-relaxed text-gray-600">
                La geolocalización del navegador no es, por sí misma,
                una cookie. Puedes gestionar el permiso desde los
                ajustes de privacidad de tu navegador.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                6. ¿Cómo puedes gestionar las cookies?
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  Puedes permitir, bloquear o eliminar cookies desde
                  la configuración de tu navegador. Ten en cuenta
                  que bloquear las cookies técnicas de autenticación
                  puede impedir el acceso al área privada de
                  administración.
                </p>

                <p>
                  Puedes consultar las instrucciones de los principales
                  navegadores:
                </p>

                <ul className="ml-5 list-disc space-y-2">
                  <li>
                    <a
                      href="https://support.google.com/chrome/answer/95647"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#006b47] hover:underline"
                    >
                      Google Chrome
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://support.mozilla.org/es/kb/proteccion-mejorada-contra-rastreo-firefox-escritorio"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#006b47] hover:underline"
                    >
                      Mozilla Firefox
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://support.microsoft.com/es-es/microsoft-edge"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#006b47] hover:underline"
                    >
                      Microsoft Edge
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://support.apple.com/es-es/guide/safari/sfri11471/mac"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#006b47] hover:underline"
                    >
                      Safari
                    </a>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                7. Actualizaciones de esta política
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Esta política podrá modificarse cuando se incorporen
                nuevas funcionalidades, cambien los proveedores
                utilizados o sea necesario adaptarla a cambios
                normativos.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                8. Contacto
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Si tienes alguna duda sobre el uso de cookies o
                tecnologías similares en Esportify, puedes contactar
                con nosotros:
              </p>

              <a
                href="mailto:laurendelriodev@gmail.com"
                className="mt-3 inline-block font-semibold text-[#006b47] hover:underline"
              >
                laurendelriodev@gmail.com
              </a>
            </section>

            <p className="border-t border-[#e8e5ef] pt-6 text-sm text-gray-500">
              Última actualización: diciembre de 2026.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
