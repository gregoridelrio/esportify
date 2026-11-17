"use client"

import { useState } from "react"
import { Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { NeighborhoodDialog } from "@/components/admin/neighborhood-dialog"

type NeighborhoodEditButtonProps = {
  neighborhood: {
    id: string
    name: string
  }
}

export function NeighborhoodEditButton({
  neighborhood,
}: NeighborhoodEditButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(true)}
        aria-label={`Editar ${neighborhood.name}`}
      >
        <Pencil className="h-4 w-4" />
      </Button>

      <NeighborhoodDialog
        open={open}
        onOpenChange={setOpen}
        neighborhood={neighborhood}
      />
    </>
  )
}