import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -400, behavior: "smooth" });
  };
  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 400, behavior: "smooth" });
  };

  const reviews = [
    {
      id: 1,
      name: "Mason Jack",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68a1f697d0c6439129efa3a1_d0b5175a471ff8d16ea8c272dcd617a616f365d6.jpg",
      rating: 5,
      text: "Finding shoes that fit well is always a struggle for me. But here, the sizing guide was spot on and the shoes feel custom-made. Highly recommend!",
      avatar:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/6893621a929dc19ce2544e67_Ellipse%202.svg",
    },
    {
      id: 2,
      name: "Avery Wyatt",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68a1f697a855547004670bcf_263e7fc5d2420ad9299a110f78131c67a0b745b3.jpg",
      rating: 5,
      text: "I’ve never worn shoes this stylish that also feel like walking on clouds. The quality is top-notch, and I get compliments everywhere I go!",
      avatar:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68935d2912795d5a43a13801_Ellipse%202%20(1).png",
    },
    {
      id: 3,
      name: "Jackson Lee",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68a09ff49bd5ca0f002e9160_testimonial-3.png",
      rating: 5,
      text: "Stylish, comfortable, and durable! These shoes make every step feel premium. I can’t imagine going back to my old ones!",
      avatar:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/68a09cad8bbd3e84a18dc902_6f59301a62fbf9bc224efbfdc89a3d0a2e0790a4-p-500.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
     
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-4xl font-extrabold">What People Says</h2>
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
        className="flex gap-8 overflow-x-auto scroll-smooth scrollbar-hide"
      >
        {reviews.map((r) => (
          <div
            key={r.id}
            className="flex-shrink-0 w-[550px] bg-white border rounded-2xl shadow-sm hover:shadow-md transition duration-300 flex"
          >
           
            <div className="w-1/2 overflow-hidden rounded-l-2xl">
              <img
                src={r.image}
                alt={r.name}
                className="w-full h-full object-cover"
              />
            </div>

           
            <div className="w-1/2 p-6 flex flex-col justify-between">
              <p className="text-lg text-gray-800 italic mb-6">“{r.text}”</p>
              <div className="flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{r.name}</h4>
                  <div className="flex text-yellow-500">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className="fill-yellow-500 text-yellow-500"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
