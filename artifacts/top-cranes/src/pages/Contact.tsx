import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Shield, Zap, Users } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  phone: z.string().min(1, "Phone is required").max(50),
  email: z.string().email("Invalid email address").max(255),
  serviceRequired: z.string().optional(),
  message: z.string().min(1, "Message is required").max(5000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    lines: [
      { text: "+971 4 567 8901", href: "tel:+97145678901" },
      { text: "+971 50 123 4567 (WhatsApp)", href: "tel:+971501234567" },
    ],
  },
  {
    icon: Mail,
    label: "Email",
    lines: [
      { text: "info@topcranes.ae", href: "mailto:info@topcranes.ae" },
      { text: "sales@topcranes.ae", href: "mailto:sales@topcranes.ae" },
    ],
  },
  {
    icon: MapPin,
    label: "Head Office",
    lines: [
      { text: "Al Quoz Industrial Area 2", href: null },
      { text: "P.O. Box 12345, Dubai, UAE", href: null },
    ],
  },
  {
    icon: Clock,
    label: "Operating Hours",
    lines: [
      { text: "Mon – Sat: 8:00 AM – 6:00 PM", href: null },
      { text: "Emergency: 24/7", href: null },
    ],
  },
];

const trustPoints = [
  { icon: Zap, label: "2-hour response" },
  { icon: Shield, label: "Free site assessment" },
  { icon: Users, label: "Dedicated account manager" },
];

const services = [
  "Crane Rental",
  "Heavy Transport",
  "Lifting Solutions",
  "Project Support",
  "Other / General Inquiry",
];

export default function Contact() {
  const { toast } = useToast();
  const { mutate, isPending } = useSubmitContact();
  const [_location] = useLocation();

  const searchParams = new URLSearchParams(window.location.search);
  const defaultService = searchParams.get("service") || "";
  const defaultMsg = searchParams.get("msg") || "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { serviceRequired: defaultService, message: defaultMsg },
  });

  const onSubmit = (data: ContactFormValues) => {
    const finalMessage = data.serviceRequired
      ? `[Service: ${data.serviceRequired}]\n\n${data.message}`
      : data.message;
    mutate(
      { data: { name: data.name, phone: data.phone, email: data.email, message: finalMessage } },
      {
        onSuccess: () => {
          toast({
            title: "Message Sent Successfully",
            description: "Our team will get back to you within 2 hours.",
            className: "bg-primary text-primary-foreground border-none",
          });
          reset();
        },
        onError: (error) => {
          toast({
            title: "Failed to send message",
            description: error.message || "Please try again or call us directly.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <Layout>
      {/* FULL-WIDTH HERO SPLIT — no PageHero component, custom layout */}
      <section className="relative min-h-[340px] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/70 z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent z-20" />
          <img
            src={`${import.meta.env.BASE_URL}images/about-bg.png`}
            alt="Contact"
            className="w-full h-full object-cover scale-105"
          />
        </div>
        <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-3"
          >
            Get in Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-display text-white mb-4"
          >
            CONTACT US
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/70 text-lg max-w-xl"
          >
            Our team responds within 2 hours during business hours. For emergencies, we're available 24/7.
          </motion.p>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="bg-secondary border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-10 gap-y-2">
            {trustPoints.map((t, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className="w-6 h-6 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <t.icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-white text-sm font-semibold">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT — Left info panel + Right form */}
      <section className="bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

            {/* LEFT — Contact info panel (2/5 width) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              <div>
                <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">Reach Us Directly</p>
                <h2 className="text-2xl sm:text-3xl font-display text-white mb-4">We'd Love to Hear From You</h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Whether you have a lift in mind or just need expert advice, our team of crane and transport specialists is ready to help.
                </p>
              </div>

              {/* Contact detail cards */}
              <div className="space-y-3">
                {contactDetails.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex items-start gap-4 bg-card border border-border p-4 hover:border-primary/40 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-secondary border border-border flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:border-primary transition-all">
                      <item.icon className="w-4 h-4 text-primary group-hover:text-black transition-colors" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">{item.label}</div>
                      {item.lines.map((line, j) => (
                        line.href ? (
                          <a key={j} href={line.href} className="block text-white text-sm hover:text-primary transition-colors font-medium">
                            {line.text}
                          </a>
                        ) : (
                          <p key={j} className="text-white text-sm font-medium">{line.text}</p>
                        )
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/971501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-[#25D366] px-5 py-4 font-bold uppercase tracking-wider text-sm transition-colors group"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
                <span className="ml-auto text-[#25D366]/50 group-hover:text-[#25D366] transition-colors">→</span>
              </a>

              {/* Map */}
              <div className="h-52 w-full border border-border overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115560.10091834921!2d55.15049449195325!3d25.155799797274092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(100%) contrast(150%)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>
            </motion.div>

            {/* RIGHT — Form panel (3/5 width) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-3"
            >
              <div className="bg-card border border-border p-8 sm:p-10">
                <div className="mb-8">
                  <p className="text-primary text-xs font-bold tracking-[0.25em] uppercase mb-2">Send a Message</p>
                  <h2 className="text-2xl sm:text-3xl font-display text-white">Request a Quote</h2>
                  <div className="w-16 h-0.5 bg-primary mt-4" />
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground mb-2 uppercase tracking-widest">
                      Full Name <span className="text-primary">*</span>
                    </label>
                    <input
                      {...register("name")}
                      className="w-full bg-background border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/50 text-sm"
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name.message}</p>}
                  </div>

                  {/* Phone + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-muted-foreground mb-2 uppercase tracking-widest">
                        Phone <span className="text-primary">*</span>
                      </label>
                      <input
                        {...register("phone")}
                        className="w-full bg-background border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/50 text-sm"
                        placeholder="+971 50 XXX XXXX"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1.5">{errors.phone.message}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-muted-foreground mb-2 uppercase tracking-widest">
                        Email <span className="text-primary">*</span>
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        className="w-full bg-background border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/50 text-sm"
                        placeholder="you@company.com"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>}
                    </div>
                  </div>

                  {/* Service */}
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground mb-2 uppercase tracking-widest">Service Required</label>
                    <div className="relative">
                      <select
                        {...register("serviceRequired")}
                        className="w-full bg-background border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all appearance-none text-sm"
                      >
                        <option value="">Select a service...</option>
                        {services.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground">▾</div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-muted-foreground mb-2 uppercase tracking-widest">
                      Project Details <span className="text-primary">*</span>
                    </label>
                    <textarea
                      {...register("message")}
                      rows={5}
                      className="w-full bg-background border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all resize-none placeholder:text-muted-foreground/50 text-sm"
                      placeholder="Tell us about your project — load weight, lift height, site location, timeline..."
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1.5">{errors.message.message}</p>}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full bg-primary text-primary-foreground font-bold uppercase tracking-widest py-4 hover:bg-primary/90 active:scale-[0.99] transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    {isPending ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-muted-foreground text-xs">
                    We typically respond within <span className="text-white font-semibold">2 business hours</span> · Your details are kept strictly confidential
                  </p>
                </form>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* BOTTOM GOLD CTA */}
      <section className="py-16 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[repeating-linear-gradient(45deg,#000_0px,#000_1px,transparent_1px,transparent_10px)]" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-display text-black mb-3">PREFER TO TALK TO SOMEONE NOW?</h2>
          <p className="text-black/70 mb-6 text-lg font-medium">Our engineers are available around the clock for urgent enquiries.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+97145678901"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              <Phone className="w-5 h-5" /> +971 4 567 8901
            </a>
            <a
              href="https://wa.me/971501234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex justify-center items-center gap-2 px-8 py-4 border-2 border-black text-black font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
