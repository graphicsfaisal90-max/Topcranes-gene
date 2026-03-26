import { useState, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  ArrowRight, Phone, Shield, Zap, Clock, Wrench,
  ChevronLeft, ChevronRight, Check, Award, Gauge, Ruler, Weight,
} from "lucide-react";

type EquipmentCategory = "Mobile" | "Crawler" | "Tower" | "Specialized" | "Support";

interface EquipmentSpec {
  capacity: string;
  reach: string;
  weight: string;
}

interface EquipmentItem {
  id: number;
  name: string;
  category: EquipmentCategory;
  img: string;
  headline: string;
  desc: string;
  specs: EquipmentSpec;
  features: string[];
  featured?: boolean;
}

const equipmentList: EquipmentItem[] = [
  {
    id: 1,
    name: "All-Terrain Mobile Crane",
    category: "Mobile",
    img: "crane-ltm1050.png",
    headline: "Urban agility meets raw lifting power",
    desc: "Our all-terrain cranes combine highway speed with off-road capability. Fast-deploying and versatile, they are the go-to choice for general construction, industrial, and infrastructure projects across the UAE.",
    specs: { capacity: "Up to 500 T", reach: "84 m", weight: "36–144 T" },
    features: ["Road-legal transport", "All-ground operation", "Fast rigging setup", "Multiple boom configs"],
    featured: true,
  },
  {
    id: 2,
    name: "Crawler Crane",
    category: "Crawler",
    img: "crane-lr1300.png",
    headline: "Maximum stability for the heaviest lifts",
    desc: "Track-mounted for outstanding ground bearing, crawler cranes are essential for heavy industrial lifts, power plant erection, and any application where a mobile crane simply cannot match the required capacity.",
    specs: { capacity: "Up to 600 T", reach: "121 m", weight: "268–534 T" },
    features: ["Unbeatable stability", "Lattice boom system", "Complex lift capability", "No outrigger pads needed"],
    featured: true,
  },
  {
    id: 3,
    name: "Tower Crane",
    category: "Tower",
    img: "crane-mdt219.png",
    headline: "High-rise precision, every floor",
    desc: "Our self-erecting and fixed-base tower cranes are the backbone of high-rise construction. With slewing radius up to 60 m and a consistent lifting capacity at height, they keep vertical projects moving efficiently.",
    specs: { capacity: "Up to 12 T", reach: "60 m", weight: "32 T" },
    features: ["Fixed or self-erecting", "Potain & Liebherr fleet", "On-site operator provided", "Monthly hire available"],
  },
  {
    id: 4,
    name: "Rough Terrain Crane",
    category: "Mobile",
    img: "crane-terex-rt90.png",
    headline: "Built for sites where others stop",
    desc: "Four-wheel-drive and four-wheel-steer, rough terrain cranes excel on unpaved, soft, or slope-heavy sites. Compact footprint makes them ideal for industrial plants and tight construction yards.",
    specs: { capacity: "Up to 90 T", reach: "47 m", weight: "52 T" },
    features: ["4WD / 4-wheel steer", "Compact footprint", "Soft-ground rated", "Single-engine design"],
  },
  {
    id: 5,
    name: "Hydraulic Gantry System",
    category: "Specialized",
    img: "crane-manitowoc.png",
    headline: "Precision lifting in confined spaces",
    desc: "When there is no headroom for a boom crane, hydraulic gantries step in. Infinitely height-adjustable and available in tandem configuration, they can lift and transport the heaviest modules and machinery indoors or in restricted areas.",
    specs: { capacity: "Up to 500 T", reach: "Custom span", weight: "Modular" },
    features: ["No boom required", "Tandem operation", "Millimetre precision", "Indoor / confined use"],
  },
  {
    id: 6,
    name: "Heavy Lift Crawler (Lattice Boom)",
    category: "Crawler",
    img: "crane-manitowoc.png",
    headline: "Unmatched capacity for mega projects",
    desc: "Our lattice boom crawlers are purpose-built for the UAE's mega infrastructure and industrial projects — from oil & gas to bridge construction. Available with luffing jib attachments for even greater reach.",
    specs: { capacity: "600 T", reach: "121 m", weight: "534 T" },
    features: ["Luffing jib option", "Strong-wind rated", "24/7 operations", "Full crew supplied"],
  },
  {
    id: 7,
    name: "Telescopic Handler (Telehandler)",
    category: "Support",
    img: "crane-ltm1050.png",
    headline: "The site workhorse for material placement",
    desc: "Telehandlers provide flexible material handling across the jobsite. With rotating models available, they complement our crane fleet for elevated placement tasks, particularly in residential and commercial construction.",
    specs: { capacity: "Up to 25 T", reach: "28 m", weight: "14 T" },
    features: ["Rotating variants", "Multiple attachments", "Tight-space agility", "Daily / weekly hire"],
  },
  {
    id: 8,
    name: "Self-Propelled Modular Transporter",
    category: "Specialized",
    img: "crane-lr1300.png",
    headline: "Move anything, anywhere",
    desc: "SPMTs are the solution for transporting massive, indivisible loads — pressure vessels, bridge segments, heavy machinery. Infinitely configurable axle lines with computer-controlled hydraulic suspension.",
    specs: { capacity: "Unlimited (per axle)", reach: "N/A", weight: "Variable" },
    features: ["Computer-controlled", "360° steering", "Modular axle lines", "Port to site delivery"],
  },
];

const categories: Array<"All" | EquipmentCategory> = [
  "All", "Mobile", "Crawler", "Tower", "Specialized", "Support",
];

const categoryColors: Record<EquipmentCategory, string> = {
  Mobile: "bg-primary text-primary-foreground",
  Crawler: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  Tower: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  Specialized: "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  Support: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
};

const fleetStats = [
  { value: "8", label: "Equipment Categories" },
  { value: "12T–600T", label: "Capacity Range" },
  { value: "50+", label: "Fleet Units" },
  { value: "24/7", label: "Available" },
];

const capabilities = [
  { icon: Gauge, title: "600T Max Lift", desc: "Heaviest single-crane capacity in our fleet" },
  { icon: Ruler, title: "121 m Reach", desc: "Maximum boom extension available" },
  { icon: Shield, title: "ISO 9001", desc: "Every unit maintained to international standard" },
  { icon: Zap, title: "24hr Deploy", desc: "Equipment on site within one working day" },
  { icon: Clock, title: "Round the Clock", desc: "Night-shift and weekend operations standard" },
  { icon: Wrench, title: "Mobile Workshop", desc: "On-site maintenance crews for zero downtime" },
];

const certifications = [
  "ISO 9001:2015 Quality Management",
  "Dubai Municipality Approved",
  "RTA Permit Ready",
  "Third-Party Inspection Certified",
  "OSHA Safety Compliant",
  "Insurance & Liability Covered",
];

export default function Equipment() {
  const [activeCategory, setActiveCategory] = useState<"All" | EquipmentCategory>("All");
  const capScrollRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeCategory === "All"
      ? equipmentList
      : equipmentList.filter((e) => e.category === activeCategory);

  const featured = equipmentList.filter((e) => e.featured);

  const scrollCap = (dir: "left" | "right") => {
    if (capScrollRef.current) {
      capScrollRef.current.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
    }
  };

  return (
    <Layout>
      <PageHero
        title="Equipment Fleet"
        subtitle="Premium lifting & transport machinery — certified, maintained, and ready to deploy"
        bgImageUrl={`${import.meta.env.BASE_URL}images/about-bg.png`}
      />

      {/* FLEET STATS STRIP */}
      <div className="bg-primary py-4 border-b border-primary/50">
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

      {/* FEATURED EQUIPMENT — 2-column hero cards */}
      <section className="py-16 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">Top of Fleet</p>
              <h2 className="text-3xl sm:text-4xl font-display text-white">Flagship Equipment</h2>
            </div>
            <Link
              href="/cranes"
              className="hidden sm:flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors"
            >
              View Full Crane Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featured.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 sm:h-80 overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/${item.img}`}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-bold tracking-widest uppercase px-2.5 py-1 ${categoryColors[item.category]}`}>
                      {item.category}
                    </span>
                  </div>
                  {/* Capacity */}
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground font-number text-sm font-bold px-3 py-1 tracking-wide">
                    {item.specs.capacity}
                  </div>
                  {/* Name on image */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-1">{item.headline}</p>
                    <h3 className="text-2xl sm:text-3xl font-display text-white leading-tight">{item.name}</h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-5">{item.desc}</p>

                  {/* Mini specs */}
                  <div className="grid grid-cols-3 gap-px bg-border mb-5">
                    {[
                      { label: "Max Capacity", value: item.specs.capacity, icon: Gauge },
                      { label: "Max Reach", value: item.specs.reach, icon: Ruler },
                      { label: "Crane Weight", value: item.specs.weight, icon: Weight },
                    ].map(({ label, value, icon: Icon }) => (
                      <div key={label} className="bg-background p-3">
                        <div className="flex items-center gap-1 text-muted-foreground text-xs uppercase tracking-wider mb-1">
                          <Icon className="w-3 h-3 text-primary/70" /> {label}
                        </div>
                        <div className="text-white font-bold font-number text-sm">{value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {item.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/contact?service=Crane+Rental&msg=Inquiry+about+${encodeURIComponent(item.name)}`}
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors group/btn"
                  >
                    Get a Quote
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER + FULL FLEET GRID */}
      <section className="bg-background">
        {/* Sticky filter bar */}
        <div className="sticky top-[72px] z-30 bg-background/95 backdrop-blur-md border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex overflow-x-auto scrollbar-hide -mb-px">
              {categories.map((cat) => {
                const count = cat === "All"
                  ? equipmentList.length
                  : equipmentList.filter((e) => e.category === cat).length;
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`flex-shrink-0 flex items-center gap-2.5 px-5 py-4 border-b-2 transition-all duration-200 font-bold uppercase tracking-wider text-sm whitespace-nowrap
                      ${isActive
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-white hover:border-white/30"
                      }`}
                  >
                    {cat}
                    <span className={`font-number text-xs px-1.5 py-0.5 rounded transition-colors
                      ${isActive ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((item, index) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="group bg-card border border-border hover:border-primary/40 transition-all duration-300 flex flex-col overflow-hidden"
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <img
                        src={`${import.meta.env.BASE_URL}images/${item.img}`}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      {/* Category badge */}
                      <div className="absolute top-3 left-3">
                        <span className={`text-xs font-bold tracking-widest uppercase px-2 py-0.5 ${categoryColors[item.category]}`}>
                          {item.category}
                        </span>
                      </div>
                      {/* Capacity */}
                      <div className="absolute top-3 right-3 bg-primary text-primary-foreground font-number text-xs font-bold px-2.5 py-1">
                        {item.specs.capacity}
                      </div>
                      {/* Tagline at bottom */}
                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="text-primary text-xs font-bold tracking-widest uppercase opacity-80">{item.headline}</p>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="text-lg font-display text-white mb-2 leading-snug">{item.name}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow">{item.desc}</p>

                      {/* Mini specs row */}
                      <div className="grid grid-cols-3 gap-px bg-border mb-4">
                        {[
                          { label: "Capacity", value: item.specs.capacity },
                          { label: "Reach", value: item.specs.reach },
                          { label: "Weight", value: item.specs.weight },
                        ].map(({ label, value }) => (
                          <div key={label} className="bg-background p-2.5">
                            <div className="text-muted-foreground text-[10px] uppercase tracking-wider mb-0.5">{label}</div>
                            <div className="text-white font-bold font-number text-xs">{value}</div>
                          </div>
                        ))}
                      </div>

                      {/* Features list */}
                      <div className="grid grid-cols-2 gap-1.5 mb-5">
                        {item.features.map((f) => (
                          <div key={f} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Check className="w-3 h-3 text-primary flex-shrink-0" />
                            {f}
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-border mt-auto">
                        <Link
                          href={`/contact?service=Crane+Rental&msg=Inquiry+about+${encodeURIComponent(item.name)}`}
                          className="flex items-center justify-between w-full text-sm font-bold text-white group-hover:text-primary transition-colors uppercase tracking-wider"
                        >
                          <span>Request Inquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">No equipment in this category.</div>
            )}
          </div>
        </div>
      </section>

      {/* CAPABILITIES HORIZONTAL SCROLL */}
      <section className="py-20 bg-secondary border-t border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">What We Deliver</p>
              <h2 className="text-3xl sm:text-4xl font-display text-white">Fleet Capabilities</h2>
            </div>
            <div className="flex gap-2">
              <button onClick={() => scrollCap("left")} className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary text-white transition-all">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={() => scrollCap("right")} className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary text-white transition-all">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={capScrollRef}
            className="flex gap-4 overflow-x-auto pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className="flex-shrink-0 w-52 bg-background border border-border hover:border-primary/50 p-6 flex flex-col gap-4 group transition-all hover:bg-primary/5"
              >
                <div className="w-10 h-10 bg-secondary border border-border flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all">
                  <cap.icon className="w-5 h-5 text-primary group-hover:text-black transition-colors" />
                </div>
                <div>
                  <div className="font-number text-white font-bold text-base mb-1 group-hover:text-primary transition-colors">{cap.title}</div>
                  <p className="text-muted-foreground text-xs leading-relaxed">{cap.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & COMPLIANCE */}
      <section className="py-20 bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-3">Compliance & Safety</p>
              <h2 className="text-3xl sm:text-4xl font-display text-white mb-6">Every Unit Meets the Highest Standards</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                All equipment in our fleet undergoes rigorous third-party inspection before deployment. We maintain a zero-tolerance policy on safety, keeping detailed maintenance records and load-test certificates for every machine.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.35 }}
                    className="flex items-center gap-3 bg-card border border-border p-3 hover:border-primary/40 transition-colors"
                  >
                    <div className="w-5 h-5 bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-white text-sm font-medium">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right — Stats panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { num: "15+", label: "Years in Operation", icon: Award },
                { num: "200+", label: "Projects Completed", icon: Gauge },
                { num: "50+", label: "Fleet Units", icon: Wrench },
                { num: "0", label: "Major Incidents", icon: Shield },
              ].map((s, i) => (
                <div key={i} className="bg-card border border-border p-6 hover:border-primary/40 transition-colors group">
                  <s.icon className="w-6 h-6 text-primary mb-4" />
                  <div className="font-number text-4xl text-primary font-bold mb-1">{s.num}</div>
                  <div className="text-muted-foreground text-sm uppercase tracking-wider font-semibold">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* HIRE PROCESS */}
      <section className="py-20 bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">Simple & Fast</p>
            <h2 className="text-3xl sm:text-4xl font-display text-white">How Equipment Hire Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-border z-0" />
            {[
              { step: "01", title: "Tell Us Your Lift", desc: "Share load weight, lift height, site conditions, and timeline. Our team assesses within hours." },
              { step: "02", title: "We Recommend", desc: "Our engineers propose the optimal crane type, capacity, and configuration for your specific job." },
              { step: "03", title: "Quote & Confirm", desc: "Receive a detailed quote with hire terms, operator costs, and transport logistics included." },
              { step: "04", title: "On-Site, On Time", desc: "Equipment mobilised, operators briefed, and lift ready to proceed — within 24 hours if required." },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative z-10 bg-background border border-border p-6 hover:border-primary/40 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary flex items-center justify-center mb-5">
                  <span className="font-number text-primary-foreground font-bold text-base">{s.step}</span>
                </div>
                <h3 className="font-display text-white text-lg mb-3 uppercase">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,#000_0px,#000_1px,transparent_1px,transparent_10px)]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-black/70 text-xs font-bold tracking-[0.25em] uppercase mb-4">Ready to hire?</p>
          <h2 className="text-3xl sm:text-5xl font-display text-black mb-4">
            DISCUSS YOUR PROJECT TODAY
          </h2>
          <p className="text-black/70 text-lg mb-8 max-w-2xl mx-auto font-medium">
            Our engineering and logistics team will spec the right equipment for your lift, site, and schedule — fast.
          </p>
          <a href="tel:+97145678901" className="inline-flex items-center gap-2 font-number text-2xl font-bold text-black mb-8 hover:underline">
            <Phone className="w-6 h-6" />
            +971 4 567 8901
          </a>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
            <a
              href="tel:+97145678901"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              <Phone className="w-5 h-5" />
              Call Our Team
            </a>
            <Link
              href="/contact"
              className="inline-flex justify-center items-center px-8 py-4 border-2 border-black text-black font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              Get a Quote Online
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
