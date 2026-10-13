import { Navbar } from "@/components/navbar"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] flex flex-col justify-between selection:bg-[#c3f400] selection:text-[#161e00]">
      <Navbar />

      <main className="w-full max-w-7xl mx-auto px-4 md:px-10 py-6 md:py-10 flex-1">
        {/* Próxima sección: Hero Banner y Buscador Omni */}
      </main>
    </div>
  )
}