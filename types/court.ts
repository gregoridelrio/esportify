export type AdminCourt = {
  id: string
  name: string
  sport: string
  neighborhood: string
  address: string | null
  latitude: number
  longitude: number
  description: string | null
  amenities: string[]
}

export type CourtFormData = {
  name: string
  description: string
  sportId: string
  neighborhoodId: string
  latitude: string
  longitude: string
  hasLighting: boolean
  isCovered: boolean
  amenityIds: string[]
}

export type CourtToEdit = CourtFormData & {
  id: string
}

export type CourtImage = {
  id: string
  storage_path: string
  alt_text: string | null
  display_order: number
}

export type Court = {
  id: string
  name: string
  sport: string
  neighborhood: string | null
  address: string | null
  latitude: number
  longitude: number
  description: string | null
  amenities: string[]
  imageUrl: string | null
}