import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { 
  ArrowRight, 
  Construction, 
  Truck, 
  HardHat, 
  Settings, 
  ShieldCheck, 
  Clock, 
  Award,
  CheckCircle2
} from "lucide-react";

export default function Home() {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/70 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30 z-20" />
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
            alt="Dubai skyline with construction cranes"
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center space-x-2 bg-secondary/80 border border-border backdrop-blur-sm px-4 py-2 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-white">Leading Heavy Lifting in UAE</span>
            </motion.div>
            
            <motion.h1 
              className="text-5xl sm:text-6xl md:text-8xl font-display text-white mb-6 leading-[0.9] text-shadow-lg"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              RELIABLE <span className="text-primary">CRANE RENTAL</span> & HEAVY TRANSPORT.
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed border-l-4 border-primary pl-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              TOP CRANES GENERAL TRANSPORT LLC — Trusted by Dubai's leading construction, infrastructure, and industrial projects for over 15 years.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <a 
                href="tel:+97145678901"
                className="inline-flex justify-center items-center px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(255,215,0,0.2)]"
              >
                Call Now
              </a>
              <Link 
                href="/contact"
                className="inline-flex justify-center items-center px-8 py-4 bg-transparent border-2 border-white text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
              >
                Get A Quote
              </Link>
              <a 
                href="https://wa.me/97145678901"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-[#25D366] text-white font-bold uppercase tracking-wider hover:bg-[#1ebe5d] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp Us
              </a>
            </motion.div>
          </div>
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
                <div className="text-4xl font-display text-white mb-1">50+</div>
                <div className="text-sm font-bold text-primary tracking-wider uppercase">Heavy Equipment Units</div>
              </div>
            </div>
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
                  <div className="absolute top-4 right-4 z-20 bg-primary text-primary-foreground px-3 py-1 font-bold text-sm">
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

      {/* CLIENT TRUST */}
      <section className="py-20 border-y border-border bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-10">
            Trusted by 200+ Projects across the UAE
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50">
            {/* Using text placeholders since we don't have logo images */}
            {['EMAAR', 'NAKHEEL', 'DAMAC', 'ARABTEC', 'DEWA', 'RTA'].map((client, i) => (
              <div key={i} className="text-2xl md:text-4xl font-display font-bold text-white tracking-widest">
                {client}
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
            className="inline-flex justify-center items-center px-10 py-5 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors text-lg"
          >
            Contact Us Now
          </Link>
        </div>
      </section>
    </Layout>
  );
}
