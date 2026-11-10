import { connection } from "next/server"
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
      <p className="mt-8 text-center text-sm text-[#626879]">
        Todavía no hay pistas deportivas registradas.
      </p>
    )
  }

  return (
    <div className="mt-8">
      {courts.map((court) => (
        <div key={court.id}>
          {court.name}
        </div>
      ))}
    </div>
  )
}
