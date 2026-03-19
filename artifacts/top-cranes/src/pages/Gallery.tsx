import { useState } from "react";
import { Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { clsx } from "clsx";

const categories = ["All", "Construction", "Infrastructure", "Industrial", "Marine"];

const projects = [
  { id: 1, title: "Dubai Tower Crane Erection", category: "Construction" },
  { id: 2, title: "Abu Dhabi Bridge Beam", category: "Infrastructure" },
  { id: 3, title: "Jebel Ali Port Lift", category: "Marine" },
  { id: 4, title: "Downtown Dubai High-Rise", category: "Construction" },
  { id: 5, title: "Expo 2020 Pavilion", category: "Construction" },
  { id: 6, title: "Metro Rail Section", category: "Infrastructure" },
  { id: 7, title: "Oil Refinery Module", category: "Industrial" },
  { id: 8, title: "DEWA Power Plant", category: "Industrial" },
  { id: 9, title: "Residential Complex", category: "Construction" },
  { id: 10, title: "Hospital Building", category: "Construction" },
  { id: 11, title: "Mall Extension Works", category: "Construction" },
  { id: 12, title: "Airport Runway Support", category: "Infrastructure" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<{ id: number, title: string, category: string } | null>(null);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  // Helper to generate consistent fallback image URL based on ID
  const getImageUrl = (id: number) => {
    // In a real app, these would be unique images. 
    // Here we use the generated images as fallbacks or stylized placeholders.
    const base = import.meta.env.BASE_URL;
    if (id % 3 === 0) return `${base}images/project-1.png`;
    if (id % 2 === 0) return `${base}images/crane-crawler.png`;
    return `${base}images/about-bg.png`;
  };

  return (
    <Layout>
      <PageHero title="Our Projects" subtitle="A showcase of our lifting capabilities" />
      
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={clsx(
                  "px-6 py-2 text-sm font-bold tracking-wider uppercase transition-all border",
                  activeCategory === cat 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "bg-transparent text-muted-foreground border-border hover:border-white hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="group relative aspect-square cursor-pointer overflow-hidden bg-card"
                  onClick={() => setSelectedImage(project)}
                >
                  <img 
                    src={getImageUrl(project.id)}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      {project.category}
                    </p>
                    <h3 className="text-xl font-display text-white">{project.title}</h3>
                  </div>

                  <div className="absolute top-4 right-4 w-10 h-10 bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-300">
                    <ZoomIn className="w-5 h-5 text-primary-foreground" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 sm:p-8"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative max-w-5xl w-full bg-card border border-border p-2"
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={getImageUrl(selectedImage.id)} 
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] object-contain bg-black"
              />
              <div className="p-6 bg-card">
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-primary text-sm font-bold uppercase tracking-widest mb-1">{selectedImage.category}</p>
                    <h3 className="text-3xl font-display text-white">{selectedImage.title}</h3>
                  </div>
                  <Link 
                    href="/contact"
                    className="hidden sm:inline-block px-6 py-2 border border-primary text-primary hover:bg-primary hover:text-black font-bold uppercase text-sm tracking-wider transition-colors"
                  >
                    Inquire Similar
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
