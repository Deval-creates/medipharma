import React from 'react';

const Features = () => {
  return (
    <div className="relative z-20 -mt-16 max-w-6xl ml-auto mr-8 px-4">
      
      <div className="relative bg-white rounded-tl-[60px] rounded-tr-2xl rounded-b-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 border border-gray-100">
        
        {/* Golden Circular Button - Attached to Card */}
        <div className="absolute -left-10 top-1/2 -translate-y-1/2">
          <button className="w-20 h-20 bg-[#50df25] rounded-full flex items-center justify-center text-white shadow-xl hover:bg-[#1b8e11] transition-all border-4 border-white">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path></svg>
          </button>
        </div>

        {/* Card 1: Medical Instruments */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:w-1/2 md:pr-10">
          {/* Icon */}
          <div className="text-[#57f942] shrink-0">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 7v4m-2-2h4"></path>
            </svg>
          </div>
          {/* Text */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Medical Instruments</h3>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">
              Looking for Quality Medical Instruments in Lucknow?
            </p>
            <a href="https://api.whatsapp.com/send?phone=1111222233" className="inline-flex items-center gap-2 font-bold text-gray-900 hover:text-[#37d459] transition-colors group">
              Get Support 
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
          </div>
        </div>

        {/* Divider*/}
        <div className="hidden md:block w-px h-32 bg-gray-200"></div>

        {/* Card 2: Hospital Supplies */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:w-1/2 md:pl-10">
          {/* Icon */}
          <div className="text-[#51f069] shrink-0">
            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m-2-2h4"></path>
            </svg>
          </div>
          {/* Text */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Hospital Supplies</h3>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">
              Explore the World of Reliable Hospital Supplies with Us!
            </p>
            <a href="https://api.whatsapp.com/send?phone=1111222233" className="inline-flex items-center gap-2 font-bold text-gray-900 hover:text-[#65dc20] transition-colors group">
              Find a Partner 
              <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Features;