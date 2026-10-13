import { supabase } from "@/lib/supabase"
import { Suspense } from "react"

// Componente separado que hace la consulta a la base de datos
async function SportsList() {
  const { data: sports, error } = await supabase.from("sports").select("*")

  if (error) {
    return <p className="text-red-500">Error al conectar con la base de datos.</p>
  }

  return (
    <ul className="list-disc pl-5 space-y-2">
      {sports?.map((sport) => (
        <li key={sport.id} className="text-lg">
          {sport.name} <span className="text-sm text-gray-400">({sport.slug})</span>
        </li>
      ))}
    </ul>
  )
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold mb-6 text-center">Esportify 🏀🏓</h1>
        <p className="text-center mb-8 text-gray-600">
          Buscador de pistas deportivas urbanas
        </p>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold mb-4">Deportes disponibles en la BD:</h2>
          
          {/* Suspense permite mostrar un estado de carga mientras Supabase responde */}
          <Suspense fallback={<p className="text-gray-400">Cargando deportes desde Supabase...</p>}>
            <SportsList />
          </Suspense>
        </div>
      </div>
    </main>
  )
}