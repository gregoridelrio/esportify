import { Suspense } from "react"
import { SportsList } from "@/components/admin/sports-list"
import { SportDialogTrigger } from "@/components/admin/sport-dialog-trigger"

export default function SportsPage() {
  return (
    <section className="pt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#131b2e]">
            Deportes
          </h2>

          <p className="text-sm text-[#626879]">
            Gestiona los deportes disponibles en Esportify.
          </p>
        </div>

        <SportDialogTrigger />
      </div>

      <Suspense
        fallback={
          <p className="mt-8 text-center text-sm text-[#626879]">
            Cargando deportes...
          </p>
        }
      >
        <SportsList />
      </Suspense>
    </section>
  )
}
