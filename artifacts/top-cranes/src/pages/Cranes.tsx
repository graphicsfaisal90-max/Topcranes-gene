import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Phone, Gauge, Ruler, Weight, Zap, Move, MoveHorizontal } from "lucide-react";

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
  flagship?: boolean;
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
    flagship: true,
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
    flagship: true,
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

const specLabels: Array<{ key: keyof CraneSpec; label: string; icon: React.ElementType }> = [
  { key: "maxCapacity", label: "Max Capacity", icon: Gauge },
  { key: "maxBoomLength", label: "Max Boom Length", icon: Ruler },
  { key: "travelLength", label: "Travel Length", icon: Move },
  { key: "travelWidth", label: "Travel Width", icon: MoveHorizontal },
  { key: "operatingWeight", label: "Operating Weight", icon: Weight },
  { key: "driveSystem", label: "Drive System", icon: Zap },
];

const fleetStats = [
  { value: "10", label: "Crane Models" },
  { value: "50T–600T", label: "Capacity Range" },
  { value: "4", label: "Crane Types" },
  { value: "24/7", label: "Deployment Ready" },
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

      {/* FLEET STATS STRIP */}
      <div className="bg-primary py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-2">
            {fleetStats.map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="font-number text-black text-xl font-bold">{stat.value}</span>
                <span className="text-black/70 text-xs font-bold uppercase tracking-widest">{stat.label}</span>
                {i < fleetStats.length - 1 && (
                  <span className="hidden sm:block text-black/30 text-lg ml-3">·</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="sticky top-[72px] z-30 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-hide -mb-px">
            {filters.map((f) => {
              const count = f === "All" ? cranes.length : cranes.filter((c) => c.type === f).length;
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`flex-shrink-0 flex items-center gap-2.5 px-5 py-4 border-b-2 transition-all duration-200 font-bold uppercase tracking-wider text-sm whitespace-nowrap
                    ${isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-white hover:border-white/30"
                    }`}
                >
                  {f}
                  <span
                    className={`font-number text-xs px-1.5 py-0.5 rounded transition-colors
                      ${isActive
                        ? "bg-primary/20 text-primary"
                        : "bg-secondary text-muted-foreground"
                      }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CRANE CARDS */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="flex flex-col gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((crane, index) => {
                const isReversed = index % 2 !== 0;
                return (
                  <motion.article
                    key={crane.id}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: index * 0.04 }}
                    className="group bg-card border border-border hover:border-primary/40 transition-all duration-300 overflow-hidden"
                  >
                    <div className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}>
                      {/* Image */}
                      <div className="relative w-full lg:w-[40%] aspect-[4/3] lg:aspect-auto lg:min-h-[320px] flex-shrink-0 overflow-hidden">
                        <img
                          src={`${import.meta.env.BASE_URL}images/${crane.img}`}
                          alt={crane.name}
                          className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-700"
                        />
                        {/* Desktop gradient — direction depends on card side */}
                        <div
                          className={`absolute inset-0 hidden lg:block ${
                            isReversed
                              ? "bg-gradient-to-l from-transparent to-card/60"
                              : "bg-gradient-to-r from-transparent to-card/60"
                          }`}
                        />
                        {/* Mobile gradient — always bottom-up */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent lg:hidden" />

                        {/* Flagship badge */}
                        {crane.flagship && (
                          <div className="absolute top-0 right-0 z-20">
                            <div className="bg-primary text-primary-foreground font-number text-xs font-bold tracking-[0.2em] uppercase px-3 py-1.5">
                              Flagship
                            </div>
                          </div>
                        )}

                        {/* Type badge — mobile only */}
                        <div className="absolute top-4 left-4 z-20 lg:hidden">
                          <span className={`text-xs font-bold tracking-widest uppercase px-2.5 py-1 ${typeColors[crane.type]}`}>
                            {crane.type}
                          </span>
                        </div>

                        {/* Index watermark */}
                        <div className="absolute bottom-4 right-4 font-number text-white/10 text-7xl font-black leading-none select-none pointer-events-none">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col flex-grow p-6 sm:p-8 lg:p-10">
                        {/* Header */}
                        <div className="mb-6">
                          <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                            <span className={`hidden lg:inline-block text-xs font-bold tracking-widest uppercase px-2.5 py-1 ${typeColors[crane.type]}`}>
                              {crane.type}
                            </span>
                            <div className="font-number text-primary text-3xl sm:text-4xl font-black leading-none hidden sm:flex items-baseline gap-1.5">
                              {crane.specs.maxCapacity.split(" ")[0]}
                              <span className="text-sm text-muted-foreground font-sans font-medium">
                                {crane.specs.maxCapacity.split(" ")[1]}
                              </span>
                            </div>
                          </div>
                          <h2 className="text-2xl sm:text-3xl font-display text-white leading-tight mt-2">
                            {crane.name}
                          </h2>
                          <p className="text-muted-foreground text-sm mt-1">{crane.tagline}</p>
                        </div>

                        {/* Spec Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-border mb-6 flex-grow">
                          {specLabels.map(({ key, label, icon: Icon }) => (
                            <div key={key} className="bg-background p-3 sm:p-4 group/spec hover:bg-secondary/50 transition-colors">
                              <div className="flex items-center gap-1.5 text-muted-foreground text-xs font-semibold uppercase tracking-wider mb-1.5">
                                <Icon className="w-3 h-3 text-primary/70 flex-shrink-0" />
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
                );
              })}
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
          <p className="text-black/70 text-lg mb-8 max-w-2xl mx-auto font-medium">
            Our fleet extends beyond what's listed here. Contact our team for
            specialist crane sourcing, long-term hire rates, and bespoke
            transport packages.
          </p>
          <a
            href="tel:+97145678901"
            className="inline-flex items-center gap-2 font-number text-2xl font-bold text-black mb-8 hover:underline"
          >
            <Phone className="w-6 h-6" />
            +971 4 567 8901
          </a>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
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
