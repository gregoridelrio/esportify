import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminNav } from "@/components/admin/admin-nav"

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <Suspense fallback={<p className="p-8">Comprobando permisos...</p>}>
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  )
}

async function AdminGuard({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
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
      <div className="mx-auto w-full max-w-7xl">
        <AdminHeader />
        <AdminNav />
        {children}
      </div>
    </main>
  )
}
