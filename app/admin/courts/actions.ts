"use server"

import { createClient } from "@/lib/supabase/server"
import type { AdminCourt, CourtFormData } from "@/types/court"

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
      amenities: [],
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
      amenities: [],
    }
  }

  const [sportsResult, neighborhoodsResult, amenitiesResult] =
    await Promise.all([
      supabase.from("sports").select("id, name").order("name"),
      supabase.from("neighborhoods").select("id, name").order("name"),
      supabase.from("amenities").select("id, name").order("name"),
    ])

  if (
    sportsResult.error ||
    neighborhoodsResult.error ||
    amenitiesResult.error
  ) {
    return {
      success: false as const,
      error: "No se pudieron cargar los datos del formulario.",
      sports: [],
      neighborhoods: [],
      amenities: [],
    }
  }

  return {
    success: true as const,
    error: null,
    sports: sportsResult.data,
    neighborhoods: neighborhoodsResult.data,
    amenities: amenitiesResult.data,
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

  const { data: court, error } = await supabase
    .from("courts")
    .insert({
      name,
      description: description || null,
      sport_id: formData.sportId,
      neighborhood_id: formData.neighborhoodId,
      location: `SRID=4326;POINT(${longitude} ${latitude})`,
      has_lighting: formData.hasLighting,
      is_covered: formData.isCovered,
    })
    .select("id")
    .single()

  if (error || !court) {
    console.error("Error al crear la pista:", error)

    return {
      success: false,
      error: "No se pudo guardar la pista deportiva.",
    }
  }

  if (formData.amenityIds.length > 0) {
    const { error: amenitiesError } = await supabase
      .from("court_amenities")
      .insert(
        formData.amenityIds.map((amenityId) => ({
          court_id: court.id,
          amenity_id: amenityId,
        }))
      )

    if (amenitiesError) {
      console.error("Error al guardar las comodidades:", amenitiesError)

      return {
        success: false,
        error: "La pista se creó, pero no se pudieron guardar sus comodidades.",
      }
    }
  }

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
    courtId: court.id,
  }
}

export async function updateCourt(
  id: string,
  formData: CourtFormData
) {
  const name = formData.name.trim()
  const description = formData.description.trim()
  const latitude = Number(formData.latitude)
  const longitude = Number(formData.longitude)

  if (!id || !name || !formData.sportId || !formData.neighborhoodId) {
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

  const { error } = await supabase
    .from("courts")
    .update({
      name,
      description: description || null,
      sport_id: formData.sportId,
      neighborhood_id: formData.neighborhoodId,
      location: `SRID=4326;POINT(${longitude} ${latitude})`,
      has_lighting: formData.hasLighting,
      is_covered: formData.isCovered,
    })
    .eq("id", id)

  if (error) {
    console.error("Error al actualizar la pista:", error)

    return {
      success: false,
      error: "No se pudo actualizar la pista deportiva.",
    }
  }

  const { error: deleteAmenitiesError } = await supabase
    .from("court_amenities")
    .delete()
    .eq("court_id", id)

  if (deleteAmenitiesError) {
    console.error("Error al actualizar las comodidades:", deleteAmenitiesError)

    return {
      success: false,
      error: "No se pudieron actualizar las comodidades.",
    }
  }

  if (formData.amenityIds.length > 0) {
    const { error: insertAmenitiesError } = await supabase
      .from("court_amenities")
      .insert(
        formData.amenityIds.map((amenityId) => ({
          court_id: id,
          amenity_id: amenityId,
        }))
      )

    if (insertAmenitiesError) {
      console.error("Error al guardar las comodidades:", insertAmenitiesError)

      return {
        success: false,
        error: "No se pudieron guardar las nuevas comodidades.",
      }
    }
  }

  return {
    success: true,
    error: null,
  }
}

export async function getCourtForEdit(id: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false as const,
      error: "Debes iniciar sesión.",
      court: null,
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
      court: null,
    }
  }

  const [courtResult, courtsResult, amenitiesResult] = await Promise.all([
    supabase
      .from("courts")
      .select(
        "id, name, description, sport_id, neighborhood_id, has_lighting, is_covered"
      )
      .eq("id", id)
      .single(),

    supabase.rpc("get_courts"),

    supabase
      .from("court_amenities")
      .select("amenity_id")
      .eq("court_id", id),
  ])

  if (
  courtResult.error ||
  courtsResult.error ||
  amenitiesResult.error ||
  !courtResult.data
) {
    return {
      success: false as const,
      error: "No se pudieron recuperar los datos de la pista.",
      court: null,
    }
  }

  const courtWithCoordinates = (
    courtsResult.data as AdminCourt[]
  ).find((court) => court.id === id)

  if (!courtWithCoordinates) {
    return {
      success: false as const,
      error: "No se pudieron recuperar las coordenadas de la pista.",
      court: null,
    }
  }

  return {
    success: true as const,
    error: null,
    court: {
      id: courtResult.data.id,
      name: courtResult.data.name,
      description: courtResult.data.description ?? "",
      sportId: courtResult.data.sport_id,
      neighborhoodId: courtResult.data.neighborhood_id,
      latitude: String(courtWithCoordinates.latitude),
      longitude: String(courtWithCoordinates.longitude),
      hasLighting: courtResult.data.has_lighting,
      isCovered: courtResult.data.is_covered,
      amenityIds: amenitiesResult.data.map((amenity) => amenity.amenity_id),
    },
  }
}

export async function deleteCourt(id: string) {
  if (!id) {
    return {
      success: false,
      error: "No se ha indicado una pista válida.",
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

  const { error } = await supabase
    .from("courts")
    .delete()
    .eq("id", id)

  if (error) {
    console.error("Error al eliminar la pista:", error)

    return {
      success: false,
      error: "No se pudo eliminar la pista deportiva.",
    }
  }

  return {
    success: true,
    error: null,
  }
}

export async function getCourtImages(courtId: string) {
  if (!courtId) {
    return {
      success: false as const,
      error: "No se ha indicado una pista válida.",
      images: [],
    }
  }

  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return {
      success: false as const,
      error: "Debes iniciar sesión.",
      images: [],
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
      images: [],
    }
  }

  const { data, error } = await supabase
    .from("court_images")
    .select("id, storage_path, alt_text, display_order")
    .eq("court_id", courtId)
    .order("display_order", { ascending: true })

  if (error) {
    console.error("Error al recuperar las imágenes:", error)

    return {
      success: false as const,
      error: "No se pudieron cargar las imágenes de la pista.",
      images: [],
    }
  }

  return {
    success: true as const,
    error: null,
    images: data,
  }
}

export async function saveCourtImages(
  courtId: string,
  images: {
    storage_path: string
    alt_text: string | null
    display_order: number
  }[]
) {
  if (!courtId || images.length === 0) {
    return {
      success: false,
      error: "No se han indicado imágenes válidas.",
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

  const { error } = await supabase
    .from("court_images")
    .insert(
      images.map((image) => ({
        court_id: courtId,
        storage_path: image.storage_path,
        alt_text: image.alt_text,
        display_order: image.display_order,
      }))
    )

  if (error) {
    console.error("Error al guardar las imágenes:", error)

    return {
      success: false,
      error: "No se pudieron guardar las imágenes.",
    }
  }

  return {
    success: true,
    error: null,
  }
}


export async function deleteCourtImage(imageId: string) {
  if (!imageId) {
    return {
      success: false,
      error: "No se ha indicado una imagen válida.",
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

  const { data: image, error: imageError } = await supabase
    .from("court_images")
    .select("storage_path")
    .eq("id", imageId)
    .single()

  if (imageError || !image) {
    return {
      success: false,
      error: "No se ha encontrado la imagen.",
    }
  }

  const { error: storageError } = await supabase.storage
    .from("court-images")
    .remove([image.storage_path])

  if (storageError) {
    console.error("Error al eliminar la imagen de Storage:", storageError)

    return {
      success: false,
      error: "No se pudo eliminar el archivo de imagen.",
    }
  }

  const { error: deleteError } = await supabase
    .from("court_images")
    .delete()
    .eq("id", imageId)

  if (deleteError) {
    console.error("Error al eliminar el registro de imagen:", deleteError)

    return {
      success: false,
      error: "No se pudo eliminar el registro de la imagen.",
    }
  }

  return {
    success: true,
    error: null,
  }
}