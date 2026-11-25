import Link from "next/link"
import {
  LayoutDashboard,
  MapPin,
  Trophy,
  Map,
  ListChecks,
} from "lucide-react"

const navigationItems = [
  {
    label: "Resumen",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Pistas deportivas",
    href: "/admin/courts",
    icon: MapPin,
  },
  {
    label: "Deportes",
    href: "/admin/sports",
    icon: Trophy,
  },
  {
    label: "Comodidades",
    href: "/admin/amenities",
    icon: ListChecks,
  },
  {
    label: "Barrios",
    href: "/admin/neighborhoods",
    icon: Map,
  },
]

export function AdminNav() {
  return (
    <nav className="mt-6 flex flex-wrap gap-2 border-b border-[#e5e7eb] pb-4">
      {navigationItems.map((item) => {
        const Icon = item.icon

        return (
          <Link
            key={item.href}
            href={item.href}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#626879] transition hover:bg-[#eaf3ee] hover:text-[#006b47]"
          >
            <Icon size={18} />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
