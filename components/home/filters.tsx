"use client"

import { Dumbbell, CircleDot, RotateCcw, Volleyball } from "lucide-react"

const sportIcons = {
  "ping pong": CircleDot,
  calistenia: Dumbbell,
  petanca: Volleyball,
} as const

function normalizeText(value: string) {
  return value
    .toLocaleLowerCase("es")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
}

function formatLabel(value: string) {
  const normalized = normalizeText(value)

  const knownLabels: Record<string, string> = {
    gracia: "Gràcia",
    "ping pong": "Ping Pong",
    calistenia: "Calistenia",
    petanca: "Petanca",
  }

  return (
    knownLabels[normalized] ??
    value.charAt(0).toLocaleUpperCase("es") + value.slice(1)
  )
}

type FiltersProps = {
  availableSports: string[]
  availableNeighborhoods: string[]
  selectedSports: string[]
  selectedNeighborhoods: string[]
  onToggleSport: (sport: string) => void
  onToggleNeighborhood: (neighborhood: string) => void
  onReset: () => void
}

export function Filters({
  availableSports,
  availableNeighborhoods,
  selectedSports,
  selectedNeighborhoods,
  onToggleSport,
  onToggleNeighborhood,
  onReset,
}: FiltersProps) {
  return (
    <section aria-label="Filtros de pistas" className="space-y-6">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-[#131b2e]">
            Explora por deporte
          </h2>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#006b47] transition-colors duration-200 hover:underline"
          >
            <RotateCcw size={14} />
            Restablecer filtros
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {availableSports.map((sport) => {
            const Icon =
              sportIcons[normalizeText(sport) as keyof typeof sportIcons] ??
              CircleDot

            const isSelected = selectedSports.includes(sport)

            return (
              <button
                key={sport}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleSport(sport)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                  isSelected
                    ? "border-[#006b47] bg-[#006b47] text-white hover:bg-[#00875a]"
                    : "border-[#e5e7eb] bg-white text-[#131b2e] hover:border-[#006b47] hover:bg-[#f0eff5]"
                }`}
              >
                <Icon size={17} />
                <span>{formatLabel(sport)}</span>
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
          {availableNeighborhoods.map((neighborhood) => {
            const isSelected =
              selectedNeighborhoods.includes(neighborhood)

            return (
              <button
                key={neighborhood}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onToggleNeighborhood(neighborhood)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isSelected
                    ? "border-[#006b47] bg-[#006b47] text-white hover:bg-[#00875a]"
                    : "border-[#e5e7eb] bg-white text-[#626879] hover:border-[#006b47] hover:bg-[#f0eff5] hover:text-[#006b47]"
                }`}
              >
                {formatLabel(neighborhood)}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
