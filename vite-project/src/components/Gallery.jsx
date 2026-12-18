import React from 'react';

const galleryImages = [
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/gloves.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/hospital_furniture.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/medical_equipment.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
  "/Benefits/patient_care.jpg",
];

const Gallery = () => {
  return (
    <div className="w-full bg-white">
      
      {/* 1. TOP BANNER*/}
      <div className="relative w-full h-[250px] md:h-[300px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop')" }}
        ></div>
        <div className="absolute inset-0 bg-[#0b1b36]/85"></div>

        <div className="relative z-10 flex items-center gap-4 text-2xl md:text-4xl font-bold text-white tracking-wide">
          <a href="/" className="hover:text-[#48da20] transition-colors">Home</a>
          <span className="text-[#48da20] font-normal text-3xl md:text-5xl pb-1">»</span>
          <span>Gallery</span>
        </div>
      </div>

      {/* 2. IMAGE GRID */}
     
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-8">
        
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          
          {galleryImages.map((imgSrc, index) => (
            <div 
              key={index} 
              className="relative group aspect-square overflow-hidden rounded-md cursor-pointer bg-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <img 
                src={imgSrc} 
                alt={`Gallery ${index + 1}`} 
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"></path>
                </svg>
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Gallery;