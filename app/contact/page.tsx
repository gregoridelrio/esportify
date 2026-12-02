import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  MapPin,
  Lightbulb,
  Handshake,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const contactEmail = "laurendelriodev@gmail.com"

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8ff] text-[#131b2e]">
      <Navbar />

      <main className="flex-1">
        <section className="px-4 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Estamos aquí
              <span className="block text-[#006b47]">
                para escucharte.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-600">
              ¿Tienes alguna pregunta, una sugerencia o quieres colaborar
              con Esportify? Nos encantará saber de ti.
            </p>
          </div>
        </section>

        <section className="border-y border-[#e8e5ef] bg-white px-4 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-[#e8e5ef] bg-[#faf8ff] p-7">
                <Mail className="h-8 w-8 text-[#006b47]" />

                <h2 className="mt-5 text-xl font-bold">
                  Preguntas y consultas
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  ¿Quieres saber algo sobre Esportify? Escríbenos y
                  estaremos encantados de ayudarte.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e8e5ef] bg-[#faf8ff] p-7">
                <MapPin className="h-8 w-8 text-[#006b47]" />

                <h2 className="mt-5 text-xl font-bold">
                  Nuevos espacios
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  ¿Conoces una pista deportiva que todavía no aparece
                  en Esportify? Ayúdanos a descubrirla.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e8e5ef] bg-[#faf8ff] p-7">
                <Handshake className="h-8 w-8 text-[#006b47]" />

                <h2 className="mt-5 text-xl font-bold">
                  Colaboraciones
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  ¿Tienes una idea o quieres colaborar para hacer crecer
                  Esportify? Nos gustaría conocer tu propuesta.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl rounded-3xl bg-[#131b2e] px-6 py-12 text-center text-white sm:px-12">
            <Lightbulb className="mx-auto h-9 w-9 text-[#c3f400]" />

            <h2 className="mt-5 text-3xl font-bold">
              ¿Hablamos?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-300">
              Cada sugerencia nos ayuda a mejorar Esportify y a dar
              más visibilidad a los espacios deportivos públicos.
            </p>

            <a
              href={`mailto:${contactEmail}?subject=Hola%2C%20Esportify`}
              className="mt-8 inline-flex max-w-full items-center justify-center gap-2 rounded-full bg-[#c3f400] px-6 py-3.5 text-sm font-semibold text-[#161e00] transition-colors hover:bg-[#d4ff19] sm:text-base"
            >
              <Mail className="h-5 w-5 shrink-0" />
              <span className="break-all">Enviar mensaje</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
