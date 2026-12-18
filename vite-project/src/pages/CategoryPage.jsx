import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { categoriesData } from '../data/categoriesData';
import ProcessSection from '../components/ProcessSection';
import TestimonialBlob from '../components/TestimonialBlob';
import ContactUs from '../components/ContactUs';

const CategoryPage = () => {
  const { slug } = useParams();
  const category = categoriesData[slug];

  if (!category) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
        <Link to="/" className="text-[#48da20] hover:underline">Go back to Home</Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-white">
      
      {/* 1. HERO BANNER (Screenshot 1 top) */}
      <div className="relative w-full h-[300px] md:h-[400px] flex flex-col items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${category.heroImage}')` }}
        ></div>
        <div className="absolute inset-0 bg-[#0b1b36]/85"></div>

        <div className="relative z-10 text-center px-4 w-full">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-wide">
            {category.title}
          </h1>
          <div className="flex items-center justify-center gap-3 text-lg md:text-xl text-white font-medium">
            <Link to="/" className="hover:text-[#48da20] transition-colors">Home</Link>
            <span className="text-[#48da20] font-bold text-2xl">»</span>
            <span>{category.title}</span>
          </div>
        </div>
      </div>

      {/* 2. INTRO SECTION (Screenshot 1 bottom) */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2 h-2 rounded-full bg-[#48da20]"></span>
              <span className="text-[#48da20] font-bold uppercase tracking-wider text-sm">
                {category.title}
              </span>
              <span className="w-2 h-2 rounded-full bg-[#48da20]"></span>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
              {category.subtitle}
            </h2>

            <p className="text-gray-600 text-base leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img 
              src={category.heroImage} 
              alt={category.title} 
              className="w-full h-[300px] md:h-[400px] object-cover rounded-none shadow-sm"
            />
          </div>

        </div>
      </div>

     
      <div className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-2 font-serif">
              'Our Products'
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {category.products.map((product) => (
              <div 
                key={product.id} 
                className="bg-white border border-gray-100 rounded-2xl p-8 flex flex-col items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-all duration-300 group cursor-pointer"
              >
                {/* Product Image */}
                <div className="h-48 w-full flex items-center justify-center mb-6 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                {/* Product Name */}
                <h3 className="font-bold text-gray-900 text-lg text-center">
                  {product.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
       <ProcessSection />
       <TestimonialBlob />


    
      <ContactUs />

    </div>
  );
};

export default CategoryPage;