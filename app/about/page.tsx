import Link from "next/link"
import {
  ArrowRight,
  MapPin,
  Heart,
  Volleyball,
  Users,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8ff] text-[#131b2e]">
      <Navbar />

      <main className="flex-1">
        <section className="border-y border-[#e8e5ef] bg-white px-4 py-16 md:px-10 md:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#006b47]">
                Qué es Esportify
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Tu ciudad está llena de lugares para hacer deporte.
              </h2>

              <p className="mt-6 leading-relaxed text-gray-600">
                Esportify nace para ayudarte a descubrirlos. Reunimos
                información sobre instalaciones deportivas públicas
                al aire libre para que puedas localizar espacios donde
                practicar deporte sin necesidad de acudir a un gimnasio
                o a un centro privado.
              </p>

              <p className="mt-4 leading-relaxed text-gray-600">
                Queremos que encontrar una pista, una mesa de ping-pong
                o un espacio de calistenia sea tan sencillo como
                encontrar cualquier otro lugar de tu barrio.
              </p>
            </div>


            <div className="grid grid-cols-2 items-stretch gap-4">
              <div className="flex min-h-52 flex-col justify-between rounded-2xl bg-[#eaf4ef] p-6">
                <MapPin className="h-8 w-8 text-[#006b47]" />
                <div>
                  <h3 className="font-bold">Cerca de ti</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    Descubre espacios deportivos en tu entorno.
                  </p>
                </div>
              </div>

              <div className="flex min-h-52 flex-col justify-between rounded-2xl bg-[#f0f0f8] p-6">
                <Volleyball className="h-8 w-8 text-[#006b47]" />
                <div>
                  <h3 className="font-bold">Al aire libre</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    Encuentra nuevas formas de disfrutar del deporte.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-wider text-[#006b47]">
                Nuestra misión
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Hacer el deporte más accesible para todos.
              </h2>

              <p className="mt-5 leading-relaxed text-gray-600">
                Creemos que los espacios deportivos públicos forman
                parte de la vida de los barrios. Queremos darles
                visibilidad y facilitar que más personas puedan
                descubrirlos y disfrutarlos.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#e8e5ef] bg-white p-7">
                <Heart className="h-8 w-8 text-[#006b47]" />

                <h3 className="mt-5 text-xl font-bold">
                  Deporte para todos
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  Dar visibilidad a las instalaciones públicas y
                  gratuitas para que todo el mundo pueda encontrar
                  oportunidades para mantenerse activo.
                </p>
              </div>

              <div className="rounded-2xl border border-[#e8e5ef] bg-white p-7">
                <Users className="h-8 w-8 text-[#006b47]" />

                <h3 className="mt-5 text-xl font-bold">
                  Comunidad y barrio
                </h3>

                <p className="mt-3 leading-relaxed text-gray-600">
                  Poner en valor los espacios deportivos que tenemos
                  cerca y fomentar que las personas los descubran
                  y los compartan.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
