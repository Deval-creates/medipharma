import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ContactPage = () => {
  // 1. Form State
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    email: '',
    phone: '',
    message: '',
  });

  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 2. Input Handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 3. Submit Handler (same API endpoint)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          text: 'Message sent! Our team will contact you soon.',
        });
        setFormData({ name: '', address: '', email: '', phone: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          text: data.error || 'Something went wrong. Please try again.',
        });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus({
        type: 'error',
        text: 'Server se connect nahi ho paya. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-white font-sans">
      
      {/* 1. HERO SECTION */}
      <div className="relative w-full h-[300px] md:h-[350px] flex flex-col items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop')" }}
        ></div>
        <div className="absolute inset-0 bg-[#0b1b36]/90"></div>

        <div className="relative z-10 text-center px-4 w-full mt-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-wide">
            Contact
          </h1>
          <div className="flex items-center justify-center gap-3 text-lg md:text-xl text-white font-medium">
            <Link to="/" className="hover:text-[#48da20] transition-colors">Home</Link>
            <span className="text-[#48da20] font-bold text-2xl">»</span>
            <span>Contact</span>
          </div>
        </div>
      </div>

      {/* 2. MAIN CONTACT SECTION */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[#48da20] font-bold text-lg">Contact us</span>
              <svg className="w-8 h-4 text-[#48da20]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
              Company Name
            </h2>
          </div>
          <div>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed lg:pl-10 border-l-0 lg:border-l-2 lg:border-[#48da20] lg:pl-6">
              Reach out to Company Name for quality medical solutions. Call us or visit to meet all healthcare needs!
            </p>
          </div>
        </div>

        {/* Info & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT SIDE: Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Card 1: Address */}
            <div className="bg-[#f4f7f9] p-8 flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="text-[#48da20] shrink-0 mt-1">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Office address</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Address goes here
                </p>
              </div>
            </div>

            {/* Card 2: Phone */}
            <div className="bg-[#f4f7f9] p-8 flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="text-[#48da20] shrink-0 mt-1">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Telephone number</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  +91 1111222233<br />
                  +91 1111222233
                </p>
              </div>
            </div>

            {/* Card 3: Mail */}
            <div className="bg-[#f4f7f9] p-8 flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="text-[#48da20] shrink-0 mt-1">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mail address</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  test@gmail.com
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Form */}
          <div className="lg:col-span-7 bg-[#f4f7f9] p-8 md:p-12 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#000_1px,_transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>
            
            <form className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
              
              <div>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your Name" 
                  className="w-full bg-white border border-gray-200 rounded-md py-3 px-4 focus:outline-none focus:border-[#48da20] focus:ring-1 focus:ring-[#48da20] transition-all text-sm"
                />
              </div>
              
              <div>
                <input 
                  type="text" 
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Address" 
                  className="w-full bg-white border border-gray-200 rounded-md py-3 px-4 focus:outline-none focus:border-[#48da20] focus:ring-1 focus:ring-[#48da20] transition-all text-sm"
                />
              </div>

              <div>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email Address" 
                  className="w-full bg-white border border-gray-200 rounded-md py-3 px-4 focus:outline-none focus:border-[#48da20] focus:ring-1 focus:ring-[#48da20] transition-all text-sm"
                />
              </div>

              <div>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone No" 
                  className="w-full bg-white border border-gray-200 rounded-md py-3 px-4 focus:outline-none focus:border-[#48da20] focus:ring-1 focus:ring-[#48da20] transition-all text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <textarea 
                  rows="5" 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Type your message..." 
                  className="w-full bg-white border border-gray-200 rounded-md py-3 px-4 focus:outline-none focus:border-[#48da20] focus:ring-1 focus:ring-[#48da20] transition-all text-sm resize-none"
                ></textarea>
              </div>

              {/* Submit Button + Inline Status */}
              <div className="md:col-span-2 flex items-center gap-4 flex-wrap">
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className={`bg-[#48da20] hover:bg-[#3aa917] text-white font-bold text-sm py-3.5 px-8 rounded-sm transition-colors shadow-lg shadow-[#48da20]/30 ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message Now'}
                </button>

                {status.text && (
                  <span
                    className={`text-sm font-medium ${
                      status.type === 'success' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {status.text}
                  </span>
                )}
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ContactPage;