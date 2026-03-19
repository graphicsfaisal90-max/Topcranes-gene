import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Target, Flag, ShieldAlert, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <PageHero title="About TOP CRANES" subtitle="Building UAE's future with strength and precision since 2009" />
      
      {/* Intro */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading title="Leading The Industry" subtitle="Our Story" />
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Founded in 2009, TOP CRANES GENERAL TRANSPORT LLC has grown to become one of the most trusted names in heavy lifting and specialized transport in Dubai and the wider UAE.
                </p>
                <p>
                  We understand that in construction and industry, time is money and safety is paramount. Our modern fleet of meticulously maintained equipment, combined with our team of highly skilled operators and engineers, ensures that your projects are completed efficiently and without incident.
                </p>
                <p>
                  From tight city center lifts requiring tower cranes to massive infrastructure projects demanding 1,200-ton crawlers, we have the capability, the capacity, and the commitment to deliver.
                </p>
              </div>
              <div className="mt-10 p-6 border-l-4 border-primary bg-secondary">
                <p className="text-white font-medium italic">
                  "Our reputation is built on the success of the projects we support. We don't just supply equipment; we supply peace of mind."
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square relative z-10 p-4 bg-card border border-border">
                 <img 
                  src={`${import.meta.env.BASE_URL}images/about-bg.png`}
                  alt="Top Cranes Operations"
                  className="w-full h-full object-cover filter grayscale-[20%]"
                />
              </div>
              <div className="absolute -inset-4 bg-primary/10 border border-primary/20 z-0 transform translate-x-8 translate-y-8" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "15+", label: "Years Experience" },
              { num: "200+", label: "Major Projects" },
              { num: "50+", label: "Equipment Units" },
              { num: "500+", label: "Satisfied Clients" },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl md:text-6xl font-display text-primary-foreground mb-2">{stat.num}</div>
                <div className="text-sm font-bold text-primary-foreground/80 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-background bg-grid-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-card p-10 border border-border hover:border-primary/50 transition-colors"
            >
              <Target className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-3xl font-display text-white mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide safe, reliable, and innovative heavy lifting and transport solutions that exceed client expectations, ensuring the successful execution of critical infrastructure and construction projects across the UAE.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card p-10 border border-border hover:border-primary/50 transition-colors"
            >
              <Flag className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-3xl font-display text-white mb-4">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be the undisputed leader in the Middle East's heavy equipment sector, recognized for our commitment to safety, operational excellence, technological advancement, and environmental responsibility.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Safety & Compliance */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Uncompromising Safety" subtitle="Standards & Compliance" centered />
          
          <div className="max-w-3xl mx-auto mt-12 space-y-6">
            <div className="bg-background border border-border p-6 flex items-start">
              <ShieldAlert className="w-8 h-8 text-primary mr-6 flex-shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-white mb-2">ISO 9001, 14001 & 45001 Certified</h4>
                <p className="text-muted-foreground text-sm">We maintain internationally recognized management systems for quality, environment, and occupational health and safety.</p>
              </div>
            </div>
            
            <div className="bg-background border border-border p-6 flex items-start">
              <CheckCircle className="w-8 h-8 text-primary mr-6 flex-shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Dubai Municipality & RTA Approved</h4>
                <p className="text-muted-foreground text-sm">Fully licensed to operate across all Emirates with necessary road transport and lifting permits pre-arranged.</p>
              </div>
            </div>
            
            <div className="bg-background border border-border p-6 flex items-start">
              <CheckCircle className="w-8 h-8 text-primary mr-6 flex-shrink-0" />
              <div>
                <h4 className="text-xl font-bold text-white mb-2">Third-Party Inspections</h4>
                <p className="text-muted-foreground text-sm">All equipment undergoes rigorous daily checks and mandatory third-party structural inspections to guarantee reliability.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
