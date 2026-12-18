import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { brandsData } from '../data/brandsData';

const BrandPage = () => {
  const { slug } = useParams();
  const brand = brandsData[slug];

  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Sort by latest");

  const sortOptions = [
    "Default sorting",
    "Sort by popularity",
    "Sort by latest",
    "Sort by price: low to high",
    "Sort by price: high to low"
  ];

  if (!brand) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Brand Not Found</h1>
        <Link to="/" className="text-[#48da20] hover:underline">Go back to Home</Link>
      </div>
    );
  }

  const productCount = brand.products ? brand.products.length : 0;

  return (
    <div className="w-full bg-white">
      
      {/* 1. HERO BANNER */}
      <div className="relative w-full h-[300px] md:h-[400px] flex flex-col items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('${brand.heroImage}')` }}
        ></div>
        <div className="absolute inset-0 bg-[#0b1b36]/85"></div>

        <div className="relative z-10 text-center px-4 w-full">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-wide">
            {brand.title}
          </h1>
          <div className="flex items-center justify-center gap-3 text-lg md:text-xl text-white font-medium">
            <Link to="/" className="hover:text-[#48da20] transition-colors">Home</Link>
            <span className="text-[#48da20] font-bold text-2xl">»</span>
            <Link to="/#brands" className="hover:text-[#48da20] transition-colors">Our Brands</Link>
            <span className="text-[#48da20] font-bold text-2xl">»</span>
            <span>{brand.title}</span>
          </div>
        </div>
      </div>

      {/* 2. PRODUCTS & SORTING SECTION */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <p className="text-gray-500 font-medium mb-4 sm:mb-0">
            Showing all {productCount} results
          </p>
          
          {/* Custom Sorting Dropdown */}
          <div className="relative w-full sm:w-64">
            <button 
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="w-full flex justify-between items-center bg-white border border-gray-200 text-gray-500 py-2.5 px-4 rounded focus:outline-none hover:border-gray-300 transition-colors"
            >
              <span>{selectedSort}</span>
              <svg className={`w-4 h-4 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isSortOpen && (
              <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-100 shadow-lg rounded z-50 py-2">
                {sortOptions.map((option) => (
                  <div 
                    key={option}
                    onClick={() => {
                      setSelectedSort(option);
                      setIsSortOpen(false);
                    }}
                    className={`px-4 py-2.5 cursor-pointer text-sm ${
                      selectedSort === option 
                        ? 'font-bold text-gray-800' 
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'
                    }`}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Products Grid */}
        {productCount > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {brand.products.map((product) => (
              <div 
                key={product.id} 
                className="bg-white border border-gray-100 rounded-lg p-6 flex flex-col items-center justify-center shadow-[0_2px_15px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-pointer"
              >
                <div className="h-48 w-full flex items-center justify-center mb-4 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-bold text-gray-900 text-sm text-center leading-snug">
                  {product.name}
                </h3>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No products added for this brand yet.</p>
          </div>
        )}

      </div>

    </div>
  );
};

export default BrandPage;