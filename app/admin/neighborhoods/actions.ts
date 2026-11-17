"use server"

import { createClient } from "@/lib/supabase/server"

export async function createNeighborhood(name: string) {
  const trimmedName = name.trim()

  if (!trimmedName) {
    return {
      success: false,
      error: "Introduce el nombre del barrio.",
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
    .from("neighborhoods")
    .insert({
      name: trimmedName,
      slug,
    })

  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        error: "Este barrio ya existe.",
      }
    }

    return {
      success: false,
      error: "No se pudo guardar el barrio.",
    }
  }

  return {
    success: true,
    error: null,
  }
}

export async function updateNeighborhood(id: string, name: string) {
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
    .from("neighborhoods")
    .update({
      name: trimmedName,
      slug,
    })
    .eq("id", id)

  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        error: "Ya existe un barrio con ese nombre o slug.",
      }
    }

    return {
      success: false,
      error: "No se pudo actualizar el barrio.",
    }
  }

  return {
    success: true,
    error: null,
  }
}

export async function deleteNeighborhood(id: string) {
  if (!id) {
    return {
      success: false,
      error: "Barrio no válido.",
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
    .from("neighborhoods")
    .delete()
    .eq("id", id)

  if (error) {
    if (error.code === "23503") {
      return {
        success: false,
        error: "No se puede eliminar este barrio porque tiene pistas asociadas.",
      }
    }

    return {
      success: false,
      error: "No se pudo eliminar el barrio.",
    }
  }

  return {
    success: true,
    error: null,
  }
}
