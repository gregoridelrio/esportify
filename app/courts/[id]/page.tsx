import { Suspense } from "react"
import { connection } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"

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

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf8ff] px-4 py-10 text-[#131b2e]">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-wider text-[#006b47]">
            {court.sport}
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            {court.name}
          </h1>

          <p className="mt-2 text-[#626879]">
            {court.neighborhood}
          </p>
          {courtImages.length > 0 && (
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {courtImages.map((image) => (
                <img
                  key={image.id}
                  src={image.url}
                  alt={image.alt_text || `Fotografía de ${court.name}`}
                  className="h-64 w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          )}

          <p className="mt-6 leading-7 text-[#626879]">
            {court.description || "No hay descripción disponible."}
          </p>
          {court.amenities.length > 0 && (
            <section className="mt-8">
              <h2 className="text-xl font-bold">
                Instalaciones y servicios
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {court.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="rounded-full bg-[#e8f3ed] px-4 py-2 text-sm font-medium text-[#006b47]"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </section>
          )}

          <section className="mt-10">
            <h2 className="text-xl font-bold">
              ¿Dónde está?
            </h2>

            <p className="mt-2 text-[#626879]">
              {court.neighborhood}
            </p>

            <div className="mt-4 overflow-hidden rounded-2xl">
              <iframe
                title={`Ubicación de ${court.name}`}
                src={`https://www.google.com/maps?q=${court.latitude},${court.longitude}&output=embed`}
                className="h-80 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${court.latitude},${court.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex rounded-full bg-[#006b47] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#005539]"
            >
              Cómo llegar
            </a>
          </section>
        </div>
      </main>
    </>
  )
}
