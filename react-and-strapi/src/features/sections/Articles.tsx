import React from "react";

const Articles: React.FC = () => {
  const posts = [
    {
      id: 1,
      title: "Budget Travel: Exploring the World Affordably",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68936f69d26c6e5db9cc1769_image%20(21).png",
      category: "Entertainment",
      date: "April 20, 2025",
    },
    {
      id: 2,
      title: "Improving Sleep Hygiene for Better Rest",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68aadb260f8df4cb22ccfd94_image.png",
      category: "Technology",
      date: "May 1, 2025",
    },
    {
      id: 3,
      title: "Top 10 Rendering Software for Stunning Visuals",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/68936ff678d0bc75fa61f4b1_image%20(23).png",
      category: "Social Issues",
      date: "June 12, 2025",
    },
    {
      id: 4,
      title: "10 must-have wardrobe staples every fashion Lover",
      image:
        "https://cdn.prod.website-files.com/689251469afed457b38b7028/6893702aa38c9ed97b708268_image%20(24).png",
      category: "Fashion Guide",
      date: "July 7, 2025",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
      <h2 className="text-4xl font-extrabold text-center mb-12">
        Articles & Resources
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {posts.map((post) => (
          <div
            key={post.id}
            className="group cursor-pointer rounded-2xl overflow-hidden  transition-all duration-300"
          >
            
            <div className="overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

           
            <div className="p-5">
              <div className="text-sm text-gray-500 mb-2">
                {post.category} <span className="mx-2">•</span> {post.date}
              </div>
              <h3 className="text-lg font-bold text-black leading-snug transition">
                {post.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Articles;
