import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function LegalNoticePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8ff] text-[#131b2e]">
      <Navbar />

      <main className="flex-1">
        <section className="border-y border-[#e8e5ef] bg-white px-4 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-4xl">
            <span className="text-sm font-bold uppercase tracking-wider text-[#006b47]">
              Información legal
            </span>

            <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Aviso legal
            </h1>

            <p className="mt-5 leading-relaxed text-gray-600">
              En esta página encontrarás información sobre la titularidad,
              finalidad y condiciones de uso de Esportify.
            </p>
          </div>
        </section>

        <section className="px-4 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-4xl space-y-10">

            <section>
              <h2 className="text-xl font-bold">
                1. Titular del proyecto
              </h2>

              <div className="mt-4 space-y-3 leading-relaxed text-gray-600">
                <p>
                  Esportify es un proyecto personal desarrollado por
                  Laurea Gregori del Rio.
                </p>

                <p>
                  Su finalidad es recopilar y compartir información
                  sobre espacios y equipamientos deportivos públicos
                  al aire libre.
                </p>

                <p>
                  <strong className="text-[#131b2e]">
                    Contacto:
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
                2. Naturaleza del proyecto
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Esportify es un proyecto independiente, personal y
                gratuito, desarrollado con fines informativos y de
                aprendizaje. Actualmente no ofrece suscripciones,
                servicios de pago ni publicidad comercial.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                3. Finalidad de la plataforma
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                La plataforma tiene como finalidad facilitar el
                descubrimiento de espacios deportivos públicos,
                ofreciendo información sobre su ubicación, deportes
                disponibles, características, instalaciones y fotografías.
              </p>

              <p className="mt-3 leading-relaxed text-gray-600">
                La información se proporciona con fines orientativos.
                Aunque se procura mantenerla actualizada y correcta,
                las características, condiciones de acceso y disponibilidad
                de los espacios pueden cambiar. Se recomienda comprobar
                la información relevante con los organismos responsables
                de cada instalación.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                4. Propiedad intelectual
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Los elementos propios de la plataforma, incluidos su
                diseño, estructura, textos y elementos gráficos, están
                protegidos por la normativa aplicable en materia de
                propiedad intelectual e industrial.
              </p>

              <p className="mt-3 leading-relaxed text-gray-600">
                Las fotografías, marcas y otros materiales de terceros
                pertenecen a sus respectivos titulares y están sujetos
                a sus correspondientes derechos.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                5. Enlaces externos
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                La plataforma puede incluir enlaces a páginas web de
                terceros para facilitar información adicional.
                Esportify no controla esos sitios y no se responsabiliza
                de sus contenidos, disponibilidad o políticas.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold">
                6. Contacto
              </h2>

              <p className="mt-4 leading-relaxed text-gray-600">
                Para cualquier consulta, sugerencia o comunicación
                relacionada con la plataforma, puedes escribir a:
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
