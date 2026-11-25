"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { deleteAmenity } from "@/app/admin/amenities/actions"

type AmenityDeleteButtonProps = {
  amenity: {
    id: string
    name: string
  }
}

export function AmenityDeleteButton({
  amenity,
}: AmenityDeleteButtonProps) {
  const router = useRouter()
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  async function handleDelete() {
    setError("")
    setIsLoading(true)

    try {
      const result = await deleteAmenity(amenity.id)

      if (!result.success) {
        setError(result.error ?? "No se pudo eliminar la comodidad.")
        return
      }

      router.refresh()
    } catch {
      setError("Ha ocurrido un error inesperado.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Eliminar ${amenity.name}`}
              className="text-red-600 hover:bg-red-50 hover:text-red-700"
            />
          }
        >
          <Trash2 className="h-4 w-4" />
        </AlertDialogTrigger>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              ¿Eliminar esta comodidad?
            </AlertDialogTitle>

            <AlertDialogDescription>
              ¿Estás seguro de que quieres eliminar «{amenity.name}»?
              Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isLoading}>
              Cancelar
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleDelete}
              disabled={isLoading}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {isLoading ? "Eliminando..." : "Eliminar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {error && (
        <p className="mt-2 text-xs text-red-600">
          {error}
        </p>
      )}
    </>
  )
}
