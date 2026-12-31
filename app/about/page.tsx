import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight, Building2, Code2, Globe2, ShoppingBag } from "lucide-react"

import { COMPANY_INFO, STORE_BRANDS } from "@/lib/portfolio"

export const metadata: Metadata = {
  title: "About — Merasc Technologies OÜ",
  description:
    "Corporate overview of Merasc Technologies OÜ (Estonia, Reg. 17475747): European e-commerce operations and applied AI software engineering.",
}

export default function AboutPage() {
  return (
    <main className="bg-[#F8F9FA]">
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              About Merasc Technologies OÜ
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Founded in Estonia in 2026, Merasc Technologies OÜ combines
              focused direct-to-consumer e-commerce with applied software and AI
              engineering. We operate specialized online retail stores across
              Europe and the United States and build the internal tools that
              keep catalog quality, storefront performance, and customer support
              consistent.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
              <ShoppingBag className="size-5" />
            </div>
            <h2 className="mt-5 font-heading text-xl font-semibold text-slate-950">
              Direct-to-Consumer E-Commerce
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Rather than running generic marketplaces, we build focused niche
              storefronts tailored to local languages, currencies, and consumer
              expectations—spanning pet care (KnusPoot), home barista and
              kitchen organization (KeukenPlek), indoor plant care (VarenHuis),
              cycling gear (FietsKoers), Nordic sauna recovery (Löylyco), and
              sleep wellness (Restmend).
            </p>
          </article>

          <article className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="flex size-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
              <Code2 className="size-5" />
            </div>
            <h2 className="mt-5 font-heading text-xl font-semibold text-slate-950">
              Applied AI &amp; Software Engineering
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Our engineering work focuses on practical automation for online
              commerce—multilingual catalog curation, search &amp; merchant feed
              validation, automated monitoring—as well as independent research
              in machine learning, language models, and connected hardware
              systems.
            </p>
          </article>
        </div>

        {/* Legal Registry Information */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <Building2 className="size-5 text-[#1E40AF]" />
            <h2 className="font-heading text-xl font-semibold text-slate-950">
              Company Registration Details
            </h2>
          </div>

          <dl className="mt-6 grid gap-x-8 gap-y-4 border-t border-slate-100 pt-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-slate-500">Legal entity</dt>
              <dd className="mt-1 font-medium text-slate-950">
                {COMPANY_INFO.legalName}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Estonian registry code</dt>
              <dd className="mt-1 font-mono text-slate-950">
                {COMPANY_INFO.registryCode}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Registered address</dt>
              <dd className="mt-1 text-slate-950">{COMPANY_INFO.address}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Official email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="font-medium text-[#1E40AF] hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Operating Storefronts Directory */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <Globe2 className="size-5 text-[#1E40AF]" />
            <h2 className="font-heading text-xl font-semibold text-slate-950">
              Active Storefronts ({STORE_BRANDS.length})
            </h2>
          </div>

          <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {STORE_BRANDS.map((store) => (
              <a
                key={store.id}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-xl border border-slate-200 p-4 transition-colors hover:border-slate-400"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-base font-semibold text-slate-950">
                      {store.name}
                    </span>
                    <ArrowUpRight className="size-4 text-slate-400 transition-colors group-hover:text-[#1E40AF]" />
                  </div>
                  <p className="mt-0.5 font-mono text-xs text-slate-500">
                    {store.domain}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    {store.category} · {store.market}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-7 py-6">
          <p className="text-sm text-slate-600">
            Need corporate documentation or store-specific assistance?
          </p>
          <Link
            href="/contact"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
          >
            Contact our team
          </Link>
        </div>
      </section>
    </main>
  )
}
