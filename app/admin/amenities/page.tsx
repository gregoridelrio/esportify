import { Suspense } from "react"
import { AmenitiesList } from "@/components/admin/amenities-list"
import { AmenityDialogTrigger } from "@/components/admin/amenity-dialog-trigger"

export default function AmenitiesPage() {
  return (
    <section className="pt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-[#131b2e]">
            Comodidades
          </h2>

          <p className="text-sm text-[#626879]">
            Gestiona las comodidades disponibles en Esportify.
          </p>
        </div>

        <AmenityDialogTrigger />
      </div>

      <Suspense
        fallback={
          <p className="mt-8 text-center text-sm text-[#626879]">
            Cargando comodidades...
          </p>
        }
      >
        <AmenitiesList />
      </Suspense>
    </section>
  )
}
