"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { createSport, updateSport } from "@/app/admin/sports/actions"

type SportDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  sport?: {
    id: string
    name: string
  } | null
}

export function SportDialog({
  open,
  onOpenChange,
  sport,
}: SportDialogProps) {
  const router = useRouter()

  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (open) {
      setName(sport?.name ?? "")
      setError("")
    }
  }, [open, sport])

  async function handleSubmit() {
    setError("")

    if (!name.trim()) {
      setError("Introduce el nombre del deporte.")
      return
    }

    setIsLoading(true)

    try {
      const result = sport
        ? await updateSport(sport.id, name)
        : await createSport(name)

      if (!result.success) {
        setError(result.error ?? "No se pudo guardar el deporte.")
        return
      }

      setName("")
      onOpenChange(false)
      router.refresh()
    } catch {
      setError("Ha ocurrido un error inesperado.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {sport ? "Editar deporte" : "Nuevo deporte"}
          </DialogTitle>

          <DialogDescription>
            {sport
              ? "Modifica el nombre del deporte."
              : "Introduce el nombre del deporte que quieres añadir."}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Input
            placeholder="Ej. Ping pong"
            aria-label="Nombre del deporte"
            value={name}
            onChange={(event) => setName(event.target.value)}
            disabled={isLoading}
          />

          {error && (
            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          )}
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancelar
          </Button>

          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            className="bg-[#006b47] text-white hover:bg-[#005638]"
          >
            {isLoading
              ? "Guardando..."
              : sport
                ? "Guardar cambios"
                : "Guardar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
