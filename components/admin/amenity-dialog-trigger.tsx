"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AmenityDialog } from "@/components/admin/amenity-dialog"
import { Plus } from "lucide-react"

export function AmenityDialogTrigger() {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setDialogOpen(true)}
        className="bg-[#006b47] text-white hover:bg-[#005638]"
      >
        <Plus className="mr-2 h-4 w-4" />
        Nueva comodidad
      </Button>

      <AmenityDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  )
}
