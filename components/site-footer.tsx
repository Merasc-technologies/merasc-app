import Link from "next/link"
import Image from "next/image"

import { COMPANY_INFO, STORE_BRANDS } from "@/lib/portfolio"

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.9fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/merasc-kare-siyah-removebg.png"
                alt="Merasc Technologies logo"
                width={40}
                height={40}
                className="size-9 object-contain"
              />
              <div>
                <p className="font-heading text-base font-semibold text-slate-950">
                  {COMPANY_INFO.legalName}
                </p>
                <p className="font-mono text-xs text-slate-500">
                  Registry code {COMPANY_INFO.registryCode}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              European direct-to-consumer e-commerce operator and applied AI
              software studio registered in Estonia.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              {COMPANY_INFO.address}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-950">
              Online Stores
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {STORE_BRANDS.map((store) => (
                <li key={store.id}>
                  <a
                    href={store.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-slate-950"
                  >
                    {store.name}{" "}
                    <span className="font-mono text-xs text-slate-400">
                      ({store.domain})
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-950">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/" className="transition-colors hover:text-slate-950">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#commerce"
                  className="transition-colors hover:text-slate-950"
                >
                  E-Commerce Brands
                </Link>
              </li>
              <li>
                <Link
                  href="/#ai-lab"
                  className="transition-colors hover:text-slate-950"
                >
                  AI &amp; Engineering Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-slate-950"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-slate-950"
                >
                  Contact
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-medium text-slate-900 transition-colors hover:text-[#1E40AF]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights
            reserved.
          </p>
          <p>
            Estonian Commercial Register {COMPANY_INFO.registryCode}
          </p>
        </div>
      </div>
    </footer>
  )
}
