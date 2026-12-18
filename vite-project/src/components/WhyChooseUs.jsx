import React, { useState } from 'react';
import {Link} from "react-router-dom";

const tabData = [
  {
    id: "trusted-legacy",
    label: "Trusted Legacy",
    title: "Serving Healthcare For Over 80 Years.",
    description: "With decades of experience, we provide reliable, quality medical products, ensuring trust and excellence in healthcare solutions.",
    image: "/OT_table_lights_and_accessories/OT_table_lights_and_accessories.jpg" // OT Room / Surgical
  },
  {
    id: "product-range",
    label: "Comprehensive Product Range",
    title: "Extensive Range of Medical Supplies.",
    description: "From basic surgical instruments to advanced hospital furniture, we offer a complete range of products under one roof to meet all your needs.",
    image: "/medical_instruments/medical_instruments.jpg" // Hospital room
  },
  {
    id: "quality-assurance",
    label: "Quality Assurance",
    title: "Uncompromised Quality Standards.",
    description: "We source and deliver products that meet rigorous industry standards, ensuring safety, durability, and efficacy for all medical environments.",
    image: "/hero_image.jpg" // Medical equipment
  }
];

const WhyChooseUs = () => {
  const [activeTab, setActiveTab] = useState(tabData[0].id);

  const activeContent = tabData.find((tab) => tab.id === activeTab);

  return (
    <section className="w-full py-20 bg-white relative overflow-hidden">
      
      {/* Background Design (Left side wavy pattern ki nakal) */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-100 h-150 opacity-20 pointer-events-none -z-10">
        <svg viewBox="0 0 200 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-gray-300">
          <path d="M-50 200 C 0 100, 100 300, 150 200 C 200 100, 250 300, 300 200" stroke="currentColor" strokeWidth="1" />
          <path d="M-50 220 C 0 120, 100 320, 150 220 C 200 120, 250 320, 300 220" stroke="currentColor" strokeWidth="1" />
          <path d="M-50 180 C 0 80, 100 280, 150 180 C 200 80, 250 280, 300 180" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- HEADER SECTION --- */}
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-block bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-full px-6 py-2 mb-6 border border-gray-50">
            <span className="text-gray-500 font-semibold text-sm tracking-wider">
              ~ Why choose Us? ~
            </span>
          </div>

          
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-tight mb-4">
            Committed To <span className="text-[#48da20]">Quality & Trusted</span> For <br className="hidden md:block" /> Generations
          </h2>
          
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto">
            Seventy years of trust, delivering innovation and quality in surgical and medical equipments across Lucknow.
          </p>
        </div>

        {/* --- TABS SECTION --- */}
        <div className="mb-12 border-b border-gray-200">
          <ul className="flex flex-wrap justify-center gap-x-12 gap-y-4 pb-2">
            {tabData.map((tab) => (
              <li 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id)}
                className="relative group cursor-pointer pb-3"
              >
                <span className={`text-sm md:text-base font-semibold transition-colors duration-300 ${
                  activeTab === tab.id ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-900'
                }`}>
                  {tab.label}
                </span>
                
                {/* Hover Line Animation */}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.75 bg-[#48da20] transition-all duration-300 ease-out ${
                  activeTab === tab.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </li>
            ))}
          </ul>
        </div>

        {/* --- CONTENT SECTION --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8">
          
          {/* Left Side: Image with Offset Box */}
          <div className="relative w-full max-w-lg mx-auto lg:mx-0">
            {/* Peeche ka halka blue box (Offset effect) */}
            <div className="absolute top-4 left-4 w-full h-full bg-[#e8f4f8] rounded-4x1 -z-10"></div>
            
            {/* Main Image */}
            <img 
              key={activeContent.id}
              src={activeContent.image} 
              alt={activeContent.label} 
              className="w-full h-87.5 object-cover rounded-4x1 shadow-lg transition-opacity duration-300 relative z-10"
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="w-full" key={activeContent.id}>
            {/* Small Label */}
            <span className="text-[#48da20] font-bold text-sm uppercase tracking-wider mb-3 block">
              {activeContent.label}
            </span>

            {/* Sub Heading */}
            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
              {activeContent.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              {activeContent.description}
            </p>

            <Link 
  to="/contact"
  className="inline-flex w-fit bg-[#48da20] hover:bg-[#3aa917] text-white font-bold text-sm py-3.5 px-8 rounded-full items-center gap-3 transition-colors shadow-lg shadow-[#48da20]/30 mt-4"
>
  Contact Us!
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
  </svg>
</Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;