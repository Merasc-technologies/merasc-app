"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, ChevronLeft, ChevronRight, Globe2 } from "lucide-react"

import { STORE_BRANDS } from "@/lib/portfolio"

export function StorePortfolioSlider() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)
  const [activeIndex, setActiveIndex] = useState(0)

  const syncScrollState = () => {
    const el = trackRef.current
    if (!el) return
    const maxScroll = el.scrollWidth - el.clientWidth
    setCanPrev(el.scrollLeft > 12)
    setCanNext(el.scrollLeft < maxScroll - 12)

    const firstCard = el.querySelector<HTMLElement>("[data-store-card]")
    if (firstCard) {
      const step = firstCard.offsetWidth + 20
      const idx = Math.round(el.scrollLeft / step)
      setActiveIndex(Math.max(0, Math.min(STORE_BRANDS.length - 1, idx)))
    }
  }

  useEffect(() => {
    syncScrollState()
    window.addEventListener("resize", syncScrollState)
    return () => window.removeEventListener("resize", syncScrollState)
  }, [])

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.querySelector<HTMLElement>("[data-store-card]")
    const distance = firstCard ? firstCard.offsetWidth + 20 : 360
    el.scrollBy({ left: direction * distance, behavior: "smooth" })
  }

  const scrollToIndex = (index: number) => {
    const el = trackRef.current
    if (!el) return
    const cards = el.querySelectorAll<HTMLElement>("[data-store-card]")
    const target = cards[index]
    if (target) {
      el.scrollTo({ left: target.offsetLeft - 4, behavior: "smooth" })
    }
  }

  return (
    <div className="relative">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            E-Commerce Brands
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Merasc Technologies OÜ operates six specialized direct-to-consumer
            online retail stores serving customers across the Netherlands,
            Belgium, Finland, and the United States.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-end">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Previous store"
            className="inline-flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-300 disabled:hover:bg-white disabled:hover:text-slate-800"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Next store"
            className="inline-flex size-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-800 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-slate-300 disabled:hover:bg-white disabled:hover:text-slate-800"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={syncScrollState}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {STORE_BRANDS.map((store) => (
          <article
            key={store.id}
            data-store-card
            className="flex w-[86vw] max-w-[360px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-colors hover:border-slate-300 sm:w-[340px]"
          >
            <div>
              <div
                className="h-1.5 w-full"
                style={{ backgroundColor: store.accentHex }}
              />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-xl font-semibold tracking-tight text-slate-950">
                      {store.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-slate-500">
                      {store.domain}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    <Globe2 className="size-3 text-slate-500" />
                    {store.market}
                  </span>
                </div>

                <p className="mt-4 text-xs font-semibold text-slate-500">
                  {store.category}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {store.summary}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4">
                  {store.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-600"
                    >
                      <span
                        className="size-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: store.accentHex }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/70 px-6 py-3.5">
              <a
                href={`mailto:${store.supportEmail}`}
                className="font-mono text-[11px] text-slate-500 transition-colors hover:text-slate-900"
              >
                {store.supportEmail}
              </a>
              <a
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] transition-colors hover:text-slate-950"
              >
                Visit store
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Store slides">
          {STORE_BRANDS.map((store, idx) => (
            <button
              key={store.id}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Show ${store.name}`}
              aria-selected={activeIndex === idx}
              className={`h-1.5 rounded-full transition-all ${
                activeIndex === idx
                  ? "w-6 bg-slate-900"
                  : "w-1.5 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
        <p className="text-xs text-slate-500">
          {STORE_BRANDS.length} live storefronts operated by Merasc Technologies OÜ
        </p>
      </div>
    </div>
  )
}
