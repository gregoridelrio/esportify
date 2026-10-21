import { Dumbbell, CircleDot, RotateCcw, Volleyball } from "lucide-react"

const sports = [
  { name: "Todos", count: 28, icon: null },
  { name: "Ping Pong", count: 42, icon: CircleDot },
  { name: "Calistenia", count: 31, icon: Dumbbell },
  { name: "Petanca", count: 19, icon: Volleyball },
]

const neighborhoods = [
  "Todos",
  "Gràcia",
  "Poblenou",
  "Eixample",
  "Sants",
  "Barceloneta",
  "Sant Antoni",
]

export function Filters() {
  return (
    <section aria-label="Filtros de pistas" className="space-y-6">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-[#131b2e]">
            Explora por deporte
          </h2>

          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#006b47] transition-colors duration-200 hover:underline"
          >
            <RotateCcw size={14} />
            Restablecer filtros
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {sports.map((sport) => {
            const Icon = sport.icon
            const isAll = sport.name === "Todos"

            return (
              <button
                key={sport.name}
                type="button"
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  isAll
                    ? "border-[#006b47] bg-[#006b47] text-white hover:bg-[#00875a]"
                    : "border-[#e5e7eb] bg-white text-[#131b2e] hover:border-[#006b47] hover:bg-[#f0eff5]"
                }`}
              >
                {Icon && <Icon size={17} />}
                <span>{sport.name}</span>
                <span
                  className={`text-xs ${
                    isAll ? "text-white/80" : "text-[#626879]"
                  }`}
                >
                  {sport.count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-bold text-[#131b2e]">
          Barrios
        </h2>

        <div className="flex flex-wrap gap-2">
          {neighborhoods.map((neighborhood) => {
            const isAll = neighborhood === "Todos"

            return (
              <button
                key={neighborhood}
                type="button"
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isAll
                    ? "border-[#006b47] bg-[#006b47] text-white hover:bg-[#00875a]"
                    : "border-[#e5e7eb] bg-white text-[#626879] hover:border-[#006b47] hover:bg-[#f0eff5] hover:text-[#006b47]"
                }`}
              >
                {neighborhood}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
