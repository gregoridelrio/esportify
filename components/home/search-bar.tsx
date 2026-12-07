"use client"

import { LocateFixed, Search } from "lucide-react"

type SearchBarProps = {
  loading: boolean
  requestLocation: () => void
  searchInput: string
  onSearchInputChange: (value: string) => void
  onSearch: () => void
}

export function SearchBar({
  loading,
  requestLocation,
  searchInput,
  onSearchInputChange,
  onSearch,
}: SearchBarProps) {
  return (
    <section id="buscar" aria-label="Buscar canchas" className="w-full">
      <div className="flex flex-col gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-3 shadow-md sm:flex-row sm:items-center sm:gap-4 sm:p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3">
          <Search className="shrink-0 text-[#006b47]" size={22} />

          <input
            type="search"
            value={searchInput}
            onChange={(event) => onSearchInputChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                onSearch()
              }
            }}
            placeholder="Busca un deporte, una cancha o un barrio..."
            aria-label="Busca un deporte, una cancha o un barrio"
            className="h-12 min-w-0 flex-1 bg-transparent text-sm text-[#131b2e] outline-none placeholder:text-[#858b99] sm:text-base"
          />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0">
          <button
            type="button"
            onClick={requestLocation}
            disabled={loading}
            className="inline-flex min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#f0eff5] px-3 py-3 text-sm font-semibold text-[#131b2e] transition-colors duration-200 hover:bg-[#c3f400] hover:text-[#161e00] disabled:cursor-wait disabled:opacity-60 sm:px-4"
          >
            <LocateFixed className="shrink-0" size={18} />
            <span className="truncate">
              {loading ? "Localizando..." : "Cerca de mí"}
            </span>
          </button>

          <button
            type="button"
            onClick={onSearch}
            className="inline-flex min-w-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#006b47] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#00875a] sm:px-5"
          >
            <Search size={16} />
            Buscar
          </button>
        </div>
      </div>
    </section>
  )
}
