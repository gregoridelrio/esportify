import { connection } from "next/server"
import { MapPin } from "lucide-react"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import { CourtEditButton } from "@/components/admin/court-edit-button"
import { CourtDeleteButton } from "@/components/admin/court-delete-button"
import { createClient } from "@/lib/supabase/server"
import type { AdminCourt } from "@/types/court"

export async function CourtsList() {
  await connection()

  const supabase = await createClient()

  const { data, error } = await supabase.rpc("get_courts")

  const courts = data as AdminCourt[] | null

  if (error) {
    return (
      <p className="mt-8 text-sm text-red-600">
        No se pudieron cargar las pistas deportivas.
      </p>
    )
  }

  if (!courts || courts.length === 0) {
    return (
      <Card className="mt-8 border-dashed shadow-none">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <MapPin className="mb-4 h-10 w-10 text-[#9ca3af]" />

          <h3 className="font-semibold text-[#131b2e]">
            Todavía no hay pistas deportivas
          </h3>

          <p className="mt-2 text-sm text-[#626879]">
            Cuando registres nuevas pistas, aparecerán aquí.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courts.map((court) => (
        <Card key={court.id}>
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex min-w-0 items-center gap-3">
              <MapPin className="h-5 w-5 shrink-0 text-[#006b47]" />

              <h3 className="truncate font-semibold text-[#131b2e]">
                {court.name}
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <CourtEditButton
                court={{
                  id: court.id,
                  name: court.name,
                }}
              />

              <CourtDeleteButton
                court={{
                  id: court.id,
                  name: court.name,
                }}
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
