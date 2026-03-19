import { Layout } from "@/components/layout/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useSubmitContact } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useEffect } from "react";
import { useLocation } from "wouter";

// Form Schema matching the OpenAPI spec requirements
const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  phone: z.string().min(1, "Phone is required").max(50),
  email: z.string().email("Invalid email address").max(255),
  serviceRequired: z.string().optional(),
  message: z.string().min(1, "Message is required").max(5000),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const { mutate, isPending } = useSubmitContact();
  
  // Extract query params for pre-filling (e.g., from Equipment page)
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const defaultService = searchParams.get('service') || "";
  const defaultMsg = searchParams.get('msg') || "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      serviceRequired: defaultService,
      message: defaultMsg,
    }
  });

  const onSubmit = (data: ContactFormValues) => {
    // Append service to message as the API only takes { name, phone, email, message }
    const finalMessage = data.serviceRequired 
      ? `[Service: ${data.serviceRequired}]\n\n${data.message}`
      : data.message;

    mutate(
      { 
        data: {
          name: data.name,
          phone: data.phone,
          email: data.email,
          message: finalMessage
        } 
      },
      {
        onSuccess: () => {
          toast({
            title: "Message Sent Successfully",
            description: "Our team will get back to you shortly.",
            className: "bg-primary text-primary-foreground border-none",
          });
          reset();
        },
        onError: (error) => {
          toast({
            title: "Failed to send message",
            description: error.message || "Please try again later or contact us directly.",
            variant: "destructive",
          });
        }
      }
    );
  };

  return (
    <Layout>
      <PageHero title="Contact Us" subtitle="Get in touch for quotes and inquiries" />
      
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Form Column */}
            <div>
              <SectionHeading title="Send an Inquiry" className="mb-8" />
              <p className="text-muted-foreground mb-8">
                Fill out the form below and our equipment specialists will provide you with a detailed quote.
              </p>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wider">Full Name</label>
                  <input 
                    {...register("name")}
                    className="w-full bg-secondary border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wider">Phone Number</label>
                    <input 
                      {...register("phone")}
                      className="w-full bg-secondary border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="+971 50 XXXXXXX"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wider">Email Address</label>
                    <input 
                      {...register("email")}
                      type="email"
                      className="w-full bg-secondary border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                      placeholder="you@company.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wider">Service Required</label>
                  <select 
                    {...register("serviceRequired")}
                    className="w-full bg-secondary border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors appearance-none"
                  >
                    <option value="">Select a service...</option>
                    <option value="Crane Rental">Crane Rental</option>
                    <option value="Heavy Transport">Heavy Transport</option>
                    <option value="Lifting Solutions">Lifting Solutions</option>
                    <option value="Project Support">Project Support</option>
                    <option value="Other">Other / General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-white mb-2 uppercase tracking-wider">Message</label>
                  <textarea 
                    {...register("message")}
                    rows={5}
                    className="w-full bg-secondary border border-border text-white px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                    placeholder="Tell us about your project requirements..."
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                </div>

                <button 
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-primary text-primary-foreground font-bold uppercase tracking-wider py-4 hover:bg-primary/90 transition-colors flex justify-center items-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending ? "Sending..." : (
                    <>
                      Send Message <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Info Column */}
            <div className="space-y-8">
              <div className="bg-card border border-border p-8">
                <h3 className="text-2xl font-display text-white mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Head Office</h4>
                      <p className="text-muted-foreground text-sm">Al Quoz Industrial Area 2<br />P.O. Box 12345<br />Dubai, United Arab Emirates</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Phone</h4>
                      <a href="tel:+97145678901" className="text-muted-foreground text-sm hover:text-primary transition-colors">+971 4 567 8901</a><br/>
                      <a href="tel:+971501234567" className="text-muted-foreground text-sm hover:text-primary transition-colors">+971 50 123 4567 (Mobile/WhatsApp)</a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Email</h4>
                      <a href="mailto:info@topcranes.ae" className="text-muted-foreground text-sm hover:text-primary transition-colors">info@topcranes.ae</a><br/>
                      <a href="mailto:sales@topcranes.ae" className="text-muted-foreground text-sm hover:text-primary transition-colors">sales@topcranes.ae</a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-secondary flex items-center justify-center mr-4 flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">Operating Hours</h4>
                      <p className="text-muted-foreground text-sm">Mon - Sat: 8:00 AM - 6:00 PM<br/>Emergency Support: 24/7</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Embed */}
              <div className="h-[300px] w-full border border-border bg-secondary p-1">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115560.10091834921!2d55.15049449195325!3d25.155799797274092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) grayscale(100%) contrast(150%)' }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                ></iframe>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </Layout>
  );
}
