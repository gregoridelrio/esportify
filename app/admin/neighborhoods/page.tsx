import { Suspense } from "react"
import { NeighborhoodsList } from "@/components/admin/neighborhoods-list"
import { NeighborhoodDialogTrigger } from "@/components/admin/neighborhood-dialog-trigger"

export default function NeighborhoodsPage() {
  return (
    <section className="pt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#131b2e]">
            Barrios
          </h2>

          <p className="text-sm text-[#626879]">
            Gestiona los barrios disponibles en Esportify.
          </p>
        </div>

        <NeighborhoodDialogTrigger />
      </div>

      <Suspense
        fallback={
          <p className="mt-8 text-center text-sm text-[#626879]">
            Cargando barrios...
          </p>
        }
      >
        <NeighborhoodsList />
      </Suspense>
    </section>
  )
}