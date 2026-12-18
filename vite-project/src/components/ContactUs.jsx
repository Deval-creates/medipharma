import React, { useState } from 'react';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    message: '',
  });

  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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
        setFormData({ name: '', email: '', phone: '', address: '', message: '' });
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
        text: 'Server connection failed. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="mb-12">
          <p className="text-gray-800 font-semibold mb-2">Contact Us</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
            Get in touch <span className="text-[#48da20]">with</span> us
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          
          {/* LEFT: FORM */}
          <div>
            <form className="space-y-8" onSubmit={handleSubmit}>
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#48da20] transition-colors bg-transparent"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#48da20] transition-colors bg-transparent"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#48da20] transition-colors bg-transparent"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Phone No</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#48da20] transition-colors bg-transparent"
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Type your message...</label>
                <textarea
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-[#48da20] transition-colors bg-transparent resize-none"
                ></textarea>
              </div>

              {/* Submit + Inline Status Message */}
              <div className="flex items-center gap-4 flex-wrap">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`bg-[#48da20] hover:bg-[#3aa917] text-white font-bold text-sm py-3 px-8 rounded-full transition-colors shadow-lg shadow-[#48da20]/30 ${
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

          {/* RIGHT: CONTACT INFO (same as before) */}
          <div className="space-y-10">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-full bg-[#48da20] flex items-center justify-center text-white shrink-0 shadow-md">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <div>
                <h4 className="text-[#48da20] font-bold text-sm mb-1">Our Locations</h4>
                <p className="text-gray-800 font-medium leading-relaxed max-w-sm">Address goes here</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-10">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-full bg-[#48da20] flex items-center justify-center text-white shrink-0 shadow-md">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#48da20] font-bold text-sm mb-1">Call Us for help!</h4>
                  <p className="text-gray-900 font-bold text-lg leading-tight">+91 1111222233</p>
                  <p className="text-gray-900 font-bold text-lg leading-tight">+91 1111222233</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-full bg-[#48da20] flex items-center justify-center text-white shrink-0 shadow-md">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#48da20] font-bold text-sm mb-1">Our Mail Address</h4>
                  <p className="text-gray-900 font-bold text-lg leading-tight">test123@test.com</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* BOTTOM LOGOS same as before */}
        <div className="border-t border-gray-100 pt-10">
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-80">
            <div className="bg-[#8b4a3a] text-white px-4 py-2 rounded-sm text-center">
              <div className="font-bold italic text-lg leading-none">CMZ</div>
              <div className="text-[9px] uppercase tracking-widest mt-1">Surgical Instruments</div>
            </div>
            <div className="text-center">
              <div className="font-extrabold text-2xl text-black leading-none">ASEMP</div>
              <div className="text-[10px] font-semibold text-black mt-1 leading-tight">Hospital Furniture and<br/>OT Lights</div>
            </div>
            <div className="flex items-center gap-1 text-[#1e73be]">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              <div>
                <div className="font-bold text-2xl leading-none">S.cure<sup className="text-xs">®</sup></div>
                <div className="text-[9px] font-medium text-gray-500 tracking-wider">motion to your life</div>
              </div>
            </div>
            <div className="text-center">
              <div className="font-extrabold text-2xl text-[#a31f24] leading-none tracking-tighter">Diamond<sup className="text-xs">®</sup></div>
              <div className="font-bold text-[11px] text-black mt-1">BP Machine</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;