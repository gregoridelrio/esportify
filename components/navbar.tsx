"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, Volleyball } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navigationLinks = [
  { href: "/#buscar", label: "Explorar" },
  { href: "/about", label: "Sobre nosotros" },
  { href: "/contact", label: "Contacto" },
]

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-10">
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-[#006b47] text-white shadow-sm transition-colors group-hover:bg-[#00875a]">
            <Volleyball size={22} />
          </div>

          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-[#131b2e]">
              Esportify
            </span>
            <span className="-mt-1 hidden text-[10px] font-bold uppercase tracking-wider text-[#006b47] sm:inline">
              Canchas al aire libre
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm font-semibold text-gray-600 transition-colors hover:text-[#006b47]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger
              aria-label="Abrir menú de navegación"
              className="inline-flex cursor-pointer items-center justify-center rounded-lg border-0 p-2 text-[#131b2e] outline-none transition-colors hover:bg-gray-100 active:bg-gray-200"
            >
              <Menu size={24} />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="flex w-[280px] flex-col bg-[#faf8ff] p-6 sm:w-80"
            >
              <div>
                <SheetHeader className="border-b border-gray-200/60 pb-4 text-left">
                  <SheetTitle className="flex items-center gap-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-[#006b47] text-white">
                      <Volleyball size={20} />
                    </div>
                    <span className="text-lg font-bold text-[#131b2e]">
                      Esportify
                    </span>
                  </SheetTitle>
                </SheetHeader>

                <nav className="mt-6 flex flex-col gap-2">
                  {navigationLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="rounded-lg px-3.5 py-3 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200/50 hover:text-[#006b47]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
