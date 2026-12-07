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
  getCourtImages,
  saveCourtImages,
  deleteCourtImage,
} from "@/app/admin/courts/actions"
import type { CourtFormData, CourtImage } from "@/types/court"
import { Checkbox } from "@/components/ui/checkbox"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"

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

async function compressImage(file: File): Promise<File> {
  const image = await createImageBitmap(file)

  const maxDimension = 1920
  const scale = Math.min(
    1,
    maxDimension / Math.max(image.width, image.height)
  )

  const canvas = document.createElement("canvas")
  canvas.width = Math.round(image.width * scale)
  canvas.height = Math.round(image.height * scale)

  const context = canvas.getContext("2d")

  if (!context) {
    image.close()
    throw new Error("No se pudo procesar la imagen.")
  }

  context.drawImage(image, 0, 0, canvas.width, canvas.height)
  image.close()

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) {
          resolve(result)
        } else {
          reject(new Error("No se pudo comprimir la imagen."))
        }
      },
      "image/webp",
      0.82
    )
  })

  const fileName = file.name.replace(/\.[^/.]+$/, "")

  return new File([blob], `${fileName}.webp`, {
    type: "image/webp",
    lastModified: Date.now(),
  })
}


export function CourtDialog({
  open,
  onOpenChange,
  court,
}: CourtDialogProps) {
  const router = useRouter()
  const supabase = createClient()

  const [form, setForm] = useState<CourtFormData>(initialForm)
  const [sports, setSports] = useState<Option[]>([])
  const [neighborhoods, setNeighborhoods] = useState<Option[]>([])
  const [amenities, setAmenities] = useState<Option[]>([])
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingOptions, setIsLoadingOptions] = useState(false)
  const [images, setImages] = useState<CourtImage[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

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

          const imagesResult = await getCourtImages(court.id)

          if (!imagesResult.success) {
            setError(imagesResult.error)
            return
          }

          setImages(imagesResult.images)
        } else {
          setForm(initialForm)
          setImages([])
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

async function handleImageSelection(
  event: React.ChangeEvent<HTMLInputElement>
) {
  const input = event.currentTarget
  const files = Array.from(input.files ?? [])

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/avif",
  ]

  for (const file of files) {
    if (!allowedTypes.includes(file.type)) {
      setError(`El formato de ${file.name} no está permitido.`)
      input.value = ""
      return
    }
  }

  setError("")

  try {
    const compressedFiles = await Promise.all(
      files.map((file) => compressImage(file))
    )

    for (const file of compressedFiles) {
      if (file.size > 5 * 1024 * 1024) {
        throw new Error(
          `${file.name} sigue superando los 5 MB después de comprimirla.`
        )
      }
    }

    setSelectedFiles((current) => [...current, ...compressedFiles])
  } catch (error) {
    setError(
      error instanceof Error
        ? error.message
        : "No se pudieron procesar las fotografías."
    )
  } finally {
    input.value = ""
  }
}

async function uploadCourtImages(courtId: string) {
  for (let index = 0; index < selectedFiles.length; index++) {
    const file = selectedFiles[index]
    const filePath = `${courtId}/${crypto.randomUUID()}.webp`

    const { error: uploadError } = await supabase.storage
      .from("court-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type,
      })

    if (uploadError) {
      console.error("Error al subir la imagen:", uploadError)
      throw new Error(`No se pudo subir ${file.name}.`)
    }

    const result = await saveCourtImages(courtId, [
      {
        storage_path: filePath,
        alt_text: file.name.replace(/\.[^/.]+$/, ""),
        display_order: images.length + index,
      },
    ])

    if (!result.success) {
      await supabase.storage.from("court-images").remove([filePath])
      throw new Error(result.error ?? "No se pudieron guardar los datos de la imagen.")
    }
  }
}

async function handleDeleteImage(imageId: string) {
  setError("")
  setIsLoading(true)

  try {
    const result = await deleteCourtImage(imageId)

    if (!result.success) {
      setError(result.error ?? "No se pudo eliminar la imagen.")
      return
    }

    setImages((current) =>
      current.filter((image) => image.id !== imageId)
    )
  } catch (error) {
    console.error("Error al eliminar la imagen:", error)
    setError("Ha ocurrido un error al eliminar la imagen.")
  } finally {
    setIsLoading(false)
  }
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

    if (court && selectedFiles.length > 0) {
      await uploadCourtImages(court.id)
    }

    setForm(initialForm)
    setSelectedFiles([])
    onOpenChange(false)
    router.refresh()
  } catch (error) {
    console.error("Error al guardar la pista:", error)
    setError(
      error instanceof Error
        ? error.message
        : "Ha ocurrido un error inesperado."
    )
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
          {court && (
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium">Fotografías</p>
                <p className="text-sm text-muted-foreground">
                  Imágenes guardadas de esta pista.
                </p>
              </div>

              <input
                id="court-images"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                multiple
                onChange={handleImageSelection}
                disabled={isLoading || isLoadingOptions}
              />

              {selectedFiles.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm font-medium">
                    Fotografías seleccionadas ({selectedFiles.length})
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {selectedFiles.map((file, index) => (
                      <div key={`${file.name}-${index}`} className="space-y-1">
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Vista previa de ${file.name}`}
                          className="h-32 w-full rounded-md object-cover"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate text-xs text-muted-foreground">
                            {file.name}
                          </p>

                          <button
                            type="button"
                            onClick={() =>
                              setSelectedFiles((current) =>
                                current.filter((_, i) => i !== index)
                              )
                            }
                            className="text-xs text-red-600 hover:text-red-700"
                          >
                            Quitar
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {images.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Esta pista todavía no tiene fotografías.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {images.map((image) => {
                    const imageUrl = supabase.storage
                      .from("court-images")
                      .getPublicUrl(image.storage_path).data.publicUrl

                    return (
                      <div key={image.id} className="space-y-2">
                        <Image
                          src={imageUrl}
                          alt={image.alt_text ?? "Fotografía de la pista"}
                          width={400}
                          height={300}
                          unoptimized
                          className="h-32 w-full rounded-md object-cover"
                        />
                        <p className="text-xs text-muted-foreground">
                          {image.alt_text || "Sin descripción"}
                        </p>
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          className="w-full"
                          onClick={() => handleDeleteImage(image.id)}
                          disabled={isLoading}
                        >
                          Eliminar
                        </Button>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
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
