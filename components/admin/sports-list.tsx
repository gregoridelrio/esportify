import { connection } from "next/server"
import { Trophy, Pencil } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/server"
import { SportDialogTrigger } from "@/components/admin/sport-dialog-trigger"
import { SportEditButton } from "@/components/admin/sport-edit-button"
import { SportDeleteButton } from "@/components/admin/sport-delete-button"

export async function SportsList() {
  await connection()

  const supabase = await createClient()

  const { data: sports, error } = await supabase
    .from("sports")
    .select("id, name, slug")
    .order("name")

  if (error) {
    return (
      <p className="mt-8 text-sm text-red-600">
        No se pudieron cargar los deportes.
      </p>
    )
  }

  if (!sports || sports.length === 0) {
    return (
      <Card className="mt-8 border-dashed shadow-none">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Trophy className="mb-4 h-10 w-10 text-[#9ca3af]" />

          <h3 className="font-semibold text-[#131b2e]">
            Todavía no hay deportes registrados
          </h3>

          <p className="mt-2 text-sm text-[#626879]">
            Cuando añadas deportes, aparecerán aquí.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sports.map((sport) => (
        <Card key={sport.id}>
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex items-center gap-3">
              <Trophy className="h-5 w-5 text-[#006b47]" />

              <div>
                <h3 className="font-semibold text-[#131b2e]">
                  {sport.name}
                </h3>

                <p className="mt-1 text-xs text-[#626879]">
                  {sport.slug}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <SportEditButton
                sport={{
                  id: sport.id,
                  name: sport.name,
                }}
              />

              <SportDeleteButton
                sport={{
                  id: sport.id,
                  name: sport.name,
                }}
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
