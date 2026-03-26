import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Equipment", path: "/equipment" },
  { name: "Cranes", path: "/cranes" },
  { name: "Projects", path: "/gallery" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
          isScrolled 
            ? "bg-background/95 backdrop-blur-md border-border/50 py-3 shadow-lg" 
            : "bg-gradient-to-b from-background/80 to-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex flex-col group">
              <span className="font-display text-3xl md:text-4xl font-bold tracking-wider text-white leading-none group-hover:text-primary transition-colors">
                TOP<span className="text-primary group-hover:text-white transition-colors">CRANES</span>
              </span>
              <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase hidden sm:block">
                General Transport LLC
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navLinks.map((link) => {
                const isActive = location === link.path;
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={cn(
                      "text-sm font-semibold tracking-wider uppercase transition-colors relative group py-2",
                      isActive ? "text-primary" : "text-white hover:text-primary"
                    )}
                  >
                    {link.name}
                    <span 
                      className={cn(
                        "absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300",
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      )} 
                    />
                  </Link>
                );
              })}
              
              <a 
                href="tel:+97145678901"
                className="flex items-center space-x-2 bg-primary text-primary-foreground px-5 py-2.5 font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(255,215,0,0.3)]"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden relative z-50 flex flex-col justify-center items-end gap-[6px] w-12 h-12 p-2.5 rounded-sm hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <motion.span
                animate={isMobileMenuOpen
                  ? { rotate: 45, y: 9, width: '100%' }
                  : { rotate: 0, y: 0, width: '100%' }
                }
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="block h-[2px] bg-white origin-center"
                style={{ width: '100%' }}
              />
              <motion.span
                animate={isMobileMenuOpen
                  ? { opacity: 0, scaleX: 0 }
                  : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.2 }}
                className="block h-[2px] bg-white"
                style={{ width: '70%' }}
              />
              <motion.span
                animate={isMobileMenuOpen
                  ? { rotate: -45, y: -9, width: '100%' }
                  : { rotate: 0, y: 0, width: '40%' }
                }
                transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                className="block h-[2px] bg-white origin-center"
                style={{ width: '40%' }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-background flex flex-col lg:hidden pt-24 pb-8 overflow-y-auto"
          >
            <nav className="flex flex-col mt-8 flex-grow justify-center space-y-6 w-full">
              {navLinks.map((link, index) => {
                const isActive = location === link.path;
                return (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.07, duration: 0.4 }}
                    className="relative group w-full"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-0 bg-primary/20 group-hover:w-full transition-all duration-500 ease-out z-0" />
                    <Link
                      href={link.path}
                      className="relative z-10 flex items-center w-full pl-8 py-2"
                    >
                      <span className="font-number text-muted-foreground/50 text-xl mr-6">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className={cn(
                        "text-4xl sm:text-5xl font-display tracking-wide uppercase transition-colors duration-300",
                        isActive ? "text-primary" : "text-white group-hover:text-primary"
                      )}>
                        {link.name}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <div className="px-8 mt-12 space-y-8 pb-4">
              <div className="flex gap-4">
                <a 
                  href="tel:+97145678901"
                  className="flex-1 bg-primary text-primary-foreground py-4 flex items-center justify-center font-bold uppercase tracking-wider text-sm transition-transform active:scale-95"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Call Now
                </a>
                <a 
                  href="https://wa.me/97145678901"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] text-white py-4 flex items-center justify-center font-bold uppercase tracking-wider text-sm transition-transform active:scale-95"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 mr-2">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </a>
              </div>
              <div className="text-center pt-6 border-t border-white/10">
                <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
                  General Transport LLC
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
