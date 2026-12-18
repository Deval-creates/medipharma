import React, { useRef } from 'react';

const products = [
  {
    id: 1,
    title: "SoClean Biomedical Waste Solutions",
    image: "/provided_products/bio_waste.jpg" 
  },
  {
    id: 2,
    title: "Surgical Sutures",
    image: "/provided_products/surgical_sutures.jpg"
  },
  {
    id: 3,
    title: "Nebulizer Machines",
    image: "/provided_products/nebulizer_machine.png"
  },
  {
    id: 4,
    title: "LS Belts",
    image: "/provided_products/LS_belt.webp"
  },
  {
    id: 5,
    title: "Advanced MRI Machines",
    image: "/provided_products/MRI_machine.png"
  },
  {
    id: 6,
    title: "Surgical Gloves",
    image: "/provided_products/gloves.jpg"
  },
  {
    id: 7,
    title: "Patient Wheelchairs",
    image: "/provided_products/wheelChair.jpg"
  },
  {
    id: 8,
    title: "Oxygen Concentrators",
    image: "/provided_products/oxygen.jpg"
  }
];

const ProvidedProducts = () => {
  const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full py-16 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* --- HEADER SECTION --- */}
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-block bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-full px-6 py-2 mb-6 border border-gray-50">
            <span className="text-[#48da20] font-bold text-sm uppercase tracking-wider">
              What We Provided
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-tight mb-4">
            Our <span className="text-[#48da20]">Products</span>
          </h2>
        </div>

        {/* --- CARDS SECTION (Relative for arrows) --- */}
        <div className="relative">
          
          {/* Left Arrow */}
          <button 
            onClick={scrollLeft}
            className="hidden lg:flex absolute top-1/2 -left-6 -translate-y-1/2 w-12 h-12 bg-[#fdfaf6] shadow-md border border-gray-100 rounded-md items-center justify-center text-gray-400 hover:text-[#92c13e] hover:bg-white transition-colors z-20 cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>

          {/* Cards Container (Grid ki jagah Flex aur Scroll use kiya hai) */}
          
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {products.map((product) => (
              <div 
                key={product.id}
                className="min-w-[100%] sm:min-w-[calc(50%-12px)] lg:min-w-[calc(25%-18px)] snap-start bg-white rounded-2xl p-6 shadow-[0_2px_15px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 flex flex-col items-center group cursor-pointer border border-gray-50"
              >
                <div className="w-full h-48 mb-6 flex items-center justify-center overflow-hidden rounded-xl">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                {/* Title */}
                <h3 className="text-lg font-bold text-gray-900 text-center leading-snug">
                  {product.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          <button 
            onClick={scrollRight}
            className="hidden lg:flex absolute top-1/2 -right-6 -translate-y-1/2 w-12 h-12 bg-[#fdfaf6] shadow-md border border-gray-100 rounded-md items-center justify-center text-gray-400 hover:text-[#92c13e] hover:bg-white transition-colors z-20 cursor-pointer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </button>

        </div>
      </div>
    </section>
  );
};

export default ProvidedProducts;