"use client"

import { useState } from "react"
import { useUserLocation } from "@/hooks/use-user-location"
import { SearchBar } from "@/components/home/search-bar"
import { Filters } from "@/components/home/filters"
import { CourtList } from "@/components/home/court-list"

export function NearbyCourts() {
  const { location, loading, requestLocation } = useUserLocation()

  const [searchInput, setSearchInput] = useState("")
  const [searchTerm, setSearchTerm] = useState("")

  const [selectedSports, setSelectedSports] = useState<string[]>([])
  const [selectedNeighborhoods, setSelectedNeighborhoods] = useState<string[]>([])

  const [availableSports, setAvailableSports] = useState<string[]>([])
  const [availableNeighborhoods, setAvailableNeighborhoods] = useState<string[]>([])

  function handleSearch() {
    setSearchTerm(searchInput.trim())
  }

  function toggleSport(sport: string) {
    setSelectedSports((current) =>
      current.includes(sport)
        ? current.filter((item) => item !== sport)
        : [...current, sport],
    )
  }

  function toggleNeighborhood(neighborhood: string) {
    setSelectedNeighborhoods((current) =>
      current.includes(neighborhood)
        ? current.filter((item) => item !== neighborhood)
        : [...current, neighborhood],
    )
  }

  function resetFilters() {
    setSelectedSports([])
    setSelectedNeighborhoods([])
  }

  return (
    <>
      <SearchBar
        loading={loading}
        requestLocation={requestLocation}
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        onSearch={handleSearch}
      />

      <Filters
        availableSports={availableSports}
        availableNeighborhoods={availableNeighborhoods}
        selectedSports={selectedSports}
        selectedNeighborhoods={selectedNeighborhoods}
        onToggleSport={toggleSport}
        onToggleNeighborhood={toggleNeighborhood}
        onReset={resetFilters}
      />

      <CourtList
        location={location}
        searchTerm={searchTerm}
        selectedSports={selectedSports}
        selectedNeighborhoods={selectedNeighborhoods}
        onAvailableFiltersChange={(sports, neighborhoods) => {
          setAvailableSports(sports)
          setAvailableNeighborhoods(neighborhoods)
        }}
      />
    </>
  )
}
