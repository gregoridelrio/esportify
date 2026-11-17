"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createNeighborhood, updateNeighborhood } from "@/app/admin/neighborhoods/actions"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type NeighborhoodDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  neighborhood?: {
    id: string
    name: string
  }
}

export function NeighborhoodDialog({
  open,
  onOpenChange,
  neighborhood,
}: NeighborhoodDialogProps) {
  const router = useRouter()
  const [name, setName] = useState(neighborhood?.name ?? "")
  const [error, setError] = useState("")
  const [isPending, setIsPending] = useState(false)

  const isEditing = Boolean(neighborhood)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setIsPending(true)

    const result = isEditing
      ? await updateNeighborhood(neighborhood!.id, name)
      : await createNeighborhood(name)

    setIsPending(false)

    if (result.error) {
      setError(result.error)
      return
    }

    onOpenChange(false)
    setName("")
    router.refresh()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {isEditing ? "Editar barrio" : "Nuevo barrio"}
            </DialogTitle>

            <DialogDescription>
              {isEditing
                ? "Modifica el nombre del barrio."
                : "Introduce el nombre del barrio que quieres añadir."}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ej. Poblenou"
              required
              maxLength={100}
              autoFocus
            />

            {error && (
              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              Cancelar
            </Button>

            <Button type="submit" disabled={isPending || !name.trim()}>
              {isPending
                ? "Guardando..."
                : isEditing
                  ? "Guardar cambios"
                  : "Crear barrio"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}