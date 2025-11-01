import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Categories: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" });
  };

  const categories = [
    {
      id: 1,
      name: "Sneakers",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/6892607b7cd6a58d010644a0_image.png",
    },
    {
      id: 2,
      name: "Boots",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a03c0f6d4da41861947a6c_formal.png",
    },
    {
      id: 3,
      name: "Formal",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a03c0f6d4da41861947a6c_formal.png",
    },
    {
      id: 4,
      name: "Running",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a03c0f6d4da41861947a6c_formal.png",
    },
    {
      id: 5,
      name: "Oxford",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a03c0f6d4da41861947a6c_formal.png",
    },
    {
      id: 6,
      name: "Loafers",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a03c0f6d4da41861947a6c_formal.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
      
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-4xl font-extrabold">Our Categories</h2>
        <div className="flex gap-3">
          <button
            onClick={scrollLeft}
            className="p-2 border rounded-md hover:bg-gray-100 transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={scrollRight}
            className="p-2 border rounded-md hover:bg-gray-100 transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

     
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide"
      >
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex-shrink-0 w-64 cursor-pointer group"
          >
            <div className="bg-gray-100 rounded-2xl overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-56 object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <h3 className="mt-3 text-lg font-semibold text-black">
              {category.name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
