"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { deleteNeighborhood } from "@/app/admin/neighborhoods/actions"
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

type NeighborhoodDeleteButtonProps = {
  neighborhood: {
    id: string
    name: string
  }
}

export function NeighborhoodDeleteButton({
  neighborhood,
}: NeighborhoodDeleteButtonProps) {
  const router = useRouter()
  const [error, setError] = useState("")
  const [isPending, setIsPending] = useState(false)

  async function handleDelete() {
    setError("")
    setIsPending(true)

    const result = await deleteNeighborhood(neighborhood.id)

    setIsPending(false)

    if (result.error) {
      setError(result.error)
      return
    }

    router.refresh()
  }

  return (
    <>
      <AlertDialog>
        <AlertDialogTrigger
          render={
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Eliminar ${neighborhood.name}`}
            />
          }
        >
          <Trash2 className="h-4 w-4 text-red-600" />
        </AlertDialogTrigger>

        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              ¿Eliminar este barrio?
            </AlertDialogTitle>

            <AlertDialogDescription>
              Vas a eliminar el barrio <strong>{neighborhood.name}</strong>.
              Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>
              Cancelar
            </AlertDialogCancel>

            <AlertDialogAction
              onClick={handleDelete}
              disabled={isPending}
              className="bg-red-600 hover:bg-red-700"
            >
              {isPending ? "Eliminando..." : "Eliminar"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}