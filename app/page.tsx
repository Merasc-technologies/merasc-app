import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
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
    <main id="top" className="overflow-x-clip bg-[#F8F9FA]">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-[linear-gradient(180deg,#FFFFFF_0%,#F6F8FB_100%)]">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 sm:py-18 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12 lg:px-8 lg:py-22">
          <div>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              European direct-to-consumer retail, backed by applied AI
              engineering.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Merasc Technologies operates six specialized online stores across
              the Netherlands, Belgium, Finland, and the United States—while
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

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-slate-200/80 pt-6">
              <div>
                <p className="font-heading text-2xl font-semibold tracking-tight text-slate-950">
                  {STORE_BRANDS.length}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Online brands</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-semibold tracking-tight text-slate-950">
                  4
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Active markets</p>
              </div>
              <div>
                <p className="font-heading text-2xl font-semibold tracking-tight text-slate-950">
                  4.5k+
                </p>
                <p className="mt-0.5 text-xs text-slate-500">Curated SKUs</p>
              </div>
            </div>
          </div>

          {/* Futuristic Architectural AI Sculpture Visual */}
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-[#EEF2F6]">
              <Image
                src="/merasc-ai-hero.jpg"
                alt="Architectural glass and anodized slate prism representing Merasc Technologies commerce and applied AI systems"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* E-Commerce Brands Slider */}
      <section
        id="commerce"
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 sm:py-20 lg:px-8"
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
        className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 py-16 sm:py-20 lg:px-8"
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
      <section className="mx-auto w-full max-w-6xl px-6 pb-16 sm:pb-20 lg:px-8">
        <div className="rounded-2xl border border-slate-900 bg-slate-900 px-6 py-9 text-white sm:px-10 sm:py-12">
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
