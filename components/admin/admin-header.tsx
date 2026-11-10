import { logout } from "@/app/auth/actions"

export function AdminHeader() {
  return (
    <header className="flex flex-col gap-4 border-b border-[#e5e7eb] pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <span className="text-xl font-bold text-[#006b47]">
          Esportify
        </span>

        <h1 className="mt-2 text-2xl font-bold text-[#131b2e]">
          Panel de administración
        </h1>

        <p className="mt-1 text-sm text-[#626879]">
          Gestiona los espacios deportivos de Esportify.
        </p>
      </div>

      <form action={logout}>
        <button
          type="submit"
          className="rounded-lg bg-[#006b47] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#005638]"
        >
          Cerrar sesión
        </button>
      </form>
    </header>
  )
}
