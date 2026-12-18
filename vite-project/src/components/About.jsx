import React from 'react';
import {Link} from "react-router-dom";
const About = () => {
  return (
    <section id="about" className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000&auto=format&fit=crop" 
                alt="Medical Equipment" 
                className="w-full h-auto rounded-4x1 shadow-lg object-cover"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            
            <div className="inline-block bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-full px-6 py-2 mb-6 border border-gray-50">
              <span className="text-[#35fc42] font-bold text-sm uppercase tracking-wider">
                About Us
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-extrabold text-gray-900 leading-tight mb-6">
              <span className="text-[#48da20]">‘Your Trusted Partner for ’</span> <br className="hidden lg:block"/>
              Advanced Medical Supplies
            </h2>

            <div className="text-gray-500 text-sm md:text-base leading-relaxed space-y-4 mb-8">
              <p>
                Allied Surgical Emporium was established in 1944 and is one of the most trusted and well-known suppliers of surgical and medical equipments in Lucknow. With a legacy of excellence spanning over eight decades, we specialize in providing high-quality surgical instruments, hospital furniture, medical disposables and advanced healthcare devices.
              </p>
              <p>
                Our mission is to ensure that hospitals, clinics and healthcare providers are equipped with the best tools and supplies to deliver exceptional patient care. We proudly serve a wide range of customers, including hospitals, clinics, physiotherapy centers and individuals with medical needs.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
              
              <Link 
                to="/contact"
                className="bg-[#48da20] hover:bg-[#3aa917] text-white font-bold text-sm py-3.5 px-8 rounded-full flex items-center gap-3 transition-colors shadow-lg shadow-[#48da20]/30"
              >
                Contact Us!
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </Link>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-[#31e928]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400 font-medium">Call for help</span>
                  <span className="text-lg font-bold text-gray-900 tracking-wide">+91-1111222233</span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;