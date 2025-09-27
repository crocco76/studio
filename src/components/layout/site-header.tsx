"use client"

import {
  Briefcase,
  BookText,
  CreditCard,
  LayoutDashboard,
  Menu,
  Package,
  Shapes,
  Users,
  Wrench,
  ClipboardList,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/usuarios", label: "Usuarios", icon: Users },
  { href: "/clientes", label: "Clientes", icon: Briefcase },
  { href: "/productos", label: "Productos", icon: Package },
  { href: "/presupuestos", label: "Presupuestos", icon: ClipboardList },
  { href: "/reparaciones", label: "Reparaciones", icon: Wrench },
  { href: "/arreglos", label: "Arreglos", icon: BookText },
  { href: "/metodos-pago", label: "Métodos de Pago", icon: CreditCard },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Sheet>
        <SheetTrigger asChild>
          <Button size="icon" variant="outline" className="sm:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="sm:max-w-xs">
          <nav className="grid gap-6 text-lg font-medium">
            <Link
              href="#"
              className="group flex h-10 w-10 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:text-base"
            >
              <Shapes className="h-5 w-5 transition-all group-hover:scale-110" />
              <span className="sr-only">GestionPro</span>
            </Link>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-4 px-2.5 text-muted-foreground hover:text-foreground"
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}
