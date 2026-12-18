import React, { useState, useEffect } from 'react';

const testimonialsData = [
  {
    id: 1,
    name: "Eklavya Mishra",
    role: "customer",
    text: "We purchased all of our hospital furniture from Allied Surgical Emporium and it was one of the best decisions we made. Their reputation, built since 1944, truly speaks for itself. The furniture is of exceptional quality, durable, functional, and designed to meet the rigorous demands of a hospital setting. Allied Surgical Emporium is the place to go if you're looking for a trusted name in medical and hospital supplies."
  },
  {
    id: 2,
    name: "Naitik Chaturvedi",
    role: "customer",
    text: "We recently purchased physiotherapy and rehabilitation equipment for our physiotherapy center. The quality of the equipment is superb. What truly impressed us was how affordable everything was. Despite the high quality and durability of the equipment, the pricing was very reasonable, which made it easier for us to stay within budget without compromising on the essentials."
  },
  {
    id: 3,
    name: "Sahara Tiwari",
    role: "customer",
    text: "We chose Allied Surgical Emporium to purchase disposable medical products, hospital clothing, accessories, and diagnostic devices. Their decades of expertise in the medical supply field are evident in their product quality and service. With budget friendly pricing and a strong focus on quality, Allied Surgical Emporium has become our preferred supplier."
  },
  {
    id: 4,
    name: "Dr. Abhilasha Trivedi",
    role: "customer",
    text: "I purchased medical equipment for my dermatology clinic from Allied Surgical Emporium. The quality of the equipment is top-notch, meeting all the professional standards required for a clinic setting. They had a wide range of products to choose from, which made it convenient to find exactly what I needed. They've earned my trust and I will definitely be returning for future purchases!"
  }
];

const Star = () => (
  <svg className="w-5 h-5 text-[#48da20] inline-block" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState('right'); 

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection('right');
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setDirection('right');
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  const prevSlide = () => {
    setDirection('left');
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <section className="w-full py-20 bg-[#f8f9fa] relative overflow-hidden">
      
      {/* CSS Animations for Slide Effect */}
      <style>
        {`
          @keyframes slideInRight {
            from { transform: translateX(50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          @keyframes slideInLeft {
            from { transform: translateX(-50px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
          .slide-in-right {
            animation: slideInRight 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          }
          .slide-in-left {
            animation: slideInLeft 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
          }
        `}
      </style>

      <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* LEFT SIDE */}
          <div>
            <div className="inline-block bg-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] rounded-full px-6 py-2 mb-6">
              <span className="text-[#48da20] font-bold text-sm tracking-wider">
                Testimonials
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
              Hear Our Client's <span className="text-[#48da20]">Review</span>
            </h2>
            
            <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-md">
              Our client-centric approach ensures personalized solutions, focusing on understanding needs, delivering quality products and providing exceptional customer service every time.
            </p>

            <div className="mb-6">
              <p className="text-xl font-bold text-gray-800">
                Rated 4.9/5.0 <span className="text-gray-400 font-normal mx-2">|</span> 40 REVIEWS
              </p>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex gap-1">
                <Star /><Star /><Star /><Star /><Star />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-gray-600 text-sm font-medium">Powered by</span>
                <div className="border-2 border-gray-800 px-3 py-1 rounded-sm">
                  <span className="font-extrabold text-gray-900 text-lg tracking-tighter italic">ALLIED</span>
                </div>
              </div>
            </div>
          </div>

        
          <div className="relative">
            
            <div className="bg-white rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] p-8 md:p-12 min-h-[400px] flex flex-col justify-between relative overflow-hidden">
              
              {/* Key change hone par React is div ko re-render karega aur animation chalegi */}
              <div 
                key={currentIndex} 
                className={`flex flex-col h-full ${direction === 'right' ? 'slide-in-right' : 'slide-in-left'}`}
              >
                <div>
                  <div className="flex gap-1 mb-6">
                    <Star /><Star /><Star /><Star /><Star />
                  </div>

                  <p className="text-gray-600 text-[17px] leading-relaxed mb-8">
                    "{testimonialsData[currentIndex].text}"
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-16 h-16 rounded-full border-[3px] border-[#48da20] bg-[#1e73be] flex items-center justify-center shrink-0">
                    <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">{testimonialsData[currentIndex].name}</h4>
                    <p className="text-[#48da20] text-sm font-medium">{testimonialsData[currentIndex].role}</p>
                  </div>
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="absolute -bottom-6 right-8 flex gap-3 z-20">
                <button 
                  onClick={prevSlide}
                  className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-[#48da20] hover:bg-gray-50 transition-colors border border-gray-100"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <button 
                  onClick={nextSlide}
                  className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-600 hover:text-[#48da20] hover:bg-gray-50 transition-colors border border-gray-100"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;