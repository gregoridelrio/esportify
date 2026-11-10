import { Suspense } from "react"
import { Button } from "@/components/ui/button"
import { CourtsList } from "@/components/admin/courts-list"
import { Plus } from "lucide-react"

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

        <Button className="bg-[#006b47] text-white hover:bg-[#005638]">
          <Plus className="mr-2 h-4 w-4" />
          Nueva pista
        </Button>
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
