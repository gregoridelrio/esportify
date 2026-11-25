"use server"

import { createClient } from "@/lib/supabase/server"

export async function createAmenity(name: string) {
  const trimmedName = name.trim()

  if (!trimmedName) {
    return {
      success: false,
      error: "Introduce el nombre de la comodidad.",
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

  const slug = trimmedName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

  const { error } = await supabase
    .from("amenities")
    .insert({
      name: trimmedName,
      slug,
    })

  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        error: "Esta comodidad ya existe.",
      }
    }

    return {
      success: false,
      error: "No se pudo guardar la comodidad.",
    }
  }

  return {
    success: true,
    error: null,
  }
}

export async function updateAmenity(id: string, name: string) {
  const trimmedName = name.trim()

  if (!id || !trimmedName) {
    return {
      success: false,
      error: "Introduce un nombre válido.",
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

  const slug = trimmedName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

  const { error } = await supabase
    .from("amenities")
    .update({
      name: trimmedName,
      slug,
    })
    .eq("id", id)

  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        error: "Ya existe una comodidad con ese nombre o slug.",
      }
    }

    return {
      success: false,
      error: "No se pudo actualizar la comodidad.",
    }
  }

  return {
    success: true,
    error: null,
  }
}

export async function deleteAmenity(id: string) {
  if (!id) {
    return {
      success: false,
      error: "Comodidad no válida.",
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
    .from("amenities")
    .delete()
    .eq("id", id)

  if (error) {
    return {
      success: false,
      error: "No se pudo eliminar la comodidad.",
    }
  }

  return {
    success: true,
    error: null,
  }
}
