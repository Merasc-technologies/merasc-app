import Link from "next/link"
import {
  ArrowUpRight,
  Building2,
  Code2,
  Cpu,
  Mail,
  PackageCheck,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react"

import { StorePortfolioSlider } from "@/components/store-slider"
import { COMPANY_INFO, LAB_PROJECTS, STORE_BRANDS } from "@/lib/portfolio"

export default function HomePage() {
  return (
    <main id="top" className="bg-[#F8F9FA]">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
              <span className="size-1.5 rounded-full bg-[#1E40AF]" />
              Registered in Estonia · Registry code {COMPANY_INFO.registryCode}
            </p>
            <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
              European direct-to-consumer retail, backed by applied AI
              engineering.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Merasc Technologies OÜ operates six niche online stores across the
              Netherlands, Belgium, Finland, and the United States—while
              building internal commerce automation, machine learning
              experiments, and connected software in our engineering lab.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#commerce"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-slate-900 px-5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
              >
                Explore our stores
              </a>
              <a
                href="#ai-lab"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-medium text-slate-800 transition-colors hover:border-slate-900 hover:text-slate-950"
              >
                View AI Lab
              </a>
            </div>
          </div>

          {/* Corporate Identity Dossier Card */}
          <aside className="rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  Corporate profile
                </p>
                <p className="mt-0.5 font-heading text-lg font-semibold text-slate-950">
                  {COMPANY_INFO.legalName}
                </p>
              </div>
              <div className="flex size-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800">
                <Building2 className="size-4" />
              </div>
            </div>

            <dl className="mt-5 space-y-3.5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-500">Jurisdiction</dt>
                <dd className="font-medium text-slate-900">
                  {COMPANY_INFO.jurisdiction}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-500">Registry code</dt>
                <dd className="font-mono text-xs font-medium text-slate-900">
                  {COMPANY_INFO.registryCode}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-500">Retail portfolio</dt>
                <dd className="font-medium text-slate-900">
                  {STORE_BRANDS.length} active storefronts
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-500">Active markets</dt>
                <dd className="font-medium text-slate-900">
                  NL, BE, FI, US
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-slate-500">Primary contact</dt>
                <dd>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-medium text-[#1E40AF] hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 rounded-xl border border-slate-200/90 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">
                Registered office
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {COMPANY_INFO.address}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* E-Commerce Brands Slider */}
      <section
        id="commerce"
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 lg:px-8"
      >
        <StorePortfolioSlider />
      </section>

      {/* Operating Standards Strip */}
      <section className="border-y border-slate-200/80 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 md:grid-cols-3 lg:px-8">
          <div className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
              <PackageCheck className="size-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-semibold text-slate-950">
                EU-based fulfillment
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                European orders dispatch from regional warehousing partners with
                tracked parcel delivery via DHL, DPD, and PostNL.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
              <ShieldCheck className="size-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-semibold text-slate-950">
                Transparent consumer policies
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Every storefront publishes clear pricing in local currency,
                30-day return windows, and dedicated email customer support.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-900">
              <Cpu className="size-5" />
            </div>
            <div>
              <h3 className="font-heading text-base font-semibold text-slate-950">
                Software-assisted operations
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Catalog quality, structured product feeds, and store reliability
                are maintained through custom internal tooling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI & Engineering Lab */}
      <section
        id="ai-lab"
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-20 lg:px-8"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Artificial Intelligence &amp; Engineering Lab
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Alongside our retail brands, we develop applied AI workflows,
              machine learning code experiments, and software prototypes.
              Open-source repositories and technical notes will be published
              here as projects reach public release.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-xs text-slate-600">
            <TerminalSquare className="size-3.5 text-[#1E40AF]" />
            Public releases coming soon
          </span>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {LAB_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-500">
                    {project.area}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-lg font-semibold tracking-tight text-slate-950">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-xs">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:text-slate-950"
                    >
                      <Code2 className="size-3.5" />
                      View code
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-slate-400">
                      <Code2 className="size-3.5" />
                      Repository &amp; writeup pending release
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact Band */}
      <section className="mx-auto w-full max-w-6xl px-6 pb-20 lg:px-8">
        <div className="rounded-2xl border border-slate-900 bg-slate-900 px-7 py-10 text-white sm:px-10 sm:py-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
                Partner, supplier, or compliance inquiries
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                For wholesale partnerships, European payment and logistics
                coordination, or engineering inquiries regarding{" "}
                {COMPANY_INFO.legalName}, reach our team directly by email.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-100"
              >
                <Mail className="size-4" />
                {COMPANY_INFO.email}
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center rounded-lg border border-white/20 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                All store contacts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
