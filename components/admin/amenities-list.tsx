import { connection } from "next/server"
import { MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/server"
import { AmenityEditButton } from "@/components/admin/amenity-edit-button"
import { AmenityDeleteButton } from "@/components/admin/amenity-delete-button"

export async function AmenitiesList() {
  await connection()

  const supabase = await createClient()

  const { data: amenities, error } = await supabase
    .from("amenities")
    .select("id, name, slug")
    .order("name")

  if (error) {
    return (
      <p className="mt-8 text-sm text-red-600">
        No se pudieron cargar las comodidades.
      </p>
    )
  }

  if (!amenities || amenities.length === 0) {
    return (
      <Card className="mt-8 border-dashed shadow-none">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <MapPin className="mb-4 h-10 w-10 text-[#9ca3af]" />

          <h3 className="font-semibold text-[#131b2e]">
            Todavía no hay comodidades registradas
          </h3>

          <p className="mt-2 text-sm text-[#626879]">
            Cuando añadas comodidades, aparecerán aquí.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {amenities.map((amenity) => (
        <Card key={amenity.id}>
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-[#006b47]" />

              <div>
                <h3 className="font-semibold text-[#131b2e]">
                  {amenity.name}
                </h3>

                <p className="mt-1 text-xs text-[#626879]">
                  {amenity.slug}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <AmenityEditButton
                amenity={{
                  id: amenity.id,
                  name: amenity.name,
                }}
              />

              <AmenityDeleteButton
                amenity={{
                  id: amenity.id,
                  name: amenity.name,
                }}
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
