import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone } from "lucide-react";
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
            <nav className="hidden md:flex items-center space-x-8">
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
              className="md:hidden text-white p-2 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl pt-24 pb-8 px-4 flex flex-col md:hidden border-b border-border"
          >
            <nav className="flex flex-col space-y-6 text-center mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  className={cn(
                    "text-2xl font-display tracking-widest uppercase transition-colors",
                    location === link.path ? "text-primary" : "text-white hover:text-primary"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 flex justify-center">
                <a 
                  href="tel:+97145678901"
                  className="inline-flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-wider w-full max-w-xs"
                >
                  <Phone className="w-5 h-5" />
                  <span>+971 4 567 8901</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
