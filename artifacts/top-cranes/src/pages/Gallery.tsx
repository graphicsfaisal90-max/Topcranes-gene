import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, MapPin, Gauge, Clock, ArrowRight, Phone } from "lucide-react";

type ProjectCategory = "Construction" | "Infrastructure" | "Industrial" | "Marine";

interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  location: string;
  img: string;
  desc: string;
  crane: string;
  maxLift: string;
  duration: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Dubai Marina Tower Crane Erection",
    category: "Construction",
    location: "Dubai Marina, UAE",
    img: "project-highrise.png",
    desc: "Erection of 3 Potain MDT 219 tower cranes for a 65-storey luxury residential tower in Dubai Marina — with zero-disruption logistics in a live urban environment.",
    crane: "Potain MDT 219 ×3",
    maxLift: "36T combined",
    duration: "6 months",
    featured: true,
  },
  {
    id: 2,
    title: "Abu Dhabi Bridge Beam Installation",
    category: "Infrastructure",
    location: "Abu Dhabi – Al Ain Highway",
    img: "project-bridge.png",
    desc: "Precision placement of 28 pre-stressed concrete bridge beams for a new overpass, each positioned to within 5mm tolerance using laser-guided rigging.",
    crane: "Liebherr LTM 1200-5.1",
    maxLift: "180T per beam",
    duration: "3 months",
  },
  {
    id: 3,
    title: "Jebel Ali Port Module Lift",
    category: "Marine",
    location: "Jebel Ali Port, Dubai",
    img: "project-port.png",
    desc: "Critical offshore module installation at Jebel Ali Port using tandem crawler crane operation, coordinating with tidal windows and marine logistics.",
    crane: "Manitowoc 18000",
    maxLift: "600T",
    duration: "2 weeks",
    featured: true,
  },
  {
    id: 4,
    title: "Dubai Expo 2020 Pavilion Erection",
    category: "Construction",
    location: "Dubai Expo City",
    img: "project-expo.png",
    desc: "Full structural erection support for three national pavilions at Dubai Expo 2020, deploying a mixed fleet of mobile and tower cranes across accelerated timelines.",
    crane: "Multi-crane fleet",
    maxLift: "250T",
    duration: "8 months",
  },
  {
    id: 5,
    title: "DEWA Power Plant Turbine Installation",
    category: "Industrial",
    location: "Jebel Ali, Dubai",
    img: "project-powerplant.png",
    desc: "Installation of 4 gas turbine generators and exhaust stacks at a 2,400 MW DEWA power generation facility — all completed on schedule with full safety records intact.",
    crane: "Liebherr LR 1300",
    maxLift: "300T per turbine",
    duration: "5 months",
  },
  {
    id: 6,
    title: "Dubai Metro Route 2020 Extension",
    category: "Infrastructure",
    location: "Jabal Ali – Expo City",
    img: "project-metro.png",
    desc: "Erection of 42 pre-cast elevated rail sections for the Route 2020 metro extension, working in live traffic conditions with full RTA permit and police escort coordination.",
    crane: "Liebherr LTM 1300-6.2",
    maxLift: "200T per section",
    duration: "12 months",
  },
  {
    id: 7,
    title: "Ruwais Refinery Module Installation",
    category: "Industrial",
    location: "Ruwais, Abu Dhabi",
    img: "project-refinery.png",
    desc: "Installation of 12 heavy process modules at ADNOC's Ruwais refinery expansion, including pressure vessels and heat exchangers in a live hydrocarbon environment.",
    crane: "Manitowoc 18000",
    maxLift: "540T",
    duration: "4 months",
  },
  {
    id: 8,
    title: "Luxury Residential Tower Complex",
    category: "Construction",
    location: "Downtown Dubai",
    img: "project-residential.png",
    desc: "Comprehensive crane support for a mixed-use development — 4 residential towers and a podium retail level — from groundworks to rooftop MEP placement.",
    crane: "Liebherr LTM 1090-4.2",
    maxLift: "90T",
    duration: "14 months",
  },
  {
    id: 9,
    title: "Dubai International Airport Works",
    category: "Infrastructure",
    location: "DXB Terminal 3, Dubai",
    img: "project-airport.png",
    desc: "Night-operations crane support for runway lighting system installation and apron equipment placement at DXB — operating exclusively during 10 PM–5 AM windows.",
    crane: "Liebherr LTM 1050-3.1",
    maxLift: "50T",
    duration: "3 months",
  },
  {
    id: 10,
    title: "Hamdan Medical City Hospital",
    category: "Construction",
    location: "Dubai Health City",
    img: "project-hospital.png",
    desc: "Steel frame erection and rooftop MEP equipment placement for a 350-bed hospital facility, requiring precision lifts in an active medical campus environment.",
    crane: "Liebherr LTM 1130-5.1",
    maxLift: "130T",
    duration: "10 months",
  },
];

const categories: Array<"All" | ProjectCategory> = [
  "All", "Construction", "Infrastructure", "Industrial", "Marine",
];

const categoryColors: Record<ProjectCategory, string> = {
  Construction: "bg-primary text-primary-foreground",
  Infrastructure: "bg-blue-500/20 text-blue-400 border border-blue-500/30",
  Industrial: "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  Marine: "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30",
};

const fleetStats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "15+", label: "Years in UAE" },
  { value: "UAE-wide", label: "Coverage" },
  { value: "0", label: "Major Incidents" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const base = import.meta.env.BASE_URL;
  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <Layout>
      <PageHero
        title="Our Projects"
        subtitle="Two decades of precision lifts across the UAE's most iconic developments"
        bgImageUrl={`${base}images/project-highrise.png`}
      />

      {/* STATS STRIP */}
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

      {/* FEATURED PROJECTS */}
      <section className="py-16 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">Landmark Lifts</p>
            <h2 className="text-3xl sm:text-4xl font-display text-white">Featured Projects</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredProjects.map((proj, i) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedProject(proj)}
              >
                <div className="relative h-72 sm:h-96 overflow-hidden">
                  <img
                    src={`${base}images/${proj.img}`}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-background/50 to-transparent" />

                  {/* Category */}
                  <div className="absolute top-5 left-5">
                    <span className={`text-xs font-bold tracking-widest uppercase px-2.5 py-1 ${categoryColors[proj.category]}`}>
                      {proj.category}
                    </span>
                  </div>

                  {/* Zoom icon */}
                  <div className="absolute top-5 right-5 w-10 h-10 bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                    <ZoomIn className="w-5 h-5 text-black" />
                  </div>

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-2 text-white/60 text-xs mb-2">
                      <MapPin className="w-3 h-3" />
                      {proj.location}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display text-white mb-3 leading-tight">{proj.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-4 line-clamp-2">{proj.desc}</p>
                    <div className="flex gap-6">
                      <div>
                        <div className="text-white/40 text-xs uppercase tracking-wider">Max Lift</div>
                        <div className="font-number text-primary font-bold text-sm">{proj.maxLift}</div>
                      </div>
                      <div>
                        <div className="text-white/40 text-xs uppercase tracking-wider">Duration</div>
                        <div className="font-number text-white font-bold text-sm">{proj.duration}</div>
                      </div>
                      <div>
                        <div className="text-white/40 text-xs uppercase tracking-wider">Crane</div>
                        <div className="font-number text-white font-bold text-sm">{proj.crane}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER + FULL GRID */}
      <section className="bg-background">
        {/* Sticky filter */}
        <div className="sticky top-[72px] z-30 bg-background/95 backdrop-blur-md border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex overflow-x-auto scrollbar-hide -mb-px">
              {categories.map((cat) => {
                const count = cat === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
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
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((proj, index) => (
                  <motion.div
                    key={proj.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="group bg-card border border-border hover:border-primary/40 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col"
                    onClick={() => setSelectedProject(proj)}
                  >
                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={`${base}images/${proj.img}`}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 group-hover:brightness-110 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Category badge */}
                      <div className="absolute top-3 left-3">
                        <span className={`text-xs font-bold tracking-widest uppercase px-2 py-0.5 ${categoryColors[proj.category]}`}>
                          {proj.category}
                        </span>
                      </div>

                      {/* Zoom icon */}
                      <div className="absolute top-3 right-3 w-8 h-8 bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                        <ZoomIn className="w-4 h-4 text-black" />
                      </div>

                      {/* Location */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white/60 text-xs">
                        <MapPin className="w-3 h-3" />
                        {proj.location}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="text-lg font-display text-white mb-2 leading-snug group-hover:text-primary transition-colors">{proj.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-grow line-clamp-2">{proj.desc}</p>

                      {/* Mini specs */}
                      <div className="grid grid-cols-3 gap-px bg-border mb-4">
                        {[
                          { label: "Crane", value: proj.crane, icon: Gauge },
                          { label: "Max Lift", value: proj.maxLift, icon: Gauge },
                          { label: "Duration", value: proj.duration, icon: Clock },
                        ].map(({ label, value }) => (
                          <div key={label} className="bg-background p-2.5">
                            <div className="text-muted-foreground text-[10px] uppercase tracking-wider mb-0.5">{label}</div>
                            <div className="text-white font-bold font-number text-xs">{value}</div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider group-hover:gap-3 transition-all">
                        View Project <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,#000_0px,#000_1px,transparent_1px,transparent_10px)]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <p className="text-black/70 text-xs font-bold tracking-[0.25em] uppercase mb-4">Have a similar project?</p>
          <h2 className="text-3xl sm:text-5xl font-display text-black mb-4">LET'S DISCUSS YOUR LIFT</h2>
          <p className="text-black/70 text-lg mb-8 max-w-2xl mx-auto font-medium">
            From a single rooftop lift to a multi-crane mega-project, our team has the equipment, expertise, and track record to deliver.
          </p>
          <a href="tel:+97145678901" className="inline-flex items-center gap-2 font-number text-2xl font-bold text-black mb-8 hover:underline">
            <Phone className="w-6 h-6" />
            +971 4 567 8901
          </a>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-2">
            <a href="tel:+97145678901" className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors">
              <Phone className="w-5 h-5" /> Call Our Team
            </a>
            <Link href="/contact" className="inline-flex justify-center items-center px-8 py-4 border-2 border-black text-black font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors">
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 sm:p-8"
            onClick={() => setSelectedProject(null)}
          >
            <button
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
              onClick={() => setSelectedProject(null)}
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative max-w-4xl w-full bg-card border border-border overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative h-64 sm:h-80">
                <img
                  src={`${base}images/${selectedProject.img}`}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-bold tracking-widest uppercase px-2.5 py-1 ${categoryColors[selectedProject.category]}`}>
                    {selectedProject.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  {selectedProject.location}
                </div>
                <h3 className="text-2xl sm:text-3xl font-display text-white mb-4">{selectedProject.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{selectedProject.desc}</p>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-px bg-border mb-6">
                  {[
                    { label: "Crane Used", value: selectedProject.crane },
                    { label: "Max Lift Capacity", value: selectedProject.maxLift },
                    { label: "Project Duration", value: selectedProject.duration },
                  ].map(({ label, value }) => (
                    <div key={label} className="bg-background p-4">
                      <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">{label}</div>
                      <div className="text-white font-bold font-number">{value}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href={`/contact?service=Crane+Rental&msg=Inquiry+about+similar+project+to+${encodeURIComponent(selectedProject.title)}`}
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors"
                    onClick={() => setSelectedProject(null)}
                  >
                    Inquire Similar Project <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 border border-border text-muted-foreground px-6 py-3 font-bold uppercase tracking-wider text-sm hover:border-white hover:text-white transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
