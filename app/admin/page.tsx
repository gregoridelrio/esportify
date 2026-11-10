import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminNav } from "@/components/admin/admin-nav"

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
      <AdminHeader />
      <AdminNav />
    </main>
  )
}
