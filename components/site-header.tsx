"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useState } from "react"

import { COMPANY_INFO } from "@/lib/portfolio"

const navItems = [
  { label: "E-Commerce", href: "/#commerce" },
  { label: "AI Lab", href: "/#ai-lab" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F8F9FA]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-slate-900 transition-opacity hover:opacity-80"
        >
          <Image
            src="/merasc-kare-siyah-removebg.png"
            alt="Merasc Technologies"
            width={36}
            height={36}
            priority
            className="size-8 object-contain"
          />
          <span className="font-heading text-[15px] font-semibold tracking-tight text-slate-900">
            Merasc Technologies
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navItems.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href.startsWith("/#") && pathname === "/")
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive && !item.href.startsWith("/#")
                    ? "text-slate-950"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            )
          })}
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E40AF]"
          >
            {COMPANY_INFO.email}
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="inline-flex size-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-1.5 text-sm font-medium text-slate-700 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-1 inline-flex w-fit rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
