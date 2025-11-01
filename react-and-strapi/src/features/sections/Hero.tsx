import React from "react";
import { ArrowRight } from "lucide-react";

const Hero: React.FC = () => {
  return (
  <section className="relative min-w-full h-screen flex items-center justify-start overflow-hidden ">
      
      <img
        src="https://images.unsplash.com/photo-1562709253-c80486efdf0a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=3131"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
      />

      
      <div className="absolute inset-0  from-black/70 to-transparent" />

     
      <div className="relative z-10 max-w-7xl mx-0 px-100 md:px-70">
        <div className="max-w-xl text-left ">
          <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-tight mb-8">
            Explore <br /> Premium <br /> Shoes
          </h1>

          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-3 rounded-full hover:text-black transition-all duration-300 ">
              Shop Now <ArrowRight size={18} />
            </button>

            <button className="flex items-center gap-2 bg-white/20 text-white font-medium px-6 py-3 rounded-full border border-white hover:bg-white hover:text-black transition-all duration-300 ">
              Categories <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>

      
      <div className="absolute top-20 right-20 border-6 bg-white  border-white shadow-xl overflow-hidden w-55 group transition-all duration-500 hover:shadow-2xl">
       
        <div className="overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/6891ed3ee3d93ad17e2c0430_hero-product.jpg"
            alt="New Arrivals"
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        
        <div className="flex items-center justify-between px-4 py-3">
          <p className="font-semibold text-sm text-black transition-colors">
            Explore New Arrivals
          </p>
          <ArrowRight
            size={16}
            className="text-gray-700  transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
