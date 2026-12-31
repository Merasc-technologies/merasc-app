export interface StoreBrand {
  id: string
  name: string
  domain: string
  url: string
  supportEmail: string
  category: string
  market: string
  accentHex: string
  summary: string
  highlights: string[]
}

export interface LabProject {
  id: string
  title: string
  area: string
  status: "In development" | "Publishing soon" | "Research"
  summary: string
  stack: string[]
  repoUrl?: string
  demoUrl?: string
}

export const COMPANY_INFO = {
  legalName: "Merasc Technologies OÜ",
  registryCode: "17475747",
  jurisdiction: "Estonia (EU)",
  address: "Männimäe/1, Pudisoo küla, Kuusalu vald, Harju maakond, 74626, Estonia",
  email: "contact@merasc.com",
  hours: "Monday – Friday, 09:00 – 17:00 CET",
} as const

export const STORE_BRANDS: StoreBrand[] = [
  {
    id: "knuspoot",
    name: "KnusPoot",
    domain: "knuspoot.nl",
    url: "https://knuspoot.nl",
    supportEmail: "support@knuspoot.nl",
    category: "Pet Care & Comfort",
    market: "Netherlands & Belgium",
    accentHex: "#B45309",
    summary:
      "Orthopedic pet beds, sturdy cat trees, grooming essentials, and safe travel gear curated for dogs and cats across NL and BE.",
    highlights: ["760+ curated products", "2–4 day EU delivery", "30-day free returns"],
  },
  {
    id: "keukenplek",
    name: "KeukenPlek",
    domain: "keukenplek.nl",
    url: "https://keukenplek.nl",
    supportEmail: "support@keukenplek.nl",
    category: "Home Barista & Organization",
    market: "Netherlands & Belgium",
    accentHex: "#7C2D12",
    summary:
      "Specialty coffee gear, espresso tools, airtight pantry containers, and modular storage systems for calmer kitchens and homes.",
    highlights: ["1,250+ curated products", "Barista & kitchen focus", "NL & BE fulfillment"],
  },
  {
    id: "varenhuis",
    name: "VarenHuis",
    domain: "varenhuis.nl",
    url: "https://varenhuis.nl",
    supportEmail: "support@varenhuis.nl",
    category: "Indoor Botanicals & Planters",
    market: "Netherlands & Belgium",
    accentHex: "#15803D",
    summary:
      "Ceramic planters, self-watering pots, botanical stands, and plant care accessories tailored for modern European interiors.",
    highlights: ["550+ curated products", "Botanical home niche", "EU-based logistics"],
  },
  {
    id: "fietskoers",
    name: "FietsKoers",
    domain: "fietskoers.nl",
    url: "https://fietskoers.nl",
    supportEmail: "support@fietskoers.nl",
    category: "Cycling & E-Bike Gear",
    market: "Netherlands & Belgium",
    accentHex: "#1D4ED8",
    summary:
      "High-security bicycle locks, waterproof commuter panniers, ergonomic saddles, and maintenance tools built for daily riders.",
    highlights: ["500+ curated products", "Commuter & e-bike gear", "Tracked EU shipping"],
  },
  {
    id: "loylyco",
    name: "Löylyco",
    domain: "loylyco.fi",
    url: "https://loylyco.fi",
    supportEmail: "support@loylyco.fi",
    category: "Nordic Sauna & Recovery",
    market: "Finland",
    accentHex: "#334155",
    summary:
      "Sauna textiles, natural birch and essential oils, cold-plunge accessories, and Nordic home wellness essentials.",
    highlights: ["790+ curated products", "Finnish storefront", "Wellness & recovery"],
  },
  {
    id: "restmend",
    name: "Restmend",
    domain: "restmend.com",
    url: "https://restmend.com",
    supportEmail: "support@restmend.com",
    category: "Sleep & Evening Recovery",
    market: "United States",
    accentHex: "#4338CA",
    summary:
      "Red light therapy devices, acoustic sound machines, weighted silk masks, and restorative bedroom accessories.",
    highlights: ["710+ curated products", "US retail storefront", "Sleep & recovery focus"],
  },
]

// Add published repositories, demos, and writeups here as AI & engineering projects go live.
export const LAB_PROJECTS: LabProject[] = [
  {
    id: "commerce-automation",
    title: "Multi-Store Catalog & Feed Intelligence",
    area: "Commerce Systems",
    status: "In development",
    summary:
      "Internal pipelines for automated catalog hygiene, multilingual product normalization, structured schema validation, and storefront monitoring across six European and US stores.",
    stack: ["Python", "TypeScript", "WooCommerce API"],
  },
  {
    id: "llm-ml-notebooks",
    title: "Language Models & Neural Architecture Notes",
    area: "Applied AI",
    status: "Publishing soon",
    summary:
      "Hands-on implementations, tokenization studies, and small-scale training notebooks exploring transformer internals and practical inference workflows. Source code and writeups will be published here.",
    stack: ["Python", "PyTorch", "Jupyter"],
  },
  {
    id: "connected-hardware",
    title: "Connected Sensors & Embedded Prototypes",
    area: "Hardware & Edge AI",
    status: "Research",
    summary:
      "Exploratory prototypes combining microcontrollers, wearable sensors, and lightweight edge software for real-world telemetry and everyday consumer devices.",
    stack: ["ESP32", "C++ / MicroPython", "Edge ML"],
  },
]
