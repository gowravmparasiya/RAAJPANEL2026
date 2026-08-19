"use client";

import { Clock, LifeBuoy, Users, Briefcase, Upload, ArrowUpRight } from "lucide-react";

export default function EnquirePage() {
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
        <iframe 
          src="https://docs.google.com/forms/d/e/1FAIpQLSfaTKMxVd6kXddWo9rE9iIExLAOXf8z8c3oq9PskIQmdTUTXQ/viewform?embedded=true" 
          width="100%" 
          height="1200" 
          frameBorder="0" 
          marginHeight={0} 
          marginWidth={0}
          className="w-full max-w-2xl mx-auto rounded-2xl"
        >
          Loading…
        </iframe>
      </div>

    </div>
  );
}
