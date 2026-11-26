"use client"

import { useEffect, useState } from "react"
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
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  createCourt,
  updateCourt,
  getCourtFormOptions,
  getCourtForEdit,
} from "@/app/admin/courts/actions"
import type { CourtFormData } from "@/types/court"
import { Checkbox } from "@/components/ui/checkbox"

type CourtDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  court?: {
    id: string
    name: string
  } | null
}

type Option = {
  id: string
  name: string
}

const initialForm: CourtFormData = {
  name: "",
  description: "",
  sportId: "",
  neighborhoodId: "",
  latitude: "",
  longitude: "",
  hasLighting: false,
  isCovered: false,
  amenityIds: [],
}

export function CourtDialog({
  open,
  onOpenChange,
  court,
}: CourtDialogProps) {
  const router = useRouter()

  const [form, setForm] = useState<CourtFormData>(initialForm)
  const [sports, setSports] = useState<Option[]>([])
  const [neighborhoods, setNeighborhoods] = useState<Option[]>([])
  const [amenities, setAmenities] = useState<Option[]>([])
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingOptions, setIsLoadingOptions] = useState(false)

  useEffect(() => {
    if (!open) return

    async function loadData() {
      setIsLoadingOptions(true)
      setError("")

      try {
        const optionsResult = await getCourtFormOptions()

        if (!optionsResult.success) {
          setError(optionsResult.error)
          return
        }

        setSports(optionsResult.sports)
        setNeighborhoods(optionsResult.neighborhoods)
        setAmenities(optionsResult.amenities)

        if (court) {
          const courtResult = await getCourtForEdit(court.id)

          if (!courtResult.success) {
            setError(courtResult.error)
            return
          }

          setForm(courtResult.court)
        } else {
          setForm(initialForm)
        }
      } catch {
        setError("No se pudieron cargar los datos del formulario.")
      } finally {
        setIsLoadingOptions(false)
      }
    }

    void loadData()
  }, [open, court])

  function updateField<K extends keyof CourtFormData>(
    field: K,
    value: CourtFormData[K]
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  function toggleAmenity(amenityId: string, checked: boolean) {
    setForm((current) => ({
      ...current,
      amenityIds: checked
        ? [...current.amenityIds, amenityId]
        : current.amenityIds.filter((id) => id !== amenityId),
    }))
  }

  async function handleSubmit() {
    setError("")

    if (
      !form.name.trim() ||
      !form.sportId ||
      !form.neighborhoodId ||
      !form.latitude.trim() ||
      !form.longitude.trim()
    ) {
      setError("Completa todos los campos obligatorios.")
      return
    }

    setIsLoading(true)

    try {
      const result = court
        ? await updateCourt(court.id, form)
        : await createCourt(form)

      if (!result.success) {
        setError(result.error ?? "No se pudo guardar la pista.")
        return
      }

      setForm(initialForm)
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
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {court ? "Editar pista deportiva" : "Nueva pista deportiva"}
          </DialogTitle>

          <DialogDescription>
            {court
              ? "Modifica los datos de esta pista deportiva."
              : "Introduce los datos de la pista que quieres registrar."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label htmlFor="court-name" className="text-sm font-medium">
              Nombre *
            </label>

            <Input
              id="court-name"
              placeholder="Ej. Pista de ping pong del Poblenou"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              disabled={isLoading || isLoadingOptions}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Deporte *</label>

            <Select
              value={form.sportId}
              onValueChange={(value) => updateField("sportId", value ?? "")}
              disabled={isLoading || isLoadingOptions}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {sports.find((sport) => sport.id === form.sportId)?.name ??
                    "Selecciona un deporte"}
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                {sports.map((sport) => (
                  <SelectItem key={sport.id} value={sport.id}>
                    {sport.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Barrio *</label>

            <Select
              value={form.neighborhoodId}
              onValueChange={(value) =>
                updateField("neighborhoodId", value ?? "")
              }
              disabled={isLoading || isLoadingOptions}
            >
              <SelectTrigger className="w-full">
                <SelectValue>
                  {neighborhoods.find(
                    (neighborhood) => neighborhood.id === form.neighborhoodId
                  )?.name ?? "Selecciona un barrio"}
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                {neighborhoods.map((neighborhood) => (
                  <SelectItem key={neighborhood.id} value={neighborhood.id}>
                    {neighborhood.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="court-description" className="text-sm font-medium">
              Descripción
            </label>

            <Textarea
              id="court-description"
              placeholder="Describe brevemente la pista..."
              value={form.description}
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              disabled={isLoading || isLoadingOptions}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <label htmlFor="court-latitude" className="text-sm font-medium">
                Latitud *
              </label>

              <Input
                id="court-latitude"
                type="number"
                step="any"
                placeholder="41.3996"
                value={form.latitude}
                onChange={(event) =>
                  updateField("latitude", event.target.value)
                }
                disabled={isLoading || isLoadingOptions}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="court-longitude" className="text-sm font-medium">
                Longitud *
              </label>

              <Input
                id="court-longitude"
                type="number"
                step="any"
                placeholder="2.2047"
                value={form.longitude}
                onChange={(event) =>
                  updateField("longitude", event.target.value)
                }
                disabled={isLoading || isLoadingOptions}
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="court-lighting" className="text-sm font-medium">
              Tiene iluminación
            </label>

            <Switch
              id="court-lighting"
              checked={form.hasLighting}
              onCheckedChange={(checked) =>
                updateField("hasLighting", checked)
              }
              disabled={isLoading || isLoadingOptions}
            />
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="court-covered" className="text-sm font-medium">
              Está cubierta
            </label>

            <Switch
              id="court-covered"
              checked={form.isCovered}
              onCheckedChange={(checked) =>
                updateField("isCovered", checked)
              }
              disabled={isLoading || isLoadingOptions}
            />
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium">Comodidades</p>
              <p className="text-sm text-muted-foreground">
                Selecciona las comodidades disponibles en esta pista.
              </p>
            </div>

            {amenities.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No hay comodidades disponibles.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {amenities.map((amenity) => (
                  <label
                    key={amenity.id}
                    className="flex items-center gap-2 text-sm"
                  >
                    <Checkbox
                      checked={form.amenityIds.includes(amenity.id)}
                      onCheckedChange={(checked) =>
                        toggleAmenity(amenity.id, checked === true)
                      }
                      disabled={isLoading || isLoadingOptions}
                    />
                    {amenity.name}
                  </label>
                ))}
              </div>
            )}
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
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
            disabled={isLoading || isLoadingOptions}
            className="bg-[#006b47] text-white hover:bg-[#005638]"
          >
            {isLoading
              ? "Guardando..."
              : court
                ? "Guardar cambios"
                : "Guardar pista"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
