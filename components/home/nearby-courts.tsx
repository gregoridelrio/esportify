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

  function handleSearch() {
    setSearchTerm(searchInput.trim())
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

      <Filters />

<CourtList location={location} searchTerm={searchTerm} />
    </>
  )
}
