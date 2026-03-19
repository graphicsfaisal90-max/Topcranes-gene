import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Construction, Truck, Settings, HardHat, Check } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const services = [
    {
      id: "crane-rental",
      title: "Crane Rental",
      icon: Construction,
      desc: "Our diverse fleet of well-maintained cranes is ready to tackle projects of any magnitude. From tight urban spaces to massive infrastructure sites, we have the right lifting equipment.",
      features: [
        "Tower Cranes (Top-slewing & Flat-top)",
        "Mobile All-Terrain Cranes (up to 1,200T)",
        "Crawler Cranes for heavy foundation work",
        "Rough Terrain Cranes for unpaved sites",
        "Available for daily, weekly, or monthly hire"
      ]
    },
    {
      id: "heavy-transport",
      title: "Heavy Transport",
      icon: Truck,
      desc: "We specialize in the logistics of moving oversized, overweight, and complex cargo across the UAE. Our specialized transport fleet ensures safe and timely delivery.",
      features: [
        "Multi-axle hydraulic trailers (SPMTs)",
        "Low-bed and Flat-bed trailers",
        "Route surveying and clearance planning",
        "Police escort and RTA permit coordination",
        "Port handling and modular transport"
      ]
    },
    {
      id: "lifting-solutions",
      title: "Lifting Solutions",
      icon: Settings,
      desc: "Complex lifts require precise engineering. Our technical team provides comprehensive planning to ensure safety and efficiency before the crane even arrives on site.",
      features: [
        "3D Lift Planning & AutoCAD Simulation",
        "Ground bearing pressure calculations",
        "Custom rigging design and supply",
        "Method Statement & Risk Assessment (RAMS)",
        "Tandem and multi-crane lift coordination"
      ]
    },
    {
      id: "project-support",
      title: "Project Support",
      icon: HardHat,
      desc: "A successful operation relies on skilled people. We provide the certified personnel and continuous support needed to keep your project moving without delays.",
      features: [
        "Third-party certified Crane Operators",
        "Experienced Riggers and Banksmen",
        "Appointed Persons / Lifting Supervisors",
        "24/7 on-site mobile maintenance units",
        "Spare parts availability and backup equipment"
      ]
    }
  ];

  return (
    <Layout>
      <PageHero 
        title="Our Services" 
        subtitle="Comprehensive Lifting & Transport Solutions" 
      />
      
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${index % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
              >
                <div className="w-full lg:w-1/2">
                  <div className="aspect-[4/3] bg-card border border-border flex items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors" />
                    <service.icon className="w-32 h-32 text-primary opacity-20 group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
                  </div>
                </div>
                
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-secondary flex items-center justify-center mr-6 border border-border">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-4xl font-display text-white">{service.title}</h2>
                  </div>
                  
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <ul className="space-y-4 mb-10">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <div className="mt-1 mr-3 bg-primary/10 p-1 rounded-full">
                          <Check className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-white">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    href="/contact"
                    className="inline-flex items-center text-primary font-bold uppercase tracking-wider hover:text-white transition-colors group"
                  >
                    Request this service
                    <div className="ml-4 w-8 h-px bg-primary group-hover:w-12 transition-all" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary border-t border-border">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h3 className="text-3xl font-display text-white mb-6">Need a custom solution?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Our engineering team can design a bespoke lifting or transport plan tailored exactly to your project's unique constraints.
          </p>
          <a 
            href="tel:+97145678901"
            className="inline-flex justify-center items-center px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            Speak to an Engineer
          </a>
        </div>
      </section>
    </Layout>
  );
}
