"use client"

import { useState } from "react"
import { Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SportDialog } from "@/components/admin/sport-dialog"

type SportEditButtonProps = {
  sport: {
    id: string
    name: string
  }
}

export function SportEditButton({ sport }: SportEditButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label={`Editar ${sport.name}`}
        onClick={() => setOpen(true)}
      >
        <Pencil className="h-4 w-4" />
      </Button>

      <SportDialog
        open={open}
        onOpenChange={setOpen}
        sport={sport}
      />
    </>
  )
}
