"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CourtDialog } from "@/components/admin/court-dialog"

export function CourtDialogTrigger() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        className="bg-[#006b47] text-white hover:bg-[#005638]"
      >
        <Plus className="mr-2 h-4 w-4" />
        Nueva pista
      </Button>

      <CourtDialog open={open} onOpenChange={setOpen} />
    </>
  )
}
