import { Suspense } from "react"
import { connection } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  MapPin,
  Navigation,
  Droplets,
  Lightbulb,
  Armchair,
  Dumbbell,
  MapPinned,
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
}

export default function CourtPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  return (
    <Suspense fallback={<p className="p-10">Cargando pista...</p>}>
      <CourtContent params={params} />
    </Suspense>
  )
}

async function CourtContent({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  await connection()

  const { id } = await params
  const supabase = await createClient()

  const { data, error } = await supabase.rpc("get_courts")

  if (error) {
    throw new Error("No se pudieron cargar las pistas.")
  }

  const court = (data as Court[]).find((item) => item.id === id)

  if (!court) {
    notFound()
  }

  const { data: images, error: imagesError } = await supabase
    .from("court_images")
    .select("id, storage_path, alt_text, display_order")
    .eq("court_id", id)
    .order("display_order", { ascending: true })

  if (imagesError) {
    throw new Error("No se pudieron cargar las imágenes de la pista.")
  }

  const courtImages = (images ?? []).map((image) => ({
    ...image,
    url: supabase.storage
      .from("court-images")
      .getPublicUrl(image.storage_path).data.publicUrl,
  }))

  function getAmenityIcon(amenity: string) {
    const normalized = amenity.toLowerCase()

    if (normalized.includes("fuente") || normalized.includes("agua")) {
      return Droplets
    }

    if (normalized.includes("iluminación") || normalized.includes("iluminacion")) {
      return Lightbulb
    }

    if (normalized.includes("banco") || normalized.includes("asiento")) {
      return Armchair
    }

    return Dumbbell
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf8ff] px-4 py-8 text-[#131b2e] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          {/* Cabecera */}
          <section className="mb-8">
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-full bg-[#e8f3ed] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#006b47]">
                {court.sport}
              </span>
              <span className="text-sm text-[#626879]">
                <MapPin className="mr-1 inline size-4" />
                {court.neighborhood || "Barrio no disponible"}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {court.name}
            </h1>

            <p className="mt-3 max-w-2xl text-base leading-7 text-[#626879]">
              {court.description || "No hay descripción disponible."}
            </p>
          </section>

          {/* Distribución principal */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">

            {/* Columna principal */}
            <div className="flex min-w-0 flex-col gap-8 lg:col-span-8">

              {/* Galería Bento */}
              <section>
                {courtImages.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {courtImages.map((image) => (
                    <div
                      key={image.id}
                      className="relative overflow-hidden rounded-2xl"
                    >
                      <img
                        src={image.url}
                        alt={
                          image.alt_text ||
                          `Fotografía de ${court.name}`
                        }
                        className="h-64 w-full object-cover transition duration-500 hover:scale-105 sm:h-72"
                      />
                    </div>
                  ))}
                </div>
                ) : (
                  <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd5d0] bg-white text-center">
                    <MapPinned className="mb-3 size-10 text-[#006b47]/50" />
                    <p className="font-semibold text-[#626879]">
                      Todavía no hay fotografías
                    </p>
                    <p className="mt-1 text-sm text-[#9399a5]">
                      No hay imágenes disponibles para esta pista
                    </p>
                  </div>
                )}
              </section>

              {/* Ubicación */}
              <section>
                <div className="mb-5">
                  <h2 className="text-2xl font-bold tracking-tight">
                    ¿Dónde está?
                  </h2>
                  <p className="mt-1 text-sm text-[#626879]">
                    Encuentra esta pista y consulta cómo llegar
                  </p>
                </div>

                <Card className="gap-0 overflow-hidden border-0 bg-white py-0 shadow-sm">
                  <div className="h-80 w-full">
                    <iframe
                      title={`Ubicación de ${court.name}`}
                      src={`https://www.google.com/maps?q=${court.latitude},${court.longitude}&output=embed`}
                      className="h-full w-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-bold">{court.name}</p>
                      <p className="mt-1 text-sm text-[#626879]">
                        {court.neighborhood || "Barrio no disponible"}
                      </p>
                    </div>

                    <Button
                      className="bg-[#006b47] text-white hover:bg-[#005539]"
                      nativeButton={false}
                      render={
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${court.latitude},${court.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <Navigation />
                      Cómo llegar
                    </Button>
                  </CardContent>
                </Card>
              </section>
            </div>

            {/* Panel lateral */}
            <aside className="lg:col-span-4">
              <div className="flex flex-col gap-5 lg:sticky lg:top-8">

                <Card className="border-0 bg-white shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Información de la pista
                    </CardTitle>
                    <CardDescription>
                      Detalles de este espacio deportivo
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-5">
                    <div className="flex items-start gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f3ed] text-[#006b47]">
                        <Dumbbell className="size-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#9399a5]">
                          Deporte
                        </p>
                        <p className="mt-1 font-semibold">
                          {court.sport}
                        </p>
                      </div>
                    </div>

                    <div className="h-px bg-[#eef0ed]" />

                    <div className="flex items-start gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f3ed] text-[#006b47]">
                        <MapPin className="size-5" />
                      </div>
                      <div>
                        <p className="text-xs font-medium uppercase tracking-wide text-[#9399a5]">
                          Barrio
                        </p>
                        <p className="mt-1 font-semibold">
                          {court.neighborhood || "No disponible"}
                        </p>
                      </div>
                    </div>

                    <Button
                      className="mt-2 w-full bg-[#006b47] py-5 text-white hover:bg-[#005539]"
                      nativeButton={false}
                      render={
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${court.latitude},${court.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <Navigation />
                      Cómo llegar
                    </Button>
                  </CardContent>
                </Card>
                <Card className="border-0 bg-white shadow-sm">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Instalaciones y servicios
                    </CardTitle>
                    <CardDescription>
                      Servicios disponibles en esta instalación deportiva
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-3">
                    {court.amenities.length > 0 ? (
                      court.amenities.map((amenity) => {
                        const Icon = getAmenityIcon(amenity)

                        return (
                          <div
                            key={amenity}
                            className="flex items-center gap-3 rounded-xl bg-[#f5f8f6] p-3"
                          >
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#e8f3ed] text-[#006b47]">
                              <Icon className="size-5" />
                            </div>

                            <span className="text-sm font-semibold">
                              {amenity}
                            </span>
                          </div>
                        )
                      })
                    ) : (
                      <p className="text-sm text-[#626879]">
                        No hay instalaciones o servicios registrados.
                      </p>
                    )}
                  </CardContent>
                </Card>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}
