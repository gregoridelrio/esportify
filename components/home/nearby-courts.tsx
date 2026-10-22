"use client"

import { useUserLocation } from "@/hooks/use-user-location"
import { SearchBar } from "@/components/home/search-bar"
import { Filters } from "@/components/home/filters"
import { CourtList } from "@/components/home/court-list"

export function NearbyCourts() {
  const { location, loading, requestLocation } = useUserLocation(false)

  return (
    <>
      <SearchBar
        loading={loading}
        requestLocation={requestLocation}
      />

      <Filters />

      <CourtList location={location} />
    </>
  )
}
