"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function Navbar() {
  return (
    <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-40 border-b border-gray-100">
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto px-4 md:px-10 h-16">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-[#006b47] flex items-center justify-center text-white shadow-sm group-hover:bg-[#00875a] transition-colors">
            <span className="material-symbols-outlined text-[22px]">sports_handball</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-[#131b2e]">Esportify</span>
            <span className="text-[10px] font-bold text-[#006b47] tracking-wider uppercase -mt-1 hidden sm:inline">
              Canchas al aire libre
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="#explorar"
            className="text-[#006b47] border-b-2 border-[#006b47] font-semibold text-sm pb-1"
          >
            Explorar
          </Link>
          <Link
            href="#mapa"
            className="text-gray-600 font-semibold text-sm hover:text-[#006b47] transition-colors"
          >
            Mapa
          </Link>
          <Link
            href="#comunidad"
            className="text-gray-600 font-semibold text-sm hover:text-[#006b47] transition-colors"
          >
            Comunidad
          </Link>
          <Link
            href="#anadir"
            className="text-gray-600 font-semibold text-sm hover:text-[#006b47] transition-colors"
          >
            Añadir Spot
          </Link>
        </nav>

        {/* Desktop Auth Actions & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button 
              variant="outline" 
              className="border-gray-300 text-[#131b2e] hover:bg-emerald-50 hover:border-[#006b47] hover:text-[#006b47] font-semibold text-sm transition-all cursor-pointer"
            >
              Iniciar Sesión
            </Button>
            <Button 
              className="bg-[#006b47] hover:!bg-[#00875a] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
            >
              Registrarse
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger className="p-2 rounded-lg text-[#131b2e] hover:bg-gray-100 active:bg-gray-200 transition-colors cursor-pointer inline-flex items-center justify-center border-0 outline-none" aria-label="Abrir menú de navegación">
                <span className="material-symbols-outlined text-2xl pointer-events-none">menu</span>
              </SheetTrigger>
              
              {/* 
                - w-72: Ancho más compacto y estilizado (similar al mockup).
                - bg-[#faf8ff]: Color blanco-hueso sólido de fondo (evita transparencia).
                - [&>button]: Estiliza o ajusta el botón de cierre nativo de shadcn si fuera necesario.
                - data-[state=open]:bg-black/80 controla el fondo oscuro exterior (overlay más opaco e intenso).
              */}
              <SheetContent 
                side="right" 
                className="w-[280px] sm:w-80 p-6 flex flex-col justify-between bg-[#faf8ff] border-l border-gray-200 shadow-2xl [&>button]:text-[#131b2e] [&>button]:rounded-lg [&>button]:p-1.5 [&>button]:transition-colors [&>button]:hover:bg-gray-200/70"
              >
                <div>
                  <SheetHeader className="text-left pb-4 border-b border-gray-200/60">
                    <SheetTitle className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#006b47] flex items-center justify-center text-white">
                        <span className="material-symbols-outlined text-lg">sports_handball</span>
                      </div>
                      <span className="text-lg font-bold text-[#131b2e]">Esportify</span>
                    </SheetTitle>
                  </SheetHeader>

                  {/* Mobile Navigation Links (con Mis Guardados y Añadir Spot añadidos) */}
                  <nav className="flex flex-col gap-2 mt-6">
                    <Link
                      href="#explorar"
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#eaedff] text-[#006b47] font-semibold text-sm transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">explore</span>
                      <span>Explorar Spots</span>
                    </Link>
                    <Link
                      href="#mapa"
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-gray-700 font-semibold text-sm hover:bg-gray-200/50 hover:text-[#131b2e] transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">map</span>
                      <span>Mapa Interactivo</span>
                    </Link>
                    <Link
                      href="#comunidad"
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-gray-700 font-semibold text-sm hover:bg-gray-200/50 hover:text-[#131b2e] transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">group</span>
                      <span>Comunidad y Retos</span>
                    </Link>
                    <Link
                      href="#guardados"
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-gray-700 font-semibold text-sm hover:bg-gray-200/50 hover:text-[#131b2e] transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">bookmark</span>
                      <span>Mis Guardados</span>
                    </Link>
                    <Link
                      href="#anadir"
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-gray-700 font-semibold text-sm hover:bg-gray-200/50 hover:text-[#131b2e] transition-colors"
                    >
                      <span className="material-symbols-outlined text-xl">add_location_alt</span>
                      <span>Añadir Nuevo Spot</span>
                    </Link>
                  </nav>
                </div>

                {/* Mobile Drawer Footer / Auth Buttons */}
                <div className="flex flex-col gap-2.5 pt-6 border-t border-gray-200/60">
                  <Button className="w-full bg-[#006b47] hover:!bg-[#00875a] text-white font-semibold transition-all cursor-pointer shadow-sm">
                    Añadir Spot
                  </Button>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <Button variant="outline" className="w-full font-semibold bg-white hover:bg-gray-50 border-gray-300 text-xs transition-all cursor-pointer">
                      Iniciar Sesión
                    </Button>
                    <Button className="w-full font-semibold bg-[#c1f100] text-[#161e00] hover:bg-[#abd600] text-xs transition-all cursor-pointer border-0">
                      Registrarse
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}