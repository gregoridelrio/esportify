"use client"

import Link from "next/link"
import { useCookieConsent } from "@/components/cookie-consent"
import {
  Volleyball,
  Code2,
  MessageSquare,
  Share2,
} from "lucide-react"

export function Footer() {
  const { openCookieSettings } = useCookieConsent()

  async function handleShare() {
    const shareData = {
      title: "Esportify",
      text: "Descubre espacios deportivos gratuitos al aire libre.",
      url: window.location.origin,
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch {
        // El usuario puede cancelar el menú de compartir.
      }
    } else {
      await navigator.clipboard.writeText(shareData.url)
    }
  }

  return (
    <footer className="mt-auto bg-[#272f43] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c3f400] text-[#161e00]">
                <Volleyball className="h-6 w-6" />
              </span>

              <span className="text-2xl font-bold tracking-tight">
                Esportify
              </span>
            </Link>

            <p className="max-w-md text-sm leading-relaxed text-slate-200">
              La plataforma comunitaria abierta para descubrir, mapear y
              disfrutar de instalaciones deportivas gratuitas al aire libre
              en tu barrio.
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-[#c3f400]">
              <span>● 100% público</span>
              <span>● Sin ánimo de lucro</span>
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold">
              Deportes Urbanos
            </h3>

            <ul className="space-y-3 text-sm text-slate-200">
              <li>
                <Link
                  href="/#explorar"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Ping Pong
                </Link>
              </li>
              <li>
                <Link
                  href="/#explorar"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Calistenia
                </Link>
              </li>
              <li>
                <Link
                  href="/#explorar"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Petanca
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold">
              Directorio Barrios
            </h3>

            <ul className="space-y-3 text-sm text-slate-200">
              <li>
                <Link
                  href="/#explorar"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Gracia
                </Link>
              </li>
              <li>
                <Link
                  href="/#explorar"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Poblenou
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-bold">
              Información
            </h3>

            <ul className="space-y-3 text-sm text-slate-200">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Sobre Esportify
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/legal-notice"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Aviso legal
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Política de cookies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openCookieSettings}
                  className="transition-colors hover:text-[#c3f400]"
                >
                  Preferencias de cookies
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-white/15 pt-8 sm:flex-row">
          <p className="text-center text-sm text-slate-200 sm:text-left">
            © 2026 Esportify. Red comunitaria de deportes al aire libre.
            Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-5 text-slate-200">
            <a
              aria-label="Repositorio de Esportify en GitHub"
              href="https://github.com/gregoridelrio/esportify"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#c3f400]"
            >
              <Code2 className="h-5 w-5" />
            </a>

            <Link
              aria-label="Contactar con Esportify"
              href="/contact"
              className="transition-colors hover:text-[#c3f400]"
            >
              <MessageSquare className="h-5 w-5" />
            </Link>

            <button
              type="button"
              aria-label="Compartir Esportify"
              onClick={handleShare}
              className="transition-colors hover:text-[#c3f400]"
            >
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
