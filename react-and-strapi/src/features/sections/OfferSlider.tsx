import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const OfferSlider: React.FC = () => {
  const offers = [
    {
      id: 1,
      label: "Weekend Offer",
      title: "10% OFF!",
      desc: "Refined Classics! Imported From USA",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6c65381608ffd59aca70_Offer-Frame-one.png",
    },
    {
      id: 2,
      label: "Limited Deal",
      title: "30% OFF!",
      desc: "Exclusive Summer Sneakers Collection",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6c65aacca81a46e142c0_Offer-Frame-two.png",
    },
    {
      id: 3,
      label: "Today Only",
      title: "15% OFF!",
      desc: "Imported Formal Styles for Modern Gentlemen",
      image:
        "https://cdn.prod.website-files.com/6890fbf29f28b7089b169c21/689f6c65b2cc4aa2b920c790_Offer-Frame-three.png",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-16">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        spaceBetween={30}
        className="rounded-3xl overflow-hidden"
      >
        {offers.map((offer) => (
          <SwiperSlide key={offer.id}>
            <div className="relative w-full h-[450px] flex items-center overflow-hidden rounded-3xl">
              
              <img
                src={offer.image}
                alt={offer.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              
              <div className="absolute inset-0 bg-black/40" />

             
              <div className="relative z-10 max-w-xl ml-10 text-white">
                <span className="bg-white text-black px-3 py-1 rounded-md text-sm font-semibold inline-block mb-4">
                  {offer.label}
                </span>
                <h2 className="text-6xl font-extrabold mb-3">{offer.title}</h2>
                <p className="text-lg font-medium">{offer.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default OfferSlider;
