"use client";

import { Clock, LifeBuoy, Users, Briefcase, Upload, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { submitContactForm } from "@/app/actions/contact";

export default function EnquirePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formData = new FormData(e.currentTarget);
      const result = await submitContactForm(formData);
      
      if (result.success) {
        alert("Thank you for your enquiry! Our team will get back to you shortly.");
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
    <div className="min-h-[100vh] pt-32 lg:pt-[108px] flex flex-col lg:flex-row">
      
      {/* Left Column - Information */}
      <div className="lg:w-[45%] bg-[#16325B] text-white p-8 md:p-12 lg:p-24 flex flex-col justify-center relative overflow-hidden">
        <div className="relative z-10 max-w-xl mx-auto lg:mx-0">
          <div className="text-[#C59B27] text-[13px] font-semibold tracking-[0.25em] mb-12 uppercase">
            ENQUIRE
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-[72px] font-serif font-bold leading-[1.1] mb-8">
            Tell us what <span className="text-[#C59B27] font-medium italic">you're<br />building.</span>
          </h1>
          
          <p className="text-xl text-white/90 leading-[1.8] mb-20 max-w-md font-light">
            Share a few details and our team will respond with tailored guidance, pricing and dealer support.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
            
            <div className="flex gap-5">
              <div className="w-14 h-14 shrink-0 rounded-full border border-white/20 flex items-center justify-center text-[#C59B27]">
                <Clock className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <h3 className="font-medium text-lg text-white mb-2 uppercase tracking-wider">24 Hour Response</h3>
                <p className="text-white/60 text-[15px] leading-relaxed pr-4">A specialist replies within one business day.</p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-14 h-14 shrink-0 rounded-full border border-white/20 flex items-center justify-center text-[#C59B27]">
                <LifeBuoy className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <h3 className="font-medium text-lg text-white mb-2 uppercase tracking-wider">Technical Guidance</h3>
                <p className="text-white/60 text-[15px] leading-relaxed pr-4">Grade, thickness and application advice.</p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-14 h-14 shrink-0 rounded-full border border-white/20 flex items-center justify-center text-[#C59B27]">
                <Users className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <h3 className="font-medium text-lg text-white mb-2 uppercase tracking-wider">Logistics Support</h3>
                <p className="text-white/60 text-[15px] leading-relaxed pr-4">Access to our robust distribution network.</p>
              </div>
            </div>

            <div className="flex gap-5">
              <div className="w-14 h-14 shrink-0 rounded-full border border-white/20 flex items-center justify-center text-[#C59B27]">
                <Briefcase className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="pt-1">
                <h3 className="font-medium text-lg text-white mb-2 uppercase tracking-wider">Project Consultation</h3>
                <p className="text-white/60 text-[15px] leading-relaxed pr-4">End-to-end material planning for projects.</p>
              </div>
            </div>
            
          </div>
        </div>
      </div>

      {/* Right Column - Form */}
      <div className="lg:w-[55%] bg-white p-8 md:p-12 lg:p-24 flex flex-col justify-center">
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-6 md:space-y-8">
          
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative">
              <label htmlFor="name" className="absolute left-6 top-3 text-[10px] uppercase font-bold tracking-wider text-brand-primary/60">Full Name *</label>
              <input type="text" id="name" name="name" required className="w-full pl-6 pr-6 pt-7 pb-3 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] transition-all text-sm font-medium text-brand-primary" />
            </div>
            <div className="relative">
              <label htmlFor="email" className="absolute left-6 top-3 text-[10px] uppercase font-bold tracking-wider text-brand-primary/60">Email Address *</label>
              <input type="email" id="email" name="email" required suppressHydrationWarning className="w-full pl-6 pr-6 pt-7 pb-3 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] transition-all text-sm font-medium text-brand-primary" />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative">
              <label htmlFor="phone" className="absolute left-6 top-3 text-[10px] uppercase font-bold tracking-wider text-brand-primary/60">Phone Number *</label>
              <input type="tel" id="phone" name="phone" required className="w-full pl-6 pr-6 pt-7 pb-3 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] transition-all text-sm font-medium text-brand-primary" />
            </div>
            <div className="relative">
              <label htmlFor="location" className="absolute left-6 top-3 text-[10px] uppercase font-bold tracking-wider text-brand-primary/60">City</label>
              <input type="text" id="location" name="location" className="w-full pl-6 pr-6 pt-7 pb-3 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] transition-all text-sm font-medium text-brand-primary" />
            </div>
          </div>

          {/* Row 3 - Product */}
          <div className="relative">
            <label htmlFor="product" className="absolute left-6 top-3 text-[10px] uppercase font-bold tracking-wider text-brand-primary/60">Which product are you interested in?</label>
            <select id="product" name="product" className="w-full pl-6 pr-10 pt-7 pb-3 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] transition-all text-sm font-medium text-brand-primary appearance-none bg-no-repeat cursor-pointer" style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}>
              <option value="">Choose</option>
              <option value="Classic MR Grade Plywood">Classic MR Grade Plywood</option>
              <option value="Classic BWP Grade Plywood">Classic BWP Grade Plywood</option>
              <option value="Gold Class BWP Grade Calibrated Plywood">Gold Class BWP Grade Calibrated Plywood</option>

              <option value="Zero Gap MR Grade Blockboard">Zero Gap MR Grade Blockboard</option>
              <option value="Zero Gap BWP Grade Blockboard">Zero Gap BWP Grade Blockboard</option>
            </select>
          </div>

          {/* Row 4 - Role (Radio Group) */}
          <div>
            <label className="block text-[11px] uppercase font-bold tracking-wider text-brand-primary/80 mb-3 ml-2">I am a...</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                "Homeowner",
                "Architect / Interior Designer",
                "Contractor / Builder",
                "Dealer / Distributor"
              ].map((role) => (
                <label key={role} className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="role" value={role} className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-[#C59B27] transition-colors" />
                    <div className="absolute w-2.5 h-2.5 bg-[#C59B27] rounded-full scale-0 peer-checked:scale-100 transition-transform duration-200"></div>
                  </div>
                  <span className="text-sm font-medium text-brand-primary">{role}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Row 5 - Requirement */}
          <div className="relative mt-8">
            <label htmlFor="message" className="absolute left-6 top-3 text-[10px] uppercase font-bold tracking-wider text-brand-primary/60">Tell us about your requirement</label>
            <textarea id="message" name="message" rows={4} className="w-full pl-6 pr-6 pt-7 pb-3 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] transition-all resize-none text-sm font-medium text-brand-primary"></textarea>
          </div>

          {/* Submit */}
          <div className="pt-4">
            <button type="submit" disabled={isSubmitting} className="bg-[#C59B27] text-white px-10 py-4 rounded-full font-medium hover:bg-[#b08822] transition-colors inline-flex items-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed">
              {isSubmitting ? "Submitting..." : "Submit Enquiry"} <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </div>

    </div>
  );
}
