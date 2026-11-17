"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NeighborhoodDialog } from "@/components/admin/neighborhood-dialog"

export function NeighborhoodDialogTrigger() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="bg-[#006b47] hover:bg-[#00563a]"
      >
        <Plus className="mr-2 h-4 w-4" />
        Nuevo barrio
      </Button>

      <NeighborhoodDialog
        open={open}
        onOpenChange={setOpen}
      />
    </>
  )
}