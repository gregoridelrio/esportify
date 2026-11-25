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
import {
  createAmenity,
  updateAmenity,
} from "@/app/admin/amenities/actions"

type AmenityDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  amenity?: {
    id: string
    name: string
  } | null
}

export function AmenityDialog({
  open,
  onOpenChange,
  amenity,
}: AmenityDialogProps) {
  const router = useRouter()

  const [name, setName] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (open) {
      setName(amenity?.name ?? "")
      setError("")
    }
  }, [open, amenity])

  async function handleSubmit() {
    setError("")

    if (!name.trim()) {
      setError("Introduce el nombre de la comodidad.")
      return
    }

    setIsLoading(true)

    try {
      const result = amenity
        ? await updateAmenity(amenity.id, name)
        : await createAmenity(name)

      if (!result.success) {
        setError(result.error ?? "No se pudo guardar la comodidad.")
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
            {amenity ? "Editar comodidad" : "Nueva comodidad"}
          </DialogTitle>

          <DialogDescription>
            {amenity
              ? "Modifica el nombre de la comodidad."
              : "Introduce el nombre de la comodidad que quieres añadir."}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          <Input
            placeholder="Ej. Fuente"
            aria-label="Nombre de la comodidad"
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
              : amenity
                ? "Guardar cambios"
                : "Guardar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
