import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { logout } from "@/app/auth/actions"

export default function AdminPage() {
  return (
    <Suspense fallback={<p className="p-8">Cargando panel...</p>}>
      <AdminContent />
    </Suspense>
  )
}

async function AdminContent() {
  await connection()

  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/login")
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single()

  if (error || profile?.role !== "admin") {
    redirect("/")
  }

  return (
    <main className="min-h-screen bg-[#faf8ff] p-8">
      <h1 className="text-3xl font-bold text-[#131b2e]">
        Panel de administración
      </h1>

      <p className="mt-2 text-[#626879]">
        Bienvenido a la administración de Esportify.
      </p>
      <form action={logout} className="mt-6">
        <button
          type="submit"
          className="rounded-lg bg-[#006b47] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#005638]"
        >
          Cerrar sesión
        </button>
      </form>
    </main>
  )
}
