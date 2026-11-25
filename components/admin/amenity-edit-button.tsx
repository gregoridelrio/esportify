
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import { AmenityDialog } from "@/components/admin/amenity-dialog"

type AmenityEditButtonProps = {
  amenity: {
    id: string
    name: string
  }
}

export function AmenityEditButton({
  amenity,
}: AmenityEditButtonProps) {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Editar ${amenity.name}`}
        onClick={() => setDialogOpen(true)}
      >
        <Pencil className="h-4 w-4" />
      </Button>

      <AmenityDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        amenity={amenity}
      />
    </>
  )
}
