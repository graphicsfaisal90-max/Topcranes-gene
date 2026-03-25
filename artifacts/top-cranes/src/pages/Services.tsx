import { useState, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { Construction, Truck, Settings, HardHat, Check, ArrowRight, ChevronLeft, ChevronRight, Phone, Zap, Shield, Clock, Users } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    id: "crane-rental",
    number: "01",
    title: "Crane Rental",
    tagline: "The right crane for every lift",
    icon: Construction,
    img: "service-crane-rental.png",
    desc: "Our diverse fleet of well-maintained cranes is ready to tackle projects of any magnitude. From tight urban spaces to massive infrastructure sites, we have the right lifting equipment with certified operators on standby.",
    features: [
      "Tower Cranes (Top-slewing & Flat-top)",
      "Mobile All-Terrain Cranes (up to 1,200T)",
      "Crawler Cranes for heavy foundation work",
      "Rough Terrain Cranes for unpaved sites",
      "Available for daily, weekly, or monthly hire"
    ],
    stats: [
      { val: "1,200T", label: "Max Capacity" },
      { val: "50+", label: "Fleet Units" },
      { val: "24/7", label: "Support" },
    ],
    accent: "#FFD700",
  },
  {
    id: "heavy-transport",
    number: "02",
    title: "Heavy Transport",
    tagline: "Moving what others can't",
    icon: Truck,
    img: "service-heavy-transport.png",
    desc: "We specialize in the logistics of moving oversized, overweight, and complex cargo across the UAE. Our specialized transport fleet ensures safe and timely delivery from port to project, with full RTA permitting and police escort coordination.",
    features: [
      "Multi-axle hydraulic trailers (SPMTs)",
      "Low-bed and Flat-bed trailers",
      "Route surveying and clearance planning",
      "Police escort and RTA permit coordination",
      "Port handling and modular transport"
    ],
    stats: [
      { val: "UAE", label: "Full Coverage" },
      { val: "500T+", label: "Max Load" },
      { val: "0", label: "Incidents" },
    ],
    accent: "#FFD700",
  },
  {
    id: "lifting-solutions",
    number: "03",
    title: "Lifting Solutions",
    tagline: "Engineering precision, executed safely",
    icon: Settings,
    img: "service-lifting-solutions.png",
    desc: "Complex lifts require precise engineering. Our technical team provides comprehensive planning and simulation to ensure safety and efficiency before the crane even arrives on site. From ground bearing analysis to tandem crane coordination.",
    features: [
      "3D Lift Planning & AutoCAD Simulation",
      "Ground bearing pressure calculations",
      "Custom rigging design and supply",
      "Method Statement & Risk Assessment (RAMS)",
      "Tandem and multi-crane lift coordination"
    ],
    stats: [
      { val: "3D", label: "Lift Planning" },
      { val: "ISO", label: "9001 Certified" },
      { val: "100%", label: "Safe Record" },
    ],
    accent: "#FFD700",
  },
  {
    id: "project-support",
    number: "04",
    title: "Project Support",
    tagline: "Expert teams, any shift",
    icon: HardHat,
    img: "service-project-support.png",
    desc: "A successful operation relies on skilled people. We provide the certified personnel and continuous support needed to keep your project moving without delays — from appointed persons to mobile maintenance units available around the clock.",
    features: [
      "Third-party certified Crane Operators",
      "Experienced Riggers and Banksmen",
      "Appointed Persons / Lifting Supervisors",
      "24/7 on-site mobile maintenance units",
      "Spare parts availability and backup equipment"
    ],
    stats: [
      { val: "200+", label: "Projects Done" },
      { val: "24/7", label: "Maintenance" },
      { val: "15+", label: "Years Exp." },
    ],
    accent: "#FFD700",
  }
];

const industries = [
  { name: "Commercial Construction", icon: "🏢" },
  { name: "Oil & Gas", icon: "⚙️" },
  { name: "Infrastructure & Roads", icon: "🛣️" },
  { name: "Power & Utilities", icon: "⚡" },
  { name: "Marine & Port", icon: "⚓" },
  { name: "Industrial Plants", icon: "🏭" },
  { name: "Residential Highrise", icon: "🏗️" },
  { name: "Government Projects", icon: "🏛️" },
];

const whyPoints = [
  { icon: Shield, title: "ISO 9001 Safety", desc: "Every lift is governed by strict safety protocols and full regulatory compliance." },
  { icon: Zap, title: "Rapid Mobilization", desc: "Equipment on site within 24 hours for urgent project requirements." },
  { icon: Clock, title: "24/7 Operations", desc: "Round-the-clock availability — we work whenever your project demands it." },
  { icon: Users, title: "Expert Crews", desc: "All operators are third-party certified with 10+ years of UAE site experience." },
];

export default function Services() {
  const [activeService, setActiveService] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -300 : 300, behavior: "smooth" });
    }
  };

  return (
    <Layout>
      <PageHero
        title="Our Services"
        subtitle="Comprehensive Lifting & Transport Solutions"
      />

      {/* SERVICE TABS NAV */}
      <div className="sticky top-[72px] z-30 bg-background/95 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto scrollbar-hide -mb-px">
            {services.map((s, i) => (
              <button
                key={s.id}
                onClick={() => setActiveService(i)}
                className={`flex-shrink-0 flex items-center gap-3 px-6 py-4 border-b-2 transition-all duration-200 font-bold uppercase tracking-wider text-sm whitespace-nowrap
                  ${activeService === i
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-white hover:border-white/30"
                  }`}
              >
                <span className="font-number text-xs opacity-60">{s.number}</span>
                {s.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ACTIVE SERVICE DETAIL */}
      <section className="bg-background overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {/* Full-width image banner */}
            <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
              <div className="absolute inset-0 bg-black/50 z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent z-20" />
              <img
                src={`${import.meta.env.BASE_URL}images/${services[activeService].img}`}
                alt={services[activeService].title}
                className="w-full h-full object-cover scale-105"
              />
              {/* Overlay content */}
              <div className="absolute inset-0 z-30 flex items-end pb-12 px-6 sm:px-12 lg:px-20">
                <div className="max-w-2xl">
                  <div className="font-number text-primary text-6xl sm:text-8xl font-black opacity-20 leading-none mb-2 select-none">
                    {services[activeService].number}
                  </div>
                  <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">
                    {services[activeService].tagline}
                  </p>
                  <h2 className="text-4xl sm:text-6xl font-display text-white leading-tight">
                    {services[activeService].title.toUpperCase()}
                  </h2>
                </div>
              </div>
              {/* Prev/Next arrows */}
              <div className="absolute top-1/2 right-6 z-40 -translate-y-1/2 flex flex-col gap-3">
                <button
                  onClick={() => setActiveService(prev => (prev === 0 ? services.length - 1 : prev - 1))}
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-primary/80 border border-white/20 text-white hover:text-black transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveService(prev => (prev + 1) % services.length)}
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-primary/80 border border-white/20 text-white hover:text-black transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content + Stats */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Description + Features */}
                <div className="lg:col-span-2">
                  <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 border-l-4 border-primary pl-5">
                    {services[activeService].desc}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {services[activeService].features.map((f, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 * i, duration: 0.3 }}
                        className="flex items-start gap-3 bg-card border border-border p-4 hover:border-primary/40 transition-colors group"
                      >
                        <div className="mt-0.5 w-5 h-5 flex-shrink-0 bg-primary/10 flex items-center justify-center">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-white text-sm font-medium leading-snug">{f}</span>
                      </motion.div>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
                  >
                    Request This Service
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                {/* Stats Panel */}
                <div className="space-y-4">
                  {services[activeService].stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i + 0.2, duration: 0.4 }}
                      className="bg-card border border-border p-6 hover:border-primary/40 transition-colors"
                    >
                      <div className="font-number text-4xl sm:text-5xl text-primary font-black mb-1">{stat.val}</div>
                      <div className="text-muted-foreground text-sm uppercase tracking-widest font-semibold">{stat.label}</div>
                    </motion.div>
                  ))}
                  <div className="bg-primary p-6">
                    <p className="text-primary-foreground font-bold text-sm uppercase tracking-widest mb-4">Need a Quote?</p>
                    <a
                      href="tel:+97145678901"
                      className="flex items-center gap-2 text-primary-foreground font-bold text-lg"
                    >
                      <Phone className="w-5 h-5" />
                      +971 4 567 8901
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* SERVICE THUMBNAILS ROW */}
      <section className="py-12 bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s, i) => (
              <motion.button
                key={s.id}
                onClick={() => setActiveService(i)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative overflow-hidden aspect-[4/3] group ${activeService === i ? "ring-2 ring-primary" : ""}`}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/${s.img}`}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 transition-colors duration-300 ${activeService === i ? "bg-primary/30" : "bg-black/60 group-hover:bg-black/40"}`} />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                  <div className="font-number text-white/50 text-xs mb-0.5">{s.number}</div>
                  <div className="font-display text-white text-sm sm:text-base uppercase leading-tight">{s.title}</div>
                </div>
                {activeService === i && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-primary flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-black" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES WE SERVE — Horizontal Scrollable Slider */}
      <section className="py-20 bg-background overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">Sectors</p>
              <h2 className="text-3xl sm:text-4xl font-display text-white">Industries We Serve</h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scroll("left")}
                className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary text-white transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-10 h-10 flex items-center justify-center border border-border hover:border-primary hover:text-primary text-white transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {industries.map((ind, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="flex-shrink-0 bg-card border border-border hover:border-primary/50 p-6 sm:p-8 flex flex-col items-center justify-center gap-3 w-40 sm:w-48 group transition-all hover:bg-primary/5 cursor-default"
              >
                <span className="text-3xl">{ind.icon}</span>
                <span className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider text-center leading-snug group-hover:text-primary transition-colors">
                  {ind.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">Our Edge</p>
            <h2 className="text-3xl sm:text-4xl font-display text-white">Why Choose Top Cranes</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyPoints.map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-background border border-border p-6 hover:border-primary/40 transition-colors group"
              >
                <div className="w-12 h-12 bg-secondary border border-border flex items-center justify-center mb-5 group-hover:bg-primary group-hover:border-primary transition-all">
                  <w.icon className="w-6 h-6 text-primary group-hover:text-black transition-colors" />
                </div>
                <h3 className="font-display text-white text-lg mb-2 uppercase">{w.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,#000_0px,#000_1px,transparent_1px,transparent_10px)]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-5xl font-display text-black mb-4">
            NEED A CUSTOM LIFTING PLAN?
          </h2>
          <p className="text-black/70 text-lg mb-10 max-w-2xl mx-auto font-medium">
            Our engineering team can design a bespoke solution tailored exactly to your project's unique constraints and schedule.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+97145678901"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              <Phone className="w-5 h-5" />
              Speak to an Engineer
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
