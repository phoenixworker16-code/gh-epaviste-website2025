"use client"

import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/vehicules", label: "Nos Véhicules" },
  { href: "/formulaire", label: "Formulaire d'Enlèvement" },
  { href: "/blog", label: "Blog & Conseils" },
  { href: "/a-propos", label: "À Propos" },
  { href: "/contact", label: "Contact" },
  { href: "/services/guide", label: "Guide" },
]

export default function MobileNav() {
  return (
    <div className="xl:hidden">
      <Sheet>
        {/* Bouton hamburger */}
        <SheetTrigger
          aria-label="Ouvrir le menu"
          className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-black hover:bg-gray-100 transition-colors ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Menu className="w-6 h-6" aria-hidden="true" />
        </SheetTrigger>

        {/* Panneau de navigation
            - w-72 et p-0 : reproduit exactement les dimensions d'origine
            - [&>button]:hidden : masque le bouton X par défaut de SheetContent
            - on fournit notre propre SheetClose stylisé ci-dessous
            - l'overlay bg-black/40 est fourni via SheetOverlay
        */}
        <SheetContent
          side="right"
          className="w-72 max-w-none p-0 bg-white border-l border-gray-200 shadow-2xl flex flex-col [&>button:last-child]:hidden"
          aria-describedby={undefined}
        >
          {/* Titre accessible requis par Radix Dialog (visuellement masqué) */}
          <SheetTitle className="sr-only">Menu de navigation</SheetTitle>

          {/* En-tête du menu */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
            <span className="font-bold text-lg text-black">Menu</span>
            {/* SheetClose : ferme le dialog Radix, restaure automatiquement le focus */}
            <SheetClose
              aria-label="Fermer le menu"
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-black hover:bg-gray-100 transition-colors ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </SheetClose>
          </div>

          {/* Liens de navigation */}
          <ul className="flex flex-col py-4 flex-1 overflow-y-auto">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SheetClose asChild>
                  <Link
                    href={link.href}
                    className="block px-6 py-4 text-black font-medium hover:bg-yellow-50 hover:text-yellow-700 transition-colors border-b border-gray-100 last:border-0 focus:bg-yellow-50 focus:text-yellow-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-[-4px]"
                  >
                    {link.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>

          {/* CTA Appeler */}
          <div className="px-6 py-5 border-t border-gray-200">
            <SheetClose asChild>
              <a
                href="tel:+33753120793"
                className="flex items-center justify-center gap-2 w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-4 py-3 rounded-lg transition-colors ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                07 53 12 07 93
              </a>
            </SheetClose>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
