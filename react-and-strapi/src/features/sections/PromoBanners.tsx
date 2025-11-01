import React from "react";
import { ArrowRight } from "lucide-react";

const PromoBanners: React.FC = () => {
  const banners = [
    {
      id: 1,
      discount: "20% OFF",
      title: "Explore All Formal Shoes",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6dcb52275b4d9821578c_Explore-Left_frame.png",
    },
    {
      id: 2,
      discount: "25% OFF",
      title: "Grab The Latest Running Shoes",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6dcb3e0d08d8984287ad_Explore-Right-Frame.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-8">
      {banners.map((banner) => (
        <div
          key={banner.id}
          className="relative rounded-2xl overflow-hidden group shadow-md"
        >
         
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
          />

          
          <div className="absolute inset-0  from-black/70 via-black/20 to-transparent"></div>

          
          <span className="absolute top-4 left-4 bg-white text-black text-sm font-semibold px-3 py-1 rounded-md">
            {banner.discount}
          </span>

        
          <div className="absolute bottom-8 left-6 right-6 text-white">
            <h2 className="text-3xl font-extrabold leading-tight mb-5">
              {banner.title}
            </h2>
            <button className="flex items-center gap-2 bg-white text-black font-semibold px-5 py-2.5 rounded-md hover:text-white transition">
              Shop Now <ArrowRight size={16} />
            </button>
          </div>
        </div>
      ))}
    </section>
  );
};

export default PromoBanners;
