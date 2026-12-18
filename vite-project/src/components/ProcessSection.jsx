import React from 'react';

const processSteps = [
  {
    id: "01",
    title: "Improved Patient Care",
    desc: "High-quality medical equipment ensures accurate diagnostics, faster recovery and greater comfort, enhancing overall patient care and experience.",
    icon: (
      <svg className="w-5 h-5 text-[#0b1b36]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
      </svg>
    )
  },
  {
    id: "02",
    title: "Increased Efficiency",
    desc: "Advanced hospital furniture and medical instruments streamline medical procedures, allowing healthcare professionals to provide effective treatments.",
    icon: (
      <svg className="w-5 h-5 text-[#0b1b36]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
      </svg>
    )
  },
  {
    id: "03",
    title: "Enhanced Safety",
    desc: "Infection control and sterilization equipment help maintain a sterile environment, reducing the risk of hospital-acquired infections and improving safety.",
    icon: (
      <svg className="w-5 h-5 text-[#0b1b36]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
      </svg>
    )
  },
  {
    id: "04",
    title: "Cost-Effectiveness",
    desc: "Reliable disposable products and durable medical equipment reduce long-term healthcare costs by preventing complications and minimizing replacements.",
    icon: (
      <svg className="w-5 h-5 text-[#0b1b36]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
      </svg>
    )
  }
];

const ProcessSection = () => {
  return (
    <section className="relative w-full py-20 overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2000&auto=format&fit=crop')" }}
      ></div>
      <div className="absolute inset-0 bg-[#0b1b36]/90 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="text-white text-sm font-bold tracking-wider uppercase mb-2 block">Benefits</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Trust Us With Our <span className="text-[#48da20]">High-Quality</span> Medical Equipments
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Dotted line connecting the steps (Sirf desktop par dikhegi) */}
          <div className="hidden lg:block absolute top-8 left-[10%] right-[10%] border-t-2 border-dashed border-gray-600 z-0"></div>

          {processSteps.map((step, index) => (
            <div key={index} className="relative z-10 flex flex-col items-center text-center group">
              
              {/* Number and Icon Container */}
              <div className="relative flex items-center justify-center mb-6 w-full">
                {/* Big Number */}
                <span className="text-[90px] font-extrabold text-white leading-none tracking-tighter opacity-90 group-hover:text-[#48da20] transition-colors duration-300">
                  {step.id}
                </span>
                {/* Small Icon Badge overlapping the number */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-12 h-12 bg-[#48da20] rounded-full flex items-center justify-center shadow-lg border-4 border-[#0b1b36]">
                  {step.icon}
                </div>
              </div>

              {/* Text Content */}
              <h3 className="text-white font-bold text-xl mb-3 max-w-[200px] leading-snug">
                {step.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed px-2">
                {step.desc}
              </p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProcessSection;