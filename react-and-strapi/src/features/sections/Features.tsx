import React from "react";
import { Recycle, BadgeCheck, Truck, Globe2 } from "lucide-react";

const Features: React.FC = () => {
  const features = [
    {
      icon: <Recycle size={40} />,
      title: "Sustainable Materials",
      text: "We believe great style shouldn’t come at the planet’s expense.",
    },
    {
      icon: <BadgeCheck size={40} />,
      title: "Warranty Included",
      text: "Every pair comes with a hassle-free 6-month warranty.",
    },
    {
      icon: <Truck size={40} />,
      title: "Delivery & Shipping",
      text: "Your shoes will be dispatched within 1–2 business days.",
    },
    {
      icon: <Globe2 size={40} />,
      title: "Eco-Friendly Fabrics",
      text: "Crafted with sustainability in mind, our shoes feature eco-friendly fabrics.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {features.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-gray-800 transition-colors duration-300"
          >
            <div className="mb-4">{item.icon}</div>
            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm max-w-xs">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
