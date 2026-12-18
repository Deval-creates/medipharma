import React from 'react';

const benefitsData = [
  {
    id: 1,
    title: "Improved ",
    highlight: "Patient Care",
    description: "High-quality medical equipments ensures accurate diagnostics, faster recovery and greater comfort, enhancing overall patient care and experience.",
    image: "/Benefits/patient_care.jpg",
    theme: "light",
    isReverse: false,
  },
  {
    id: 2,
    title: "Increased ",
    highlight: "Efficiency",
    description: "Advanced hospital furniture and medical instruments streamline medical procedures, allowing healthcare professionals to provide effective treatments.",
    image: "/Benefits/hospital_furniture.jpg",
    theme: "dark",
    isReverse: true,
  },
  {
    id: 3,
    title: "Enhanced ",
    highlight: "Safety",
    description: "Infection control and sterilization equipments help maintain a sterile environment, reducing the risk of hospital-acquired infections and improving safety.",
    image: "/Benefits/gloves.jpg",
    theme: "light",
    isReverse: false,
  },
  {
    id: 4,
    title: "Cost- ",
    highlight: "Effectiveness",
    description: "Reliable disposable products and durable medical equipments reduce long-term healthcare costs by preventing complications and minimizing replacements.",
    image: "/Benefits/medical_equipment.jpg",
    theme: "dark",
    isReverse: true,
  }
];

const Benefits = () => {
  return (
    <section className="w-full bg-white">
      {benefitsData.map((item) => (
        <div 
          key={item.id} 
          className={`flex flex-col lg:flex-row min-h-87.5 lg:min-h-100 ${
            item.isReverse ? 'lg:flex-row-reverse' : ''
          }`}
        >
          <div 
            className={`w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 ${
              item.theme === 'light' ? 'bg-[#f4ede3]' : 'bg-[#1c1d20]'
            }`}
          >
            <div className="max-w-md">
              <h2 className={`text-3xl md:text-4xl lg:text-[40px] font-extrabold mb-6 tracking-wide ${
                item.theme === 'light' ? 'text-gray-900' : 'text-white'
              }`}>
                {item.title}
                <span className="text-[#48da20]">{item.highlight}</span>
              </h2>
              <p className={`text-sm md:text-[15px] leading-relaxed ${
                item.theme === 'light' ? 'text-gray-600' : 'text-gray-300'
              }`}>
                {item.description}
              </p>
            </div>
          </div>

          <div className="w-full lg:w-1/2 h-75 lg:h-auto relative overflow-hidden">
            <img 
              src={item.image} 
              alt={item.highlight} 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {item.theme === 'dark' && (
              <div className="absolute inset-0 bg-black/40"></div>
            )}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Benefits;