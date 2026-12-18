import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const productsData = [
  { id: "hospital-furniture", label: "Hospital Furniture", subtitle: "Comfortable Care, Durable Solutions.", description: "We provide high-quality wheelchairs, stretchers, beds and trolleys designed to ensure patient comfort and enhance hospital functionality.", image: "/hospital_furniture/hospital_furniture.jpg" },
  { id: "medical-instruments", label: "Medical Instruments", subtitle: "Precision You Can Trust.", description: "We provide surgical, orthopedic and laparoscopic instruments crafted for accuracy and reliability during critical medical procedures.", image: "/medical_instruments/medical_instruments.jpg" },
  { id: "diagnostic-devices", label: "Diagnostic Devices", subtitle: "Empowering Accurate Diagnoses.", description: "We provide exclusive BP machines, monitors and stethoscopes that provide dependable diagnostic support for healthcare professionals.", image: "/diagnostic_devices/diagnostic_devices.jpg"},
  { id: "medical-equipment", label: "Medical Equipment", subtitle: "Advanced Tools for Advanced Care.", description: "We provide cutting-edge devices like ventilators, oxygen concentrators and BiPAP machines, enhancing patient treatment and care efficiency.", image: "/medical_equipment/medical_equipment.jpg" },
  { id: "disposable-medical-products", label: "Disposable Medical Products", subtitle: "Hygiene Meets Convenience.", description: "We provide single-use products, including sutures and orthopedic disposables, designed to maintain sterile environments and ease of use.", image: "/disposable_medical_products/disposable_medical_products.jpg" },
  { id: "physiotherapy-and-rehabilitation-equipment", label: "Physiotherapy and Rehabilitation Equipment", subtitle: "Aiding Recovery, Restoring Lives.", description: "We provide supportive tools like walkers, LS belts and nebulizers designed to aid recovery, improve mobility and enhance patient well-being.", image: "/physiotherapy_and_rehabilitation_equipments/physiotherapy_and_rehabilitation_equipments.jpg" },
  { id: "infection-control-and-sterilization", label: "Infection Control and Sterilization", subtitle: "Protecting Lives, Ensuring Safety.", description: "We provide essential equipment like foggers, fumigation machines and biomedical waste solutions to maintain a safe, clean and infection-free healthcare environment.", image: "/infection_control_and_sterilization/infection_control_and_sterilization.jpg" },
  { id: "surgical-lighting-and-accessories", label: "OT Table, Lights and Accessories", subtitle: "Illuminating Precision, Enhancing Focus.", description: "We provide high-quality OT lights and cautery machines designed to provide precise illumination and enhance focus during critical surgical procedures.", image: "/OT_table_lights_and_accessories/OT_table_lights_and_accessories.jpg" }
];

const Products = () => {
  const [activeTab, setActiveTab] = useState(productsData[0].id);

  const handleTabClick = (id) => {
    setActiveTab(id);
  };

  const activeContent = productsData.find((item) => item.id === activeTab);

  return (
    <section className="w-full py-16 bg-white overflow-hidden relative">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-green-50 rounded-full blur-3xl opacity-50 -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-block bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-full px-6 py-2 mb-6 border border-gray-50">
            <span className="text-[#48da20] font-bold text-sm uppercase tracking-wider">
              Our Products
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-tight mb-4">
            Your One-Stop Shop For The <br className="hidden md:block" />
            <span className="text-[#48da20]">Medical And Surgical Essentials</span>
          </h2>
          
          <p className="text-gray-500 text-base max-w-2xl mx-auto">
            Delivering excellence in medical equipment and hospital solutions.
          </p>
        </div>

        <div className="mb-12 border-b border-gray-200">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-4 pb-2">
            {productsData.map((tab) => (
              <li 
                key={tab.id} 
                onClick={() => handleTabClick(tab.id)}
                className="relative group cursor-pointer pb-2"
              >
                <span className={`text-sm md:text-base font-semibold transition-colors duration-300 ${
                  activeTab === tab.id ? 'text-[#48da20]' : 'text-gray-800 group-hover:text-[#48da20]'
                }`}>
                  {tab.label}
                </span>
                
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[3px] bg-[#48da20] transition-all duration-300 ease-out ${
                  activeTab === tab.id ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8">
          
          <div className="relative w-full max-w-lg mx-auto lg:mx-0">
            <div className="absolute inset-0 bg-[#e8f4f8] rounded-[2rem] transform -rotate-3 scale-105 -z-10"></div>
            <img 
              key={activeContent.id}
              src={activeContent.image} 
              alt={activeContent.label} 
              className="w-full h-[350px] object-cover rounded-[1.5rem] shadow-xl transition-opacity duration-300"
            />
          </div>

          <div className="w-full" key={activeContent.id}>
            <span className="text-[#48da20] font-bold text-sm uppercase tracking-wider mb-3 block">
              {activeContent.label}
            </span>

            <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-4 leading-tight">
              {activeContent.subtitle}
            </h3>

            <p className="text-gray-500 text-base leading-relaxed mb-8 max-w-lg">
              {activeContent.description}
            </p>

            <Link 
              to={`/category/${activeContent.id}`}
              className="inline-flex bg-[#48da20] hover:bg-[#3aa917] text-white font-bold text-sm py-3.5 px-8 rounded-full items-center gap-3 transition-colors shadow-lg shadow-[#48da20]/30"
            >
              View More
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

export default Products;