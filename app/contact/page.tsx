import type { Metadata } from "next"
import { ArrowUpRight, Building2, Clock, Mail } from "lucide-react"

import { COMPANY_INFO, STORE_BRANDS } from "@/lib/portfolio"

export const metadata: Metadata = {
  title: "Contact — Merasc Technologies OÜ",
  description:
    "Corporate contact details and store-specific customer support emails for Merasc Technologies OÜ (Estonia, Reg. 17475747).",
}

export default function ContactPage() {
  return (
    <main className="bg-[#F8F9FA]">
      <section className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Contact Merasc Technologies OÜ
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              Reach our corporate team for supplier, logistics, compliance, or
              engineering inquiries, or contact the dedicated customer support
              desk for any of our six online retail stores below.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Corporate Contact */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-slate-950">
              Corporate &amp; Partner Inquiries
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              We respond to all business and support inquiries within one
              business day.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8F9FA] p-4">
                <Mail className="mt-0.5 size-4 shrink-0 text-[#1E40AF]" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="mt-0.5 block text-sm font-semibold text-slate-950 hover:text-[#1E40AF]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8F9FA] p-4">
                <Building2 className="mt-0.5 size-4 shrink-0 text-[#1E40AF]" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Legal entity &amp; registered office
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-950">
                    {COMPANY_INFO.legalName}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-slate-600">
                    Registry code: {COMPANY_INFO.registryCode}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {COMPANY_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8F9FA] p-4">
                <Clock className="mt-0.5 size-4 shrink-0 text-[#1E40AF]" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Operating hours
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-950">
                    {COMPANY_INFO.hours}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-lg bg-slate-900 px-5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
            >
              <Mail className="size-4" />
              Email {COMPANY_INFO.email}
            </a>
          </div>

          {/* Store Support Directory */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-slate-950">
              Store Customer Support Desks
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              For order status, returns, or product questions on a specific
              storefront, contact that store&apos;s support desk directly.
            </p>

            <div className="mt-6 divide-y divide-slate-100 border-t border-slate-100">
              {STORE_BRANDS.map((store) => (
                <div
                  key={store.id}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <a
                      href={store.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-heading text-sm font-semibold text-slate-950 hover:text-[#1E40AF]"
                    >
                      {store.name}
                      <ArrowUpRight className="size-3.5 text-slate-400" />
                    </a>
                    <p className="text-xs text-slate-500">{store.market}</p>
                  </div>
                  <a
                    href={`mailto:${store.supportEmail}`}
                    className="font-mono text-xs font-medium text-[#1E40AF] hover:underline"
                  >
                    {store.supportEmail}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
