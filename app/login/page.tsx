export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#faf8ff] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[#e5e7eb] bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-[#131b2e]">
            Bienvenido a Esportify
          </h1>

          <p className="mt-2 text-sm text-[#626879]">
            Accede a tu cuenta de administrador
          </p>
        </div>

        <form className="space-y-5">
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-[#131b2e]"
            >
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              placeholder="admin@esportify.com"
              className="w-full rounded-lg border border-[#e5e7eb] px-4 py-3 text-sm outline-none transition focus:border-[#006b47] focus:ring-2 focus:ring-[#006b47]/10"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-medium text-[#131b2e]"
            >
              Contraseña
            </label>

            <input
              id="password"
              type="password"
              placeholder="Introduce tu contraseña"
              className="w-full rounded-lg border border-[#e5e7eb] px-4 py-3 text-sm outline-none transition focus:border-[#006b47] focus:ring-2 focus:ring-[#006b47]/10"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#006b47] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#005638]"
          >
            Iniciar sesión
          </button>
        </form>
      </div>
    </main>
  )
}