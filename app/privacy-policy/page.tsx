import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8ff] text-[#131b2e]">
      <Navbar />

      <main className="flex-1">
        <section className="border-y border-[#e8e5ef] bg-white px-4 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-4xl">
            <span className="text-sm font-bold uppercase tracking-wider text-[#006b47]">
              Protección de datos
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Política de privacidad
            </h1>

            <p className="mt-5 leading-relaxed text-gray-600">
              En esta página explicamos qué datos pueden tratarse cuando
              utilizas Esportify, con qué finalidad y qué derechos tienes
              sobre ellos.
            </p>
          </div>
        </section>

        <section className="px-4 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-4xl space-y-10">
            <section>
              <h2 className="text-xl font-bold">
                1. Responsable del tratamiento
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  La responsable del tratamiento de los datos personales
                  relacionados con Esportify es:
                </p>

                <p>
                  <strong className="text-[#131b2e]">
                    Nombre:
                  </strong>{" "}
                  Laurea Gregori del Rio
                </p>

                <p>
                  <strong className="text-[#131b2e]">
                    Correo electrónico:
                  </strong>{" "}
                  <a
                    href="mailto:laurendelriodev@gmail.com"
                    className="font-medium text-[#006b47] hover:underline"
                  >
                    laurendelriodev@gmail.com
                  </a>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                2. Qué datos tratamos
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  Esportify permite consultar información sobre espacios
                  deportivos públicos sin necesidad de crear una cuenta
                  ni registrarse.
                </p>

                <p>
                  En función del uso que hagas de la plataforma, pueden
                  tratarse las siguientes categorías de datos:
                </p>

                <ul className="ml-5 list-disc space-y-2">
                  <li>
                    <strong className="text-[#131b2e]">
                      Datos de navegación:
                    </strong>{" "}
                    información técnica que pueda generarse al acceder
                    a una página web, como la dirección IP, el navegador
                    o información del dispositivo, según los servicios
                    e infraestructura utilizados.
                  </li>

                  <li>
                    <strong className="text-[#131b2e]">
                      Datos de contacto:
                    </strong>{" "}
                    dirección de correo electrónico y cualquier
                    información que decidas incluir al escribirnos.
                  </li>

                  <li>
                    <strong className="text-[#131b2e]">
                      Datos de administración:
                    </strong>{" "}
                    credenciales y datos de autenticación necesarios
                    para acceder al área privada de administración.
                  </li>

                  <li>
                    <strong className="text-[#131b2e]">
                      Datos de ubicación:
                    </strong>{" "}
                    si utilizas la función «Cerca de mí», el navegador
                    puede solicitar permiso para acceder a tu ubicación.
                  </li>
                </ul>

                <p>
                  Esportify no ofrece actualmente registro de usuarios,
                  perfiles públicos ni cuentas para visitantes.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                3. Para qué utilizamos los datos
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <ul className="ml-5 list-disc space-y-2">
                  <li>
                    Mantener y ofrecer las funcionalidades de la
                    plataforma.
                  </li>

                  <li>
                    Mostrar información sobre espacios deportivos
                    públicos y sus características.
                  </li>

                  <li>
                    Calcular distancias y ordenar los resultados cuando
                    utilizas la función de búsqueda por proximidad.
                  </li>

                  <li>
                    Gestionar el acceso seguro al área privada de
                    administración.
                  </li>

                  <li>
                    Responder a los mensajes y consultas que recibamos
                    por correo electrónico.
                  </li>

                  <li>
                    Mantener la seguridad, prevenir usos indebidos y
                    resolver posibles incidencias técnicas.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                4. Geolocalización
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  La función «Cerca de mí» solo solicita acceso a la
                  ubicación cuando decides utilizarla y con el permiso
                  correspondiente del navegador.
                </p>

                <p>
                  La ubicación se utiliza en el propio navegador para
                  calcular distancias respecto a las pistas deportivas
                  y ordenar los resultados.
                </p>

                <p>
                  Según el funcionamiento actual de esta función, las
                  coordenadas obtenidas no se guardan en la base de datos
                  de Esportify ni se envían a Supabase.
                </p>

                <p>
                  Puedes denegar o retirar el permiso de ubicación desde
                  los ajustes de tu navegador. En ese caso, podrás seguir
                  utilizando el resto de la plataforma.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                5. Base jurídica del tratamiento
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  Los datos personales se tratarán únicamente cuando
                  exista una base jurídica válida conforme a la normativa
                  aplicable. Según el caso, esta podrá ser:
                </p>

                <ul className="ml-5 list-disc space-y-2">
                  <li>
                    Tu consentimiento, cuando sea necesario, por ejemplo,
                    para permitir el acceso del navegador a tu ubicación.
                  </li>

                  <li>
                    Tu solicitud de contacto y la gestión de la
                    comunicación que hayas iniciado.
                  </li>

                  <li>
                    El interés legítimo en mantener la seguridad,
                    funcionamiento y administración de la plataforma,
                    siempre que no prevalezcan tus derechos y libertades.
                  </li>

                  <li>
                    El cumplimiento de las obligaciones legales que
                    resulten aplicables.
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                6. Servicios de terceros
              </h2>

              <div className="mt-4 space-y-4 leading-relaxed text-gray-600">
                <div>
                  <h3 className="font-semibold text-[#131b2e]">
                    Supabase
                  </h3>

                  <p className="mt-2">
                    Esportify utiliza Supabase para gestionar la base
                    de datos, la autenticación del área de administración
                    y el almacenamiento de fotografías de las pistas.
                    Este proveedor puede tratar datos técnicos y de
                    autenticación necesarios para prestar dichos servicios.
                  </p>

                  <p className="mt-2">
                    Puedes consultar su información sobre privacidad en{" "}
                    <a
                      href="https://supabase.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#006b47] hover:underline"
                    >
                      la política de privacidad de Supabase
                    </a>.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#131b2e]">
                    Google Maps
                  </h3>

                  <p className="mt-2">
                    Las páginas de detalle de las pistas pueden incorporar
                    mapas de Google Maps para mostrar su ubicación y
                    facilitar indicaciones.
                  </p>

                  <p className="mt-2">
                    Al cargar contenido de Google Maps, tu navegador
                    puede establecer una conexión con los servidores
                    de Google y transmitir información técnica, como
                    la dirección IP. Google puede tratar estos datos
                    conforme a sus propias condiciones y políticas.
                  </p>

                  <p className="mt-2">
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
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                7. Conservación de los datos
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Los datos se conservarán durante el tiempo necesario
                para cumplir las finalidades para las que fueron
                recogidos y, cuando corresponda, durante los plazos
                exigidos por la normativa aplicable.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                8. Comunicación y transferencias de datos
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  No vendemos ni comercializamos datos personales.
                </p>

                <p>
                  Los datos podrán ser tratados por proveedores
                  tecnológicos que prestan servicios necesarios para
                  el funcionamiento de Esportify, como los descritos
                  en el apartado anterior.
                </p>

                <p>
                  Dependiendo de la configuración y ubicación de dichos
                  proveedores, el tratamiento puede implicar transferencias
                  internacionales de datos. Estas deberán realizarse
                  conforme a las garantías previstas en la normativa
                  de protección de datos.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                9. Cookies y almacenamiento local
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Esportify puede utilizar elementos técnicos necesarios
                para mantener la sesión de acceso al área privada de
                administración y garantizar su funcionamiento.
                Los servicios externos integrados también pueden
                utilizar sus propias tecnologías de almacenamiento.
              </p>

              <p className="mt-3 leading-relaxed text-gray-600">
                Para obtener más información sobre estas tecnologías,
                consulta nuestra{" "}
                <a
                  href="/cookie-policy"
                  className="font-medium text-[#006b47] hover:underline"
                >
                  política de cookies
                </a>.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                10. Tus derechos
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  Cuando resulte aplicable, puedes ejercer los derechos
                  reconocidos por la normativa de protección de datos:
                </p>

                <ul className="ml-5 list-disc space-y-2">
                  <li>Acceso a tus datos personales.</li>
                  <li>Rectificación de datos inexactos.</li>
                  <li>Supresión de tus datos.</li>
                  <li>Limitación del tratamiento.</li>
                  <li>Oposición al tratamiento.</li>
                  <li>Portabilidad de los datos, cuando proceda.</li>
                  <li>
                    Retirar el consentimiento en cualquier momento,
                    cuando el tratamiento se base en él.
                  </li>
                </ul>

                <p>
                  Para ejercer estos derechos, puedes escribir a:
                </p>

                <a
                  href="mailto:laurendelriodev@gmail.com"
                  className="inline-block font-semibold text-[#006b47] hover:underline"
                >
                  laurendelriodev@gmail.com
                </a>

                <p>
                  También tienes derecho a presentar una reclamación
                  ante la Agencia Española de Protección de Datos
                  si consideras que el tratamiento de tus datos no
                  se ajusta a la normativa.
                </p>

                <a
                  href="https://www.aepd.es/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-medium text-[#006b47] hover:underline"
                >
                  Agencia Española de Protección de Datos
                </a>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                11. Seguridad
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Se aplican medidas técnicas y organizativas orientadas
                a proteger la información frente a accesos no autorizados,
                pérdida, alteración o divulgación indebida. Estas medidas
                se revisarán y actualizarán cuando resulte necesario.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                12. Cambios en esta política
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Esta política podrá actualizarse para reflejar cambios
                en las funcionalidades de Esportify, en los servicios
                utilizados o en la normativa aplicable. Se recomienda
                consultar esta página periódicamente.
              </p>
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
