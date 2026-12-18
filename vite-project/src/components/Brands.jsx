import React from 'react';

const brandsData = [
  { id: 1, name: "Romson", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 2, name: "CMS Surgical", image:"https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 3, name: "AVI Healthcare", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, name: "Anand", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 5, name: "Delta Medical", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 6, name: "ASEMP Furniture", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 7, name: "ASEMP Clothing", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 8, name: "Paul Breathing", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 9, name: "SoClean", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 10, name: "Diamond", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 11, name: "S.cure", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 12, name: "Perfecxa", image: "https://tse1.mm.bing.net/th/id/OIP.TtRYsjt9pBxTrZxMs7cQ8wHaDr?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" },
];

const Brands = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-[40px] font-extrabold text-gray-900 leading-tight">
            Our <span className="text-[#48da20]">Brands</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brandsData.map((brand) => (
            <div 
              key={brand.id}
              className="bg-white rounded-lg p-6 h-32 flex items-center justify-center border border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 group cursor-pointer"
            >
              <div className="w-full h-full flex items-center justify-center overflow-hidden">
                <img 
                  src={brand.image} 
                  alt={`${brand.name} Logo`}
                  className="max-h-full max-w-full object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Brands;