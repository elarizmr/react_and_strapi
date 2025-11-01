import React from "react";
import { Star } from "lucide-react";

const NewArrivals: React.FC = () => {
  const products = [
    {
      id: 1,
      name: "Orinzo Running Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/689266bef1c36b117d2613a0_image%20(6).png",
      price: 400,
      oldPrice: 420,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Kixen Loafers",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68926744f482c2cb2d36317c_image%20(7).png",
      price: 430,
      oldPrice: 490,
      rating: 4.5,
    },
    {
      id: 3,
      name: "Cavora High Neck",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/689266782aad5ecba3a6bd3b_image%20(5).png",
      price: 320,
      oldPrice: 340,
      rating: 4.5,
    },
    {
      id: 4,
      name: "Formal Rovik Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/6892663a641afcc78be81df2_image%20(4).png",
      price: 530,
      oldPrice: 550,
      rating: 4.2,
    },
    {
      id: 5,
      name: "Zunk Sports Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/689262f1a93361c871877453_image%20(3).png",
      price: 320,
      oldPrice: 340,
      rating: 4.3,
    },
    {
      id: 6,
      name: "Strideon Boot",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68926242b7c4f1a30b7667bf_image%20(2).png",
      price: 400,
      oldPrice: 450,
      rating: 4.2,
    },
    {
      id: 7,
      name: "Thrivo Oxford Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/6892617fb57614fecfd4463c_image%20(1).png",
      price: 400,
      oldPrice: 450,
      rating: 4.2,
    },
    {
      id: 8,
      name: "Stride Sneakers",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/6892607b7cd6a58d010644a0_image.png",
      price: 435,
      oldPrice: 450,
      rating: 4.3,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
      <h2 className="text-4xl font-extrabold text-center mb-12">
        New Arrivals
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl overflow-hidden transition-all duration-300 group"
          >
            
            <div className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            
            <div className="p-5">
              <div className="flex items-center gap-1 mb-2 text-sm text-gray-700">
                <Star size={16} className="text-yellow-500 fill-yellow-500" />
                <span>({product.rating})</span>
              </div>

              <h3 className="text-lg font-bold text-black mb-1">
                {product.name}
              </h3>

              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">
                  ${product.price.toFixed(2)} USD
                </span>
                <span className="text-gray-400 line-through text-sm">
                  ${product.oldPrice.toFixed(2)} USD
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
