import { Link } from "wouter";
import { Phone, Mail, MapPin, ArrowRight, Instagram, Facebook, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Company Info */}
          <div className="space-y-6 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex flex-col inline-block">
              <span className="font-display text-3xl font-bold tracking-wider text-white leading-none">
                TOP<span className="text-primary">CRANES</span>
              </span>
              <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                General Transport LLC
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Leading provider of crane rental, heavy transport, and specialized lifting solutions across Dubai and the wider UAE. Reliability and safety are our foundation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-secondary flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground transition-colors group">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground transition-colors group">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-secondary flex items-center justify-center text-white hover:bg-primary hover:text-primary-foreground transition-colors group">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl text-white mb-6 border-b border-border pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "Our Services", path: "/services" },
                { name: "Equipment Fleet", path: "/equipment" },
                { name: "Projects Gallery", path: "/gallery" },
                { name: "About Company", path: "/about" },
                { name: "Contact Us", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link 
                    href={link.path}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center group text-sm"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-xl text-white mb-6 border-b border-border pb-2 inline-block">Our Services</h4>
            <ul className="space-y-3">
              <li className="text-muted-foreground text-sm flex items-start">
                <div className="w-1.5 h-1.5 bg-primary mt-1.5 mr-2 rounded-full flex-shrink-0" />
                Mobile Crane Rental
              </li>
              <li className="text-muted-foreground text-sm flex items-start">
                <div className="w-1.5 h-1.5 bg-primary mt-1.5 mr-2 rounded-full flex-shrink-0" />
                Heavy Equipment Transport
              </li>
              <li className="text-muted-foreground text-sm flex items-start">
                <div className="w-1.5 h-1.5 bg-primary mt-1.5 mr-2 rounded-full flex-shrink-0" />
                Tower Crane Erection
              </li>
              <li className="text-muted-foreground text-sm flex items-start">
                <div className="w-1.5 h-1.5 bg-primary mt-1.5 mr-2 rounded-full flex-shrink-0" />
                Engineering Lifting Studies
              </li>
              <li className="text-muted-foreground text-sm flex items-start">
                <div className="w-1.5 h-1.5 bg-primary mt-1.5 mr-2 rounded-full flex-shrink-0" />
                Rigging & Project Support
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-xl text-white mb-6 border-b border-border pb-2 inline-block">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-muted-foreground text-sm group">
                <MapPin className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                <span className="group-hover:text-white transition-colors">
                  Al Quoz Industrial Area 2,<br />
                  P.O. Box 12345,<br />
                  Dubai, United Arab Emirates
                </span>
              </li>
              <li className="flex items-center text-muted-foreground text-sm group">
                <Phone className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                <a href="tel:+97145678901" className="group-hover:text-white transition-colors">
                  +971 4 567 8901
                </a>
              </li>
              <li className="flex items-center text-muted-foreground text-sm group">
                <Mail className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                <a href="mailto:info@topcranes.ae" className="group-hover:text-white transition-colors">
                  info@topcranes.ae
                </a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-xs text-muted-foreground mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} TOP CRANES GENERAL TRANSPORT LLC. All Rights Reserved.
          </p>
          <div className="flex space-x-6 text-xs text-muted-foreground justify-center md:justify-end">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
