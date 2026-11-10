"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { SportDialog } from "@/components/admin/sport-dialog"
import { Plus } from "lucide-react"

export function SportDialogTrigger() {
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setDialogOpen(true)}
        className="bg-[#006b47] text-white hover:bg-[#005638]"
      >
        <Plus className="mr-2 h-4 w-4" />
        Nuevo deporte
      </Button>

      <SportDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  )
}
