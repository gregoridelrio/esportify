"use client"

import { useState } from "react"
import { Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CourtDialog } from "@/components/admin/court-dialog"

type CourtEditButtonProps = {
  court: {
    id: string
    name: string
  }
}

export function CourtEditButton({ court }: CourtEditButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Editar ${court.name}`}
        onClick={() => setOpen(true)}
      >
        <Pencil className="h-4 w-4" />
      </Button>

      <CourtDialog
        open={open}
        onOpenChange={setOpen}
        court={court}
      />
    </>
  )
}
