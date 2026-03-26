import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Construction, 
  Truck, 
  HardHat, 
  Settings, 
  ShieldCheck, 
  Clock, 
  Award,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const heroSlides = [
  {
    id: 0,
    img: "hero-bg.png",
    badge: "Leading Heavy Lifting in UAE",
    headline: "Reliable Crane Rental",
    headlineAccent: "& Heavy Transport",
    sub: "TOP CRANES GENERAL TRANSPORT LLC — Trusted by Dubai's leading construction, infrastructure, and industrial projects for over 15 years.",
  },
  {
    id: 1,
    img: "crane-tower.png",
    badge: "Tower & Mobile Crane Specialists",
    headline: "Precision Lifting",
    headlineAccent: "For Any Scale",
    sub: "From 12-ton tower cranes to 1,200-ton crawler rigs — we deliver the right equipment with certified operators, 24/7 support.",
  },
  {
    id: 2,
    img: "crane-crawler.png",
    badge: "UAE Licensed & ISO 9001 Certified",
    headline: "Heavy Transport",
    headlineAccent: "Across the Emirates",
    sub: "Specialized low-loaders and oversized cargo transport connecting Dubai to every corner of the UAE — safely and on schedule.",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const goToNext = useCallback(() => {
    setDirection(1);
    setActiveSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setActiveSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  }, []);

  const goToSlide = (i: number) => {
    setDirection(i > activeSlide ? 1 : -1);
    setActiveSlide(i);
  };

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goToNext, 6000);
    return () => clearInterval(timer);
  }, [goToNext, isPaused]);

  return (
    <Layout>
      {/* HERO SECTION */}
      <section 
        className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center pt-20 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={activeSlide}
            custom={direction}
            initial={{ x: direction * 100 + 'vw', opacity: 0 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: direction * -100 + '10vw', opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1.0] }}
            className="absolute inset-0 z-0"
          >
            <div className="absolute inset-0 bg-background/70 mix-blend-multiply z-10" />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30 z-20" />
            <img 
              src={`${import.meta.env.BASE_URL}images/${heroSlides[activeSlide].img}`}
              alt="Dubai skyline with construction cranes"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation Arrows */}
        <button 
          onClick={goToPrev} 
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 items-center justify-center bg-white/10 hover:bg-primary/80 backdrop-blur-sm text-white hover:text-black transition-all border border-white/20 hidden md:flex"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={goToNext} 
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-40 w-12 h-12 items-center justify-center bg-white/10 hover:bg-primary/80 backdrop-blur-sm text-white hover:text-black transition-all border border-white/20 hidden md:flex"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Counter */}
        <div className="absolute top-24 right-8 z-40 hidden md:block">
          <span className="font-number text-white/40 text-lg">
            <span className="text-white">{String(activeSlide + 1).padStart(2, '0')}</span> <span className="text-white/20">/</span> {String(heroSlides.length).padStart(2, '0')}
          </span>
        </div>

        {/* Hero Content */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`content-${activeSlide}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="inline-flex items-center space-x-2 bg-secondary/80 border border-border backdrop-blur-sm px-4 py-2 mb-6">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-xs font-bold tracking-widest uppercase text-white">
                    {heroSlides[activeSlide].badge}
                  </span>
                </div>
                
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display text-white mb-4 sm:mb-6 leading-[1.0] sm:leading-[0.95] text-shadow-lg">
                  {heroSlides[activeSlide].headline.toUpperCase()} <br/>
                  <span className="text-primary">{heroSlides[activeSlide].headlineAccent.toUpperCase()}</span>.
                </h1>
                
                <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed border-l-4 border-primary pl-4">
                  {heroSlides[activeSlide].sub}
                </p>
              </motion.div>
            </AnimatePresence>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 relative z-40">
              <a 
                href="tel:+97145678901"
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(255,215,0,0.2)]"
              >
                Call Now
              </a>
              <Link 
                href="/contact"
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 bg-transparent border-2 border-white text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
              >
                Get A Quote
              </Link>
              <a 
                href="https://wa.me/97145678901"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-bold uppercase tracking-wider hover:bg-[#1ebe5d] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex space-x-3">
          {heroSlides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => goToSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === i ? 'w-10 bg-primary' : 'w-4 bg-white/40 hover:bg-white/60'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-24 bg-background relative bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <SectionHeading title="Our Core Services" subtitle="What We Do" className="mb-0" />
            <Link href="/services" className="hidden md:flex items-center text-primary font-bold uppercase tracking-wider hover:text-white transition-colors group">
              View All Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Crane Rental", icon: Construction, desc: "Mobile, tower, and crawler cranes up to 1,200 tons capacity for any project scale." },
              { title: "Heavy Transport", icon: Truck, desc: "Specialized fleet for oversized and overweight cargo transport across the UAE." },
              { title: "Lifting Solutions", icon: Settings, desc: "Comprehensive engineering studies, lift planning, and rigging coordination." },
              { title: "Project Support", icon: HardHat, desc: "Certified operators, on-site supervision, and 24/7 maintenance support." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-card border border-border p-8 hover:border-primary/50 transition-colors group"
              >
                <div className="w-14 h-14 bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-2xl font-display text-white mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.desc}</p>
                <div className="w-8 h-0.5 bg-border group-hover:w-full group-hover:bg-primary transition-all duration-300" />
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/services" className="inline-flex items-center text-primary font-bold uppercase tracking-wider">
              View All Services <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading title="Why Partner With Top Cranes?" subtitle="Our Advantage" />
              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                We don't just rent equipment; we provide end-to-end heavy lifting and transport solutions. Our commitment to safety, combined with our modern fleet and experienced team, makes us the preferred choice for Dubai's most demanding projects.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Safety First Excellence", desc: "ISO 9001 certified with strict adherence to OSHA standards.", icon: ShieldCheck },
                  { title: "15+ Years Experience", desc: "Deep industry knowledge of UAE construction landscape.", icon: Award },
                  { title: "24/7 Availability", desc: "Round-the-clock support and emergency response.", icon: Clock },
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-none bg-background flex items-center justify-center border border-border">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-white font-bold text-lg mb-1">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative h-[500px]">
              <div className="absolute inset-0 bg-primary translate-x-4 translate-y-4 z-0 hidden md:block" />
              <img 
                src={`${import.meta.env.BASE_URL}images/about-bg.png`}
                alt="Heavy transport operations"
                className="absolute inset-0 w-full h-full object-cover z-10 grayscale-[30%] hover:grayscale-0 transition-all duration-500"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-background/95 backdrop-blur z-20 p-6 border-l-4 border-primary">
                <div className="text-4xl font-number text-white mb-1">50+</div>
                <div className="text-sm font-bold text-primary tracking-wider uppercase">Heavy Equipment Units</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="py-24 bg-background relative bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="How We Work" subtitle="Our Process" centered />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16 relative">
            <div className="absolute top-8 left-0 right-0 h-px bg-border hidden lg:block" style={{ top: '2.5rem' }} />
            {[
              { step: "01", title: "Initial Consultation", desc: "Share your project scope, site details, and timeline with our engineering team." },
              { step: "02", title: "Lift Planning & Study", desc: "We prepare a detailed lifting plan, engineering study, and equipment selection." },
              { step: "03", title: "Equipment Mobilization", desc: "Our certified crew mobilizes the equipment to your site fully prepared and on time." },
              { step: "04", title: "Safe Execution", desc: "Lift operations are carried out with full supervision and post-job reporting." },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-background border-2 border-border group-hover:border-primary transition-colors flex items-center justify-center relative z-10">
                  <span className="font-number text-2xl text-primary">{p.step}</span>
                </div>
                <h3 className="font-display text-lg text-white mb-3 uppercase">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPMENT PREVIEW */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Our Modern Fleet" subtitle="Equipment Preview" centered />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              { name: "Liebherr LR 1300", capacity: "300 Ton", type: "Crawler Crane", img: "crane-crawler.png" },
              { name: "Terex AC 200-1", capacity: "200 Ton", type: "All-Terrain Crane", img: "project-1.png" },
              { name: "Potain EC 120", capacity: "12 Ton", type: "Tower Crane", img: "crane-tower.png" },
            ].map((eq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative overflow-hidden bg-card border border-border"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                  <img 
                    src={`${import.meta.env.BASE_URL}images/${eq.img}`}
                    alt={eq.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-primary text-primary-foreground px-3 py-1 font-number text-lg font-bold">
                    {eq.capacity}
                  </div>
                </div>
                <div className="p-6 relative z-20 bg-card">
                  <p className="text-primary text-xs font-bold tracking-widest uppercase mb-1">{eq.type}</p>
                  <h3 className="text-2xl font-display text-white mb-4">{eq.name}</h3>
                  <Link 
                    href="/equipment" 
                    className="inline-flex items-center text-sm text-muted-foreground hover:text-white transition-colors uppercase tracking-wider font-semibold"
                  >
                    View Details <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link 
              href="/equipment"
              className="inline-flex justify-center items-center px-8 py-4 bg-transparent border-2 border-primary text-primary font-bold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View Full Fleet
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-secondary relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="What Our Clients Say" subtitle="Client Testimonials" centered />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {[
              {
                quote: "Top Cranes delivered a complex 500-ton lift on schedule with zero incidents. Their engineering team's professionalism is unmatched in Dubai.",
                author: "Ahmed Al Rashid",
                role: "Project Director, Emaar Properties",
                rating: 5,
              },
              {
                quote: "We've worked with Top Cranes on over 30 infrastructure projects. Their fleet reliability and responsive support team have never let us down.",
                author: "Mark Thompson",
                role: "Operations Manager, Arabtec Construction",
                rating: 5,
              },
              {
                quote: "From lift planning to execution, every detail was handled expertly. Top Cranes set the benchmark for crane rental services in the UAE.",
                author: "Khalid bin Saeed",
                role: "Senior Engineer, DEWA",
                rating: 5,
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-background border border-border p-8 flex flex-col relative group hover:border-primary/40 transition-colors"
              >
                <div className="flex mb-4">
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <svg key={si} className="w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <div className="absolute top-6 right-8 text-6xl text-primary/10 font-display leading-none select-none">"</div>
                <p className="text-muted-foreground text-sm leading-relaxed flex-grow mb-6 italic">
                  "{t.quote}"
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-bold text-white text-sm">{t.author}</div>
                  <div className="text-primary text-xs tracking-wider uppercase mt-0.5">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-black/20">
            {[
              { num: "15+", label: "Years in UAE" },
              { num: "50+", label: "Heavy Equipment Units" },
              { num: "200+", label: "Projects Completed" },
              { num: "24/7", label: "Operational Support" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center px-4 sm:px-8"
              >
                <div className="font-number text-5xl sm:text-6xl text-black leading-none mb-2">{stat.num}</div>
                <div className="text-black/70 font-semibold uppercase tracking-widest text-xs sm:text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUSTED PARTNERS — infinite auto-scroll logo strip */}
      <section className="py-16 bg-[#050505] border-y border-white/5 overflow-hidden">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-sm sm:text-base font-bold tracking-[0.2em] text-white/40 uppercase mb-12"
        >
          Trusted by UAE's Leading Developers &amp; Authorities
        </motion.p>

        {/* Marquee track */}
        <div className="relative">
          {/* Fade-edge masks */}
          <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-40 z-10 bg-gradient-to-r from-[#050505] to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-40 z-10 bg-gradient-to-l from-[#050505] to-transparent" />

          {/* The scrolling row — duplicated for seamless loop */}
          <div className="animate-marquee flex items-center gap-0">
            {[
              { src: `${import.meta.env.BASE_URL}images/logo-emaar.png`,   alt: "Emaar Properties",                    w: 140 },
              { src: `${import.meta.env.BASE_URL}images/logo-arabtec.png`, alt: "Arabtec Construction",                w: 150 },
              { src: `${import.meta.env.BASE_URL}images/logo-damac.png`,   alt: "DAMAC Properties",                    w: 180 },
              { src: `${import.meta.env.BASE_URL}images/logo-nakheel.png`, alt: "Nakheel",                            w: 120 },
              { src: `${import.meta.env.BASE_URL}images/logo-aldar.png`,   alt: "Aldar Properties",                   w: 120 },
              { src: `${import.meta.env.BASE_URL}images/logo-rta.png`,     alt: "Roads & Transport Authority",        w: 160 },
              { src: `${import.meta.env.BASE_URL}images/logo-dewa.png`,    alt: "Dubai Electricity & Water Authority", w: 120 },
              /* duplicate for seamless loop */
              { src: `${import.meta.env.BASE_URL}images/logo-emaar.png`,   alt: "Emaar Properties",                    w: 140 },
              { src: `${import.meta.env.BASE_URL}images/logo-arabtec.png`, alt: "Arabtec Construction",                w: 150 },
              { src: `${import.meta.env.BASE_URL}images/logo-damac.png`,   alt: "DAMAC Properties",                    w: 180 },
              { src: `${import.meta.env.BASE_URL}images/logo-nakheel.png`, alt: "Nakheel",                            w: 120 },
              { src: `${import.meta.env.BASE_URL}images/logo-aldar.png`,   alt: "Aldar Properties",                   w: 120 },
              { src: `${import.meta.env.BASE_URL}images/logo-rta.png`,     alt: "Roads & Transport Authority",        w: 160 },
              { src: `${import.meta.env.BASE_URL}images/logo-dewa.png`,    alt: "Dubai Electricity & Water Authority", w: 120 },
            ].map((logo, i) => (
              <div
                key={i}
                className="flex-shrink-0 flex items-center justify-center px-12 sm:px-16 group"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  style={{ width: logo.w, height: 88, objectFit: "contain", mixBlendMode: "screen" }}
                  className="opacity-50 group-hover:opacity-100 transition-all duration-500 select-none"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://pixabay.com/get/ge4571484234cb7e535d163b7d9f6502073d0e16e44a91bce4923e0538993b2e023e0d1561df4ab93c7a37cc121d78c6b50a899dd158e8a8937047912b273fc37_1280.png')] opacity-10 mix-blend-multiply bg-cover bg-center" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display text-primary-foreground mb-6">
            READY TO LIFT YOUR NEXT PROJECT?
          </h2>
          <p className="text-lg text-primary-foreground/80 font-medium mb-10">
            Contact our engineering team today for a comprehensive lifting study and competitive quote.
          </p>
          <Link 
            href="/contact"
            className="inline-flex justify-center items-center px-10 py-5 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors text-lg w-full sm:w-auto"
          >
            Contact Us Now
          </Link>
        </div>
      </section>
    </Layout>
  );
}
