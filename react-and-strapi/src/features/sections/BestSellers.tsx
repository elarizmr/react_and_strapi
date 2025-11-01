import React from "react";
import { Star } from "lucide-react";

const BestSellers: React.FC = () => {
  const products = [
    {
      id: 1,
      name: "Eclipse Sneakers",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a0368f03f08bf146a04fde_eclipse.png",
      price: 430,
      oldPrice: 450,
      rating: 4.3,
    },
    {
      id: 2,
      name: "Grvity Oxford Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a036160123c0be15af5bb7_oxford-2.png",
      price: 400,
      oldPrice: 420,
      rating: 4.3,
    },
    {
      id: 3,
      name: "Flexora Boot",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a036b612965524103dc627_f-boot.png",
      price: 520,
      oldPrice: 530,
      rating: 4.1,
    },
    {
      id: 4,
      name: "Boltrek Sports Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a0370a1a953b87bd54b59d_shoe-2.png",
      price: 320,
      oldPrice: 350,
      rating: 4.3,
    },
    {
      id: 5,
      name: "Formal Movo Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a037b8ebc8cd2d4b3a6578_formal-movo.png",
      price: 430,
      oldPrice: 440,
      rating: 4.1,
    },
    {
      id: 6,
      name: "Flexora High Neck",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a03805667e031c13a3e7cc_f-hight-neck.png",
      price: 460,
      oldPrice: 480,
      rating: 4.2,
    },
    {
      id: 7,
      name: "Runx Running Shoe",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a0385b89e3d0f08c4744e7_running-2.png",
      price: 460,
      oldPrice: 480,
      rating: 4.4,
    },
    {
      id: 8,
      name: "Yono Loafers",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68a03981177dc57b2dcc9112_loafer-2.png",
      price: 510,
      oldPrice: 520,
      rating: 4.5,
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
      <h2 className="text-4xl font-extrabold text-center mb-12">
        Best Sellers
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

export default BestSellers;
