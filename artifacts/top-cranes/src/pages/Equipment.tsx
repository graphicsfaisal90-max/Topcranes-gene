import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Weight, Gauge } from "lucide-react";

const equipmentList = [
  { id: 1, name: "Mobile Crane", capacity: "50 Ton", desc: "Versatile and fast-deploying for general lifting tasks.", type: "Mobile", img: "crane-crawler.png" },
  { id: 2, name: "Tower Crane", capacity: "12 Ton", desc: "High-reach capability for high-rise construction.", type: "Tower", img: "crane-tower.png" },
  { id: 3, name: "Crawler Crane", capacity: "200 Ton", desc: "Heavy lifting with mobility on challenging terrain.", type: "Crawler", img: "crane-crawler.png" },
  { id: 4, name: "All-Terrain Crane", capacity: "100 Ton", desc: "Combines road mobility with off-road capability.", type: "Mobile", img: "project-1.png" },
  { id: 5, name: "Rough Terrain Crane", capacity: "75 Ton", desc: "Compact design for tight spaces and unpaved sites.", type: "Mobile", img: "crane-tower.png" },
  { id: 6, name: "Hydraulic Gantry", capacity: "500 Ton", desc: "Specialized for extreme heavy lifting in confined spaces.", type: "Specialized", img: "crane-crawler.png" },
  { id: 7, name: "Telescopic Handler", capacity: "25 Ton", desc: "Material handling and placement on job sites.", type: "Support", img: "project-1.png" },
  { id: 8, name: "Lattice Boom Crane", capacity: "350 Ton", desc: "Maximum lifting capacity for industrial installations.", type: "Crawler", img: "crane-tower.png" },
];

export default function Equipment() {
  return (
    <Layout>
      <PageHero 
        title="Our Equipment Fleet" 
        subtitle="State-of-the-art machinery for every lifting challenge"
      />
      
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title="Ready for Deployment" subtitle="Explore The Fleet" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipmentList.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-card border border-border group hover:border-primary/50 transition-all flex flex-col h-full"
              >
                {/* Equipment Image */}
                <div className="aspect-[4/3] bg-secondary relative overflow-hidden">
                  <img
                    src={`${import.meta.env.BASE_URL}images/${item.img}`}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                  <div className="absolute bottom-3 left-3 z-20">
                    <span className="text-xs font-bold tracking-widest uppercase text-white/60">{item.type}</span>
                  </div>
                  {/* Capacity badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-primary text-primary-foreground text-xs font-number px-2 py-1 uppercase tracking-wider text-base">
                      {item.capacity}
                    </span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 flex-grow">
                    {item.desc}
                  </p>
                  
                  <div className="pt-4 border-t border-border mt-auto">
                    <Link 
                      href={`/contact?service=Crane+Rental&msg=Inquiry+about+${item.name}+(${item.capacity})`}
                      className="flex items-center justify-between w-full text-sm font-bold text-white group-hover:text-primary transition-colors uppercase tracking-wider"
                    >
                      <span>Request Inquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 p-8 border border-primary/30 bg-primary/5 flex flex-col md:flex-row items-center justify-between">
            <div>
              <h4 className="text-2xl font-display text-white mb-2">Need detailed specifications?</h4>
              <p className="text-muted-foreground">Download our full load charts and technical manuals.</p>
            </div>
            <button className="mt-6 md:mt-0 px-6 py-3 bg-secondary text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors border border-border">
              Download Spec Book (PDF)
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
