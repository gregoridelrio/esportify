"use server"

import { createClient } from "@/lib/supabase/server"

export async function createSport(name: string) {
  const trimmedName = name.trim()

  if (!trimmedName) {
    return {
      success: false,
      error: "Introduce el nombre del deporte.",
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
    .from("sports")
    .insert({
      name: trimmedName,
      slug,
    })

  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        error: "Este deporte ya existe.",
      }
    }

    return {
      success: false,
      error: "No se pudo guardar el deporte.",
    }
  }

  return {
    success: true,
    error: null,
  }
}


export async function updateSport(id: string, name: string) {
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
    .from("sports")
    .update({
      name: trimmedName,
      slug,
    })
    .eq("id", id)

  if (error) {
    if (error.code === "23505") {
      return {
        success: false,
        error: "Ya existe un deporte con ese nombre o slug.",
      }
    }

    return {
      success: false,
      error: "No se pudo actualizar el deporte.",
    }
  }

  return {
    success: true,
    error: null,
  }
}


export async function deleteSport(id: string) {
  if (!id) {
    return {
      success: false,
      error: "Deporte no válido.",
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
    .from("sports")
    .delete()
    .eq("id", id)

  if (error) {
    if (error.code === "23503") {
      return {
        success: false,
        error: "No se puede eliminar este deporte porque tiene pistas asociadas.",
      }
    }

    return {
      success: false,
      error: "No se pudo eliminar el deporte.",
    }
  }

  return {
    success: true,
    error: null,
  }
}
