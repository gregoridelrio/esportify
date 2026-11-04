import { LoginForm } from "@/components/auth/login-form"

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

        <LoginForm />
      </div>
    </main>
  )
}