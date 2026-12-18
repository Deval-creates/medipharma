import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const productCategories = [
  "Hospital Furniture",
  "Medical Instruments",
  "Diagnostic Devices",
  "Medical Equipment",
  "Disposable Medical Products",
  "Physiotherapy and Rehabilitation Equipment",
  "Infection Control and Sterilization",
  "Surgical Lighting and Accessories"
];

const brandCategories = [
  "Romson",
  "CMZ Surgical Instruments",
  "AVI Healthcare Pvt Ltd",
  "Anand Suction Machines",
  "Delta Medical Corporation",
  "ASEMP Hospital Furniture and OT Lights",
  "ASEMP Hospital Clothing",
  "Paul Breathing Anesthesia Machines",
  "SoClean",
  "Diamond BP Machine",
  "S.cure",
  "Perfecxa"
];

const Navbar = () => {
  const [showProducts, setShowProducts] = useState(false);
  const [showBrands, setShowBrands] = useState(false);

  return (
    <nav className="bg-black text-white w-full py-4 px-4 sm:px-6 lg:px-8 sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between">
        
        <div className="flex-shrink-0">
          <img src="/logoipsum.png" alt="Logo" className="h-12 w-auto object-contain" />
        </div>

        <ul className="hidden md:flex items-center gap-8 lg:gap-10 text-sm lg:text-base font-semibold">
          
          <li>
  <Link to="/" className="hover:text-[#48da20] transition-colors">Home</Link>
</li>
          
          <li>
            <Link to="/#about" className="hover:text-[#48da20] transition-colors">About</Link>
          </li>
          
          <li 
            className="relative group"
            onMouseEnter={() => setShowProducts(true)}
            onMouseLeave={() => setShowProducts(false)}
          >
            <div className="flex items-center gap-1 cursor-pointer hover:text-[#48da20] transition-colors py-2">
              <a href="#products">Our Products</a>
              <svg 
                className={`w-4 h-4 transition-transform duration-300 ${showProducts ? 'rotate-180 text-[#48da20]' : ''}`} 
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>

            {showProducts && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[850px] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] p-6 mt-1 border border-gray-100 cursor-default">
                <div className="grid grid-cols-3 gap-3">
                  {productCategories.map((item, index) => (
                        <Link 
                            key={index} 
                            to={`/category/${item.toLowerCase().replace(/ /g, '-')}`}
                            className="flex items-center gap-3 p-3 bg-[#f9fafb] hover:bg-[#48da20]/10 rounded-lg transition-colors group/item"
                        >
                                <span className="text-gray-700 font-semibold text-sm group-hover/item:text-black">
                                  {item}
                                </span>
                        </Link>
                    ))}
                </div>
              </div>
            )}
          </li>

          <li 
            className="relative group"
            onMouseEnter={() => setShowBrands(true)}
            onMouseLeave={() => setShowBrands(false)}
          >
            <div className="flex items-center gap-1 cursor-pointer hover:text-[#48da20] transition-colors py-2">
              <a href="#brands">Our Brands</a>
              <svg 
                className={`w-4 h-4 transition-transform duration-300 ${showBrands ? 'rotate-180 text-[#48da20]' : ''}`} 
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7"></path>
              </svg>
            </div>

            {showBrands && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[850px] bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] p-6 mt-1 border border-gray-100 cursor-default">
                <div className="grid grid-cols-3 gap-3">
                  {brandCategories.map((item, index) => (
  <Link 
    key={index} 
    to={`/brands/${item.toLowerCase().replace(/ /g, '-')}`} 
    className="flex items-center gap-3 p-3 bg-[#f9fafb] hover:bg-[#48da20]/10 rounded-lg transition-colors group/item"
  >
    <div className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center shrink-0 group-hover/item:border-[#48da20] transition-colors">
      <svg className="w-3 h-3 text-gray-500 group-hover/item:text-[#48da20] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
      </svg>
    </div>
    <span className="text-gray-700 font-semibold text-sm group-hover/item:text-black transition-colors">
      {item}
    </span>
  </Link>
))}
                </div>
              </div>
            )}
          </li>

          <li>
            <Link to="/gallery" className="hover:text-[#48da20] transition-colors">Gallery</Link>
          </li>
          
          <li>
            <Link to="/#contact" className="hover:text-[#48da20] transition-colors">Contact</Link>
          </li>
        </ul>

        <div className="flex-shrink-0">
  <Link 
    to="/contact" 
    className="bg-linear-to-r from-[#fad936] to-[#a3f834] text-slate-500 font-bold text-sm lg:text-base py-2.5 px-6 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity shadow-[0_4px_15px_rgba(204,162,32,0.3)]"
  >
    Get a quote now
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
    </svg>
  </Link>
</div>

      </div>
    </nav>
  );
};

export default Navbar;