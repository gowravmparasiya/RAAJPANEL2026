"use client";

import { Mail, MapPin, Phone, ArrowUpRight, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";
import { submitContactForm } from "@/app/actions/contact";
import Link from "next/link";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const result = await submitContactForm(formData);
      
      if (result.success) {
        alert("Thank you for reaching out! We have received your inquiry and will get back to you shortly.");
        e.currentTarget.reset();
      } else {
        alert(result.error || "Please fill in all the required details.");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-36 pb-20 bg-white min-h-[100vh]">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-[1px] bg-[#C59B27]"></div>
            <span className="text-[#C59B27] font-bold tracking-[0.2em] uppercase text-xs">CONTACT</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-primary mb-6 leading-[1.1]">
            Let's talk<br />about your project.
          </h1>
          <p className="text-lg md:text-xl text-brand-primary/80 max-w-2xl leading-relaxed">
            Whether you're specifying for a project or exploring a dealership, our team responds within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-6 bg-[#fafafa] p-10 md:p-12 rounded-[40px] border border-gray-100">
            <h2 className="text-3xl font-[family:var(--font-futura)] text-brand-primary mb-10">Send a message</h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input type="text" id="name" name="name" required className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] transition-colors text-sm uppercase tracking-wider placeholder:text-brand-primary/60" placeholder="FULL NAME *" />
                </div>
                <div>
                  <input type="email" id="email" name="email" required suppressHydrationWarning className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] transition-colors text-sm uppercase tracking-wider placeholder:text-brand-primary/60" placeholder="EMAIL *" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input type="tel" id="phone" name="phone" className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] transition-colors text-sm uppercase tracking-wider placeholder:text-brand-primary/60" placeholder="PHONE" />
                </div>
                <div>
                  <input type="text" id="subject" name="subject" className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] transition-colors text-sm uppercase tracking-wider placeholder:text-brand-primary/60" placeholder="SUBJECT" />
                </div>
              </div>

              <div>
                <textarea id="message" name="message" required rows={6} className="w-full px-6 py-4 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] transition-colors resize-none text-sm uppercase tracking-wider placeholder:text-brand-primary/60" placeholder="YOUR MESSAGE *"></textarea>
              </div>

              <button type="submit" disabled={isSubmitting} className="bg-[#C59B27] text-white px-8 py-4 rounded-full font-medium hover:bg-[#b08822] transition-colors inline-flex items-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed">
                {isSubmitting ? "Sending..." : "Send Message"} <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Details & Map */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* 2x2 Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <a href="tel:+919449257878" className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm block hover:border-brand-primary/20 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#C59B27] mb-6 group-hover:scale-110 group-hover:border-[#C59B27]/50 transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold tracking-widest text-brand-primary/60 mb-2">PHONE</div>
                <div className="text-brand-primary font-medium group-hover:text-[#C59B27] transition-colors">+91 94492 57878</div>
              </a>

              {/* Email */}
              <a href="mailto:office@raajpanel.com" className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm block hover:border-brand-primary/20 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#C59B27] mb-6 group-hover:scale-110 group-hover:border-[#C59B27]/50 transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold tracking-widest text-brand-primary/60 mb-2">EMAIL</div>
                <div className="text-brand-primary font-medium group-hover:text-[#C59B27] transition-colors">office@raajpanel.com</div>
              </a>

              {/* Address */}
              <a href="https://maps.google.com/?q=Raaj+Wood+Products+India" target="_blank" rel="noopener noreferrer" className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm block hover:border-brand-primary/20 hover:shadow-md transition-all group">
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#C59B27] mb-6 group-hover:scale-110 group-hover:border-[#C59B27]/50 transition-all">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold tracking-widest text-brand-primary/60 mb-2">ADDRESS</div>
                <div className="text-brand-primary font-medium leading-relaxed group-hover:text-[#C59B27] transition-colors">Raaj Wood Products<br/>(India)</div>
              </a>

              {/* Business Hours */}
              <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#C59B27] mb-6">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-xs font-bold tracking-widest text-brand-primary/60 mb-2">BUSINESS HOURS</div>
                <div className="text-brand-primary font-medium leading-relaxed">Mon – Sat : 9:30 AM –<br/>6:30 PM</div>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a href="https://wa.me/919449257878" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#128C7E] transition-colors rounded-full p-6 flex items-center gap-4 text-white shadow-sm hover:shadow-md">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                <div>
                  <div className="font-medium text-lg">WhatsApp Us</div>
                  <div className="text-white/90 text-sm mt-0.5">Quick response</div>
                </div>
              </a>
              
              <Link href="/contact" className="bg-[#0A2A5E] hover:bg-[#071d42] transition-colors rounded-[24px] p-6 flex items-center gap-4 text-white">
                <ArrowUpRight className="w-6 h-6 text-[#C59B27] stroke-[1.5]" />
                <div>
                  <div className="font-medium">Become a Dealer</div>

                </div>
              </Link>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden h-[300px] bg-gray-100 shadow-sm border border-gray-200 relative group flex flex-col">
              <a 
                href="https://www.google.com/maps/place/RAAJPANEL+-+RAAJ+WOOD+PRODUCTS+(INDIA)/@13.1090384,77.3786997,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae250f3a043fd7:0x30326f2c8e21a811!8m2!3d13.1090384!4d77.3786997!16s%2Fg%2F11pb1rlpdd?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-md z-10 shadow-sm flex items-center gap-2 text-sm font-medium text-brand-primary hover:bg-white transition-colors cursor-pointer border border-gray-200"
              >
                Open in Maps <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              
              <div className="flex-1 relative">
                <iframe 
                  src="https://maps.google.com/maps?q=RAAJPANEL+-+RAAJ+WOOD+PRODUCTS+(INDIA)&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: 'grayscale(100%) brightness(1.05)' }} 
                  allowFullScreen={false} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                ></iframe>
              </div>

              {/* Get Directions Bar */}
              <a 
                href="https://www.google.com/maps/place/RAAJPANEL+-+RAAJ+WOOD+PRODUCTS+(INDIA)/@13.1090384,77.3786997,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae250f3a043fd7:0x30326f2c8e21a811!8m2!3d13.1090384!4d77.3786997!16s%2Fg%2F11pb1rlpdd?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#16325B] text-white py-3 flex items-center justify-center gap-2 hover:bg-[#0A2A5E] transition-colors z-10 w-full"
              >
                <MapPin className="w-4 h-4 text-[#C59B27]" />
                <span className="font-medium text-sm">Get Directions</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
