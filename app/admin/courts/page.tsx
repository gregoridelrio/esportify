import { Suspense } from "react"
import { CourtsList } from "@/components/admin/courts-list"
import { CourtDialogTrigger } from "@/components/admin/court-dialog-trigger"

export default function CourtsPage() {
  return (
    <section className="pt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#131b2e]">
            Pistas deportivas
          </h2>
          <p className="text-sm text-[#626879]">
            Gestiona las pistas deportivas de Esportify.
          </p>
        </div>

        <CourtDialogTrigger />
      </div>

      <Suspense
        fallback={
          <p className="mt-8 text-center text-sm text-[#626879]">
            Cargando pistas deportivas...
          </p>
        }
      >
        <CourtsList />
      </Suspense>
    </section>
  )
}
