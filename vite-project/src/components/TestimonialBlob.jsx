import React, { useState, useEffect } from 'react';

const testimonialsData = [
  {
    id: 1,
    name: "Naitik Chaturvedi",
    role: "customer",
    text: "We recently purchased physiotherapy and rehabilitation equipment for our physiotherapy center. The quality of the equipment is superb. What truly impressed us was how affordable everything was. Despite the high quality and durability of the equipment, the pricing was very reasonable, which made it easier for us to stay within budget without compromising on the essentials.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Eklavya Mishra",
    role: "customer",
    text: "We purchased all of our hospital furniture from Allied Surgical Emporium and it was one of the best decisions we made. Their reputation, built since 1944, truly speaks for itself. The furniture is of exceptional quality, durable, functional, and designed to meet the rigorous demands of a hospital setting. Allied Surgical Emporium is the place to go if you're looking for a trusted name in medical and hospital supplies.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Sahra Tiwari",
    role: "customer",
    text: "We chose Allied Surgical Emporium to purchase disposable medical products, hospital clothing, accessories, and diagnostic devices. Their decades of expertise in the medical supply field are evident in their product quality and service. With budget friendly pricing and a strong focus on quality, Allied Surgical Emporium has become our preferred supplier.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" // Female avatar
  }
];

const TestimonialBlob = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
            Hear Our <span className="text-[#48da20]">Client's Review</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
        
          <div className="relative">
            {/* Big Quote Icon */}
            <div className="mb-6">
              <svg className="w-16 h-16 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            {/* Text Container - min-h set kiya hai taaki text badalne par height jump na kare */}
            <div className="min-h-[220px]">
              <p 
                key={currentIndex} 
                className="text-lg md:text-xl text-gray-900 font-medium leading-relaxed mb-10 animate-fade-in"
              >
                {testimonialsData[currentIndex].text}
              </p>
            </div>

            {/* User Info */}
            <div className="flex items-center gap-4 mb-10">
              <img 
                src={testimonialsData[currentIndex].avatar} 
                alt={testimonialsData[currentIndex].name}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-100 shadow-sm"
              />
              <div>
                <h4 className="text-xl font-bold text-[#0b1b36]">{testimonialsData[currentIndex].name}</h4>
                <p className="text-[#4f46e5] font-medium text-sm">{testimonialsData[currentIndex].role}</p>
              </div>
            </div>

            {/* Slider Dots */}
            <div className="flex gap-2">
              {testimonialsData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === index ? 'bg-[#eab308] w-6' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          </div>

        
          <div className="relative h-[400px] md:h-[500px] flex items-center justify-center">
            
            {/* Main Blob Shape */}
            <div className="absolute inset-0 flex items-center justify-center z-0">
               <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#f0f0ff] fill-current drop-shadow-sm">
                  <path d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.7C87.4,-32.3,90,-15.7,88.6,-0.1C87.2,15.4,81.8,30.9,73.6,44.3C65.4,57.8,54.4,69.1,41.3,77.1C28.3,85.1,14.1,89.8,-0.5,90.7C-15.1,91.6,-30.3,88.7,-43.6,80.8C-57,72.9,-68.5,60,-76.5,45.2C-84.4,30.4,-88.8,15.2,-88.3,0.3C-87.8,-14.6,-82.4,-29.1,-73.8,-42.1C-65.1,-55.1,-53.2,-66.6,-39.4,-74.2C-25.7,-81.8,-12.8,-85.6,1,-87.3C14.8,-89,28.6,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
              </svg>
            </div>

            {/* Floating Avatars (Aap in links ko apne hisaab se change kar sakte hain) */}
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" alt="User 1" className="absolute top-[10%] right-[30%] w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-white shadow-xl z-20 object-cover animate-bounce-slow" />
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop" alt="User 2" className="absolute top-[35%] right-[10%] w-14 h-14 md:w-16 md:h-16 rounded-full border-4 border-white shadow-xl z-20 object-cover" />
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" alt="User 3" className="absolute bottom-[20%] right-[15%] w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-white shadow-xl z-20 object-cover" />
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop" alt="User 4" className="absolute top-[40%] left-[10%] w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-white shadow-xl z-20 object-cover" />
            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop" alt="Main User" className="absolute bottom-[10%] left-[35%] w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white shadow-2xl z-30 object-cover" />
            
          </div>

        </div>
      </div>

     
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(5px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
          }
          @keyframes bounceSlow {
            0%, 100% { transform: translateY(-5%); }
            50% { transform: translateY(5%); }
          }
          .animate-bounce-slow {
            animation: bounceSlow 4s ease-in-out infinite;
          }
        `}
      </style>
    </section>
  );
};

export default TestimonialBlob;