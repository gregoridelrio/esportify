"use server"

import { createClient } from "@/lib/supabase/server"
import type { CourtFormData } from "@/types/court"

export async function getCourtFormOptions() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false as const,
      error: "Debes iniciar sesión.",
      sports: [],
      neighborhoods: [],
    }
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single()

  if (profile?.role !== "admin") {
    return {
      success: false as const,
      error: "No tienes permisos para realizar esta acción.",
      sports: [],
      neighborhoods: [],
    }
  }

  const [sportsResult, neighborhoodsResult] = await Promise.all([
    supabase.from("sports").select("id, name").order("name"),
    supabase.from("neighborhoods").select("id, name").order("name"),
  ])

  if (sportsResult.error || neighborhoodsResult.error) {
    return {
      success: false as const,
      error: "No se pudieron cargar los deportes y barrios.",
      sports: [],
      neighborhoods: [],
    }
  }

  return {
    success: true as const,
    error: null,
    sports: sportsResult.data,
    neighborhoods: neighborhoodsResult.data,
  }
}

export async function createCourt(formData: CourtFormData) {
  const name = formData.name.trim()
  const description = formData.description.trim()
  const latitude = Number(formData.latitude)
  const longitude = Number(formData.longitude)

  if (!name || !formData.sportId || !formData.neighborhoodId) {
    return {
      success: false,
      error: "Completa el nombre, el deporte y el barrio.",
    }
  }

  if (
    formData.latitude.trim() === "" ||
    formData.longitude.trim() === "" ||
    !Number.isFinite(latitude) ||
    !Number.isFinite(longitude) ||
    latitude < -90 ||
    latitude > 90 ||
    longitude < -180 ||
    longitude > 180
  ) {
    return {
      success: false,
      error: "Introduce unas coordenadas válidas.",
    }
  }

  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false,
      error: "Debes iniciar sesión.",
    }
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single()

  if (profile?.role !== "admin") {
    return {
      success: false,
      error: "No tienes permisos para realizar esta acción.",
    }
  }

  const { error } = await supabase.from("courts").insert({
    name,
    description: description || null,
    sport_id: formData.sportId,
    neighborhood_id: formData.neighborhoodId,
    location: `SRID=4326;POINT(${longitude} ${latitude})`,
    has_lighting: formData.hasLighting,
    is_covered: formData.isCovered,
  })

  if (error) {
    console.error("Error al crear la pista:", error)

    return {
      success: false,
      error: "No se pudo guardar la pista deportiva.",
    }
  }

  return {
    success: true,
    error: null,
  }
}
