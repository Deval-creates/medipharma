import React, { useState, useEffect, useRef } from 'react';

const CountUp = ({ endValue, suffix, startTrigger }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startTrigger) return;

    let start = 0;
    const duration = 2000; 
    const increment = endValue / (duration / 16); 

    const timer = setInterval(() => {
      start += increment;
      if (start >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [startTrigger, endValue]);

  return <span>{count}{suffix}</span>;
};

const Stats = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target); 
        }
      },
      { threshold: 0.3 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const statsData = [
    { id: 1, endValue: 80, suffix: "+", label: "Years of" },
    { id: 2, endValue: 500, suffix: "K+", label: "Equipments" },
    { id: 3, endValue: 100, suffix: "%", label: "Top" },
    { id: 4, endValue: 200, suffix: "K+", label: "Happy" },
  ];

  const statsDataLabelsBottom = [
    "Experience", "Delivered", "Brands", "Clients"
  ];

  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dark Background Container */}
        <div 
          ref={sectionRef}
          className="relative w-full rounded-4x1 overflow-hidden py-16 px-6 md:px-12 flex flex-col items-center justify-center text-center shadow-2xl"
        >
          {/* 1. Background Image (z-0) */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2000&auto=format&fit=crop')" }}
          ></div>
          
          {/* 2. Dark Overlay (z-10) */}
          <div className="absolute inset-0 bg-[#0f172a]/85 z-10"></div>

          {/* 3. Content (z-20) */}
          <div className="relative z-20 w-full">
            
            {/* Heading */}
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-12 max-w-3xl mx-auto leading-tight">
              From Surgical Equipment to Hospital Furniture, We Have Everything!!
            </h2>

            {/* Stats Grid */}
            <div className="w-full grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-4">
              {statsData.map((stat, index) => (
                <div key={stat.id} className="flex flex-col items-center justify-center">
                  
             
                  <div className="text-4xl md:text-5xl lg:text-[56px] font-bold text-[#48da20] mb-2 tracking-normal">
                    <CountUp 
                      endValue={stat.endValue} 
                      suffix={stat.suffix} 
                      startTrigger={isVisible} 
                    />
                  </div>
                  
                  {/* Label (White Color) */}
                  <div className="text-white text-sm md:text-base font-semibold leading-snug">
                    <p>{stat.label}</p>
                    <p>{statsDataLabelsBottom[index]}</p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Stats;