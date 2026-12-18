import React from 'react';
import {Link} from "react-router-dom"
const Footer = () => {
  return (
    <footer className="w-full bg-[#0d0d0d] text-white font-sans">
      
      <div className="w-full bg-[#1c1d20] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
              Looking for the Best Medical Equipment's?
            </h2>
            <p className="text-gray-400 text-base leading-relaxed">
              We are here to provide all types of medical equipment at a very affordable price. Please feel free to contact us!
            </p>
          </div>

          <div className="shrink-0">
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
      </div>

      <div className="relative overflow-hidden pt-20 pb-10">
        
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format&fit=crop')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            
            <div>
              <div className="border-2 border-white rounded-lg inline-block px-4 py-2 mb-6">
                 <div className="text-3xl font-extrabold italic text-[#48da20] tracking-tighter leading-none">
                    Logo<sup className="text-xs font-normal">®</sup>
                 </div>
                 <div className="text-[9px] uppercase tracking-widest text-white mt-1 border-t border-white/30 pt-1">
                    Serving Medical & Health Care
                 </div>
              </div>

              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Allied Surgical Emporium was established in 1944 and is one of the most trusted and well-known suppliers of surgical and medical equipment in Lucknow.
              </p>

              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-[#48da20] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-[#48da20] transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">Official info</h3>
              <div className="w-12 h-1 bg-[#48da20] mb-6"></div>
              
              <ul className="space-y-5 text-sm text-gray-400">
                <li className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-[#48da20] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  <span>Address goes here</span>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#48da20] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  <a href="tel:+919044310222" className="hover:text-[#48da20] transition-colors">+91 1111222233</a>
                </li>
                <li className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-[#48da20] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  <a href="tel:+919044035548" className="hover:text-[#48da20] transition-colors">+91 1111222233</a>
                </li>
              </ul>

              <h3 className="text-white font-bold text-base mt-8 mb-2">Open Hours:</h3>
              <p className="text-sm text-gray-400">Mon - Sat: 10:30 to 8pm</p>
              <p className="text-sm text-gray-400 mt-2">Sunday : Closed</p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">Location</h3>
              <div className="w-12 h-1 bg-[#48da20] mb-6"></div>
              
              <div className="w-full h-56 bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.042301760167!2d80.9272433150444!3d26.84726988314754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfdcab2f8d9a9%3A0x6b7f3e3f3e3f3e3f!2sLalbagh%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy"
                  title="Google Map Location"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-center items-center">
          <p className="text-sm text-gray-400 flex items-center gap-1">
            Copyright © 2026 | Design With 
            <svg className="w-4 h-4 text-red-500 mx-1" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg> 
            By Code Grip
          </p>
        </div>
      </div>

    </footer>
  );
};

export default Footer;