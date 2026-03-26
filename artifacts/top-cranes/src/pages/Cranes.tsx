import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Phone } from "lucide-react";

type CraneType = "All-Terrain" | "Crawler" | "Tower" | "Rough Terrain";

interface CraneSpec {
  maxCapacity: string;
  maxBoomLength: string;
  travelLength: string;
  travelWidth: string;
  operatingWeight: string;
  driveSystem: string;
}

interface Crane {
  id: number;
  slug: string;
  name: string;
  type: CraneType;
  img: string;
  tagline: string;
  specs: CraneSpec;
}

const cranes: Crane[] = [
  {
    id: 1,
    slug: "ltm-1050",
    name: "Liebherr LTM 1050-3.1",
    type: "All-Terrain",
    img: "crane-ltm1050.png",
    tagline: "Compact powerhouse for tight urban spaces",
    specs: {
      maxCapacity: "50 Tonnes",
      maxBoomLength: "40 m",
      travelLength: "10.9 m",
      travelWidth: "2.55 m",
      operatingWeight: "36,000 kg",
      driveSystem: "3-axle All-Terrain",
    },
  },
  {
    id: 2,
    slug: "ltm-1090",
    name: "Liebherr LTM 1090-4.2",
    type: "All-Terrain",
    img: "crane-ltm1090.png",
    tagline: "High-capacity versatility for demanding lifts",
    specs: {
      maxCapacity: "90 Tonnes",
      maxBoomLength: "60 m",
      travelLength: "12.8 m",
      travelWidth: "2.75 m",
      operatingWeight: "48,000 kg",
      driveSystem: "4-axle All-Terrain",
    },
  },
  {
    id: 3,
    slug: "ltm-1130",
    name: "Liebherr LTM 1130-5.1",
    type: "All-Terrain",
    img: "crane-ltm1130.png",
    tagline: "Extended reach for infrastructure projects",
    specs: {
      maxCapacity: "130 Tonnes",
      maxBoomLength: "66 m",
      travelLength: "14.0 m",
      travelWidth: "2.75 m",
      operatingWeight: "60,000 kg",
      driveSystem: "5-axle All-Terrain",
    },
  },
  {
    id: 4,
    slug: "ltm-1200",
    name: "Liebherr LTM 1200-5.1",
    type: "All-Terrain",
    img: "crane-ltm1200.png",
    tagline: "Heavy lifting with road-legal mobility",
    specs: {
      maxCapacity: "200 Tonnes",
      maxBoomLength: "80 m",
      travelLength: "16.0 m",
      travelWidth: "3.00 m",
      operatingWeight: "96,000 kg",
      driveSystem: "5-axle All-Terrain",
    },
  },
  {
    id: 5,
    slug: "ltm-1300",
    name: "Liebherr LTM 1300-6.2",
    type: "All-Terrain",
    img: "crane-ltm1300.png",
    tagline: "Powerhouse for heavy industrial installations",
    specs: {
      maxCapacity: "300 Tonnes",
      maxBoomLength: "84 m",
      travelLength: "17.5 m",
      travelWidth: "3.00 m",
      operatingWeight: "108,000 kg",
      driveSystem: "6-axle All-Terrain",
    },
  },
  {
    id: 6,
    slug: "ltm-1500",
    name: "Liebherr LTM 1500-8.1",
    type: "All-Terrain",
    img: "crane-ltm1500.png",
    tagline: "Flagship crane for the most demanding projects",
    specs: {
      maxCapacity: "500 Tonnes",
      maxBoomLength: "84 m",
      travelLength: "20.5 m",
      travelWidth: "3.00 m",
      operatingWeight: "144,000 kg",
      driveSystem: "8-axle All-Terrain",
    },
  },
  {
    id: 7,
    slug: "lr-1300",
    name: "Liebherr LR 1300",
    type: "Crawler",
    img: "crane-lr1300.png",
    tagline: "Maximum stability for complex heavy lifts",
    specs: {
      maxCapacity: "300 Tonnes",
      maxBoomLength: "114 m",
      travelLength: "8.6 m",
      travelWidth: "7.0 m",
      operatingWeight: "268,000 kg",
      driveSystem: "Crawler Track Drive",
    },
  },
  {
    id: 8,
    slug: "manitowoc-18000",
    name: "Manitowoc 18000",
    type: "Crawler",
    img: "crane-manitowoc.png",
    tagline: "Ultra-heavy lattice boom capacity",
    specs: {
      maxCapacity: "600 Tonnes",
      maxBoomLength: "121 m",
      travelLength: "9.1 m",
      travelWidth: "9.1 m",
      operatingWeight: "534,000 kg",
      driveSystem: "Crawler Track Drive",
    },
  },
  {
    id: 9,
    slug: "mdt-219",
    name: "Potain MDT 219 J12",
    type: "Tower",
    img: "crane-mdt219.png",
    tagline: "High-rise precision for vertical construction",
    specs: {
      maxCapacity: "12 Tonnes",
      maxBoomLength: "60 m",
      travelLength: "N/A (static)",
      travelWidth: "N/A (static)",
      operatingWeight: "32,000 kg",
      driveSystem: "Fixed-base Tower",
    },
  },
  {
    id: 10,
    slug: "terex-rt90",
    name: "Terex RT 90",
    type: "Rough Terrain",
    img: "crane-terex-rt90.png",
    tagline: "Rugged performance on unpaved sites",
    specs: {
      maxCapacity: "90 Tonnes",
      maxBoomLength: "47 m",
      travelLength: "9.2 m",
      travelWidth: "3.15 m",
      operatingWeight: "52,000 kg",
      driveSystem: "4-wheel Drive / 4-wheel Steer",
    },
  },
];

const filters: Array<"All" | CraneType> = [
  "All",
  "All-Terrain",
  "Crawler",
  "Tower",
  "Rough Terrain",
];

const typeColors: Record<CraneType, string> = {
  "All-Terrain": "bg-primary text-primary-foreground",
  "Crawler": "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  "Tower": "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  "Rough Terrain": "bg-orange-500/20 text-orange-400 border border-orange-500/30",
};

const specLabels: Array<{ key: keyof CraneSpec; label: string }> = [
  { key: "maxCapacity", label: "Max Capacity" },
  { key: "maxBoomLength", label: "Max Boom Length" },
  { key: "travelLength", label: "Travel Length" },
  { key: "travelWidth", label: "Travel Width" },
  { key: "operatingWeight", label: "Operating Weight" },
  { key: "driveSystem", label: "Drive System" },
];

export default function Cranes() {
  const [activeFilter, setActiveFilter] = useState<"All" | CraneType>("All");

  const filtered =
    activeFilter === "All"
      ? cranes
      : cranes.filter((c) => c.type === activeFilter);

  return (
    <Layout>
      <PageHero
        title="Our Crane Fleet"
        subtitle="10 world-class crane models — ready for deployment across the UAE"
        bgImageUrl={`${import.meta.env.BASE_URL}images/hero-bg.png`}
      />

      {/* FILTER BAR */}
      <div className="sticky top-[72px] z-30 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-hide -mb-px">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`flex-shrink-0 px-6 py-4 border-b-2 transition-all duration-200 font-bold uppercase tracking-wider text-sm whitespace-nowrap
                  ${activeFilter === f
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-white hover:border-white/30"
                  }`}
              >
                {f}
                {f !== "All" && (
                  <span className="ml-2 font-number text-xs opacity-50">
                    {cranes.filter((c) => c.type === f).length}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* CRANE CARDS */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="flex flex-col gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((crane, index) => (
                <motion.article
                  key={crane.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="group bg-card border border-border hover:border-primary/40 transition-all duration-300 overflow-hidden"
                >
                  <div className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                    {/* Image — left 40% on desktop */}
                    <div className="relative w-full lg:w-[40%] aspect-[4/3] lg:aspect-auto lg:min-h-[320px] flex-shrink-0 overflow-hidden">
                      <img
                        src={`${import.meta.env.BASE_URL}images/${crane.img}`}
                        alt={crane.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/60 hidden lg:block" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent lg:hidden" />
                      {/* Type badge on mobile */}
                      <div className="absolute top-4 left-4 lg:hidden">
                        <span className={`text-xs font-bold tracking-widest uppercase px-2.5 py-1 ${typeColors[crane.type]}`}>
                          {crane.type}
                        </span>
                      </div>
                      {/* Index number watermark */}
                      <div className="absolute bottom-4 right-4 font-number text-white/10 text-7xl font-black leading-none select-none pointer-events-none">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                    </div>

                    {/* Content — right 60% */}
                    <div className="flex flex-col flex-grow p-6 sm:p-8 lg:p-10">
                      {/* Header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                        <div>
                          {/* Type badge — desktop only */}
                          <span className={`hidden lg:inline-block text-xs font-bold tracking-widest uppercase px-2.5 py-1 mb-3 ${typeColors[crane.type]}`}>
                            {crane.type}
                          </span>
                          <h2 className="text-2xl sm:text-3xl font-display text-white leading-tight">
                            {crane.name}
                          </h2>
                          <p className="text-muted-foreground text-sm mt-1">{crane.tagline}</p>
                        </div>
                        <div className="font-number text-primary text-4xl font-black leading-none hidden sm:block">
                          {crane.specs.maxCapacity.split(" ")[0]}
                          <span className="text-sm text-muted-foreground font-sans font-medium ml-1">
                            {crane.specs.maxCapacity.split(" ")[1]}
                          </span>
                        </div>
                      </div>

                      {/* Spec Table */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-border mb-6 flex-grow">
                        {specLabels.map(({ key, label }) => (
                          <div key={key} className="bg-background p-3 sm:p-4">
                            <div className="text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-1">
                              {label}
                            </div>
                            <div className="text-white font-bold text-sm sm:text-base font-number">
                              {crane.specs[key]}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* CTA */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4 border-t border-border mt-auto">
                        <Link
                          href={`/contact?service=Crane+Rental&msg=Inquiry+about+${encodeURIComponent(crane.name)}`}
                          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors group/btn"
                        >
                          Request a Quote
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                        </Link>
                        <a
                          href="tel:+97145678901"
                          className="inline-flex items-center gap-2 text-muted-foreground hover:text-white text-sm font-semibold transition-colors"
                        >
                          <Phone className="w-4 h-4" />
                          Speak to a Specialist
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="text-center py-24 text-muted-foreground">
              No cranes found for this filter.
            </div>
          )}
        </div>
      </section>

      {/* BOTTOM ENQUIRY CTA */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,#000_0px,#000_1px,transparent_1px,transparent_10px)]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-black/70 text-xs font-bold tracking-[0.25em] uppercase mb-4">
            Need a specific model?
          </p>
          <h2 className="text-3xl sm:text-5xl font-display text-black mb-4">
            CAN'T FIND WHAT YOU NEED?
          </h2>
          <p className="text-black/70 text-lg mb-10 max-w-2xl mx-auto font-medium">
            Our fleet extends beyond what's listed here. Contact our team for
            specialist crane sourcing, long-term hire rates, and bespoke
            transport packages.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+97145678901"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Our Fleet Team
            </a>
            <Link
              href="/contact"
              className="inline-flex justify-center items-center px-8 py-4 border-2 border-black text-black font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              Send an Enquiry
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
