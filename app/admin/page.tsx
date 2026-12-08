import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import { connection } from "next/server"

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="pt-8 text-sm text-[#626879]">Cargando resumen...</p>}>
      <AdminSummary />
    </Suspense>
  )
}

async function AdminSummary() {
  await connection()
  
  const supabase = await createClient()

  const [
    { count: courtsCount, error: courtsError },
    { count: sportsCount, error: sportsError },
    { count: neighborhoodsCount, error: neighborhoodsError },
    { count: imagesCount, error: imagesError },
  ] = await Promise.all([
    supabase.from("courts").select("*", { count: "exact", head: true }),
    supabase.from("sports").select("*", { count: "exact", head: true }),
    supabase.from("neighborhoods").select("*", { count: "exact", head: true }),
    supabase.from("court_images").select("*", { count: "exact", head: true }),
  ])

  if (courtsError || sportsError || neighborhoodsError || imagesError) {
    throw new Error("No se pudieron cargar las estadísticas del panel.")
  }

  return (
    <section className="pt-8">
      <h2 className="text-xl font-bold text-[#131b2e]">
        Resumen
      </h2>

      <p className="mt-2 text-sm text-[#626879]">
        Bienvenido al panel de administración de Esportify.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#e5e7ef] bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-[#626879]">Pistas registradas</p>
          <p className="mt-3 text-3xl font-bold text-[#131b2e]">{courtsCount ?? 0}</p>
        </div>

        <div className="rounded-2xl border border-[#e5e7ef] bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-[#626879]">Deportes disponibles</p>
          <p className="mt-3 text-3xl font-bold text-[#131b2e]">{sportsCount ?? 0}</p>
        </div>

        <div className="rounded-2xl border border-[#e5e7ef] bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-[#626879]">Barrios registrados</p>
          <p className="mt-3 text-3xl font-bold text-[#131b2e]">{neighborhoodsCount ?? 0}</p>
        </div>

        <div className="rounded-2xl border border-[#e5e7ef] bg-white p-5 shadow-sm">
          <p className="text-sm font-medium text-[#626879]">Imágenes almacenadas</p>
          <p className="mt-3 text-3xl font-bold text-[#131b2e]">{imagesCount ?? 0}</p>
        </div>
      </div>
    </section>
  )
}
