import React, { useState, useEffect } from "react";
import { Star, ChevronDown, ChevronUp } from "lucide-react";

const Shop: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>("categories");
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const [products, setProducts] = useState<any[]>([]);
  const [categoriesList, setCategoriesList] = useState<string[]>(["All Products"]);
  const [colorsList, setColorsList] = useState<string[]>(["All Colors"]);
  const [priceRangesList, setPriceRangesList] = useState<string[]>(["All Prices"]);
  const [selectedColor, setSelectedColor] = useState("All Colors");
  const [selectedPriceRange, setSelectedPriceRange] = useState("All Prices");
  const [loading, setLoading] = useState(true);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:1337/api/products?populate=*");
        const data = await res.json();
        console.log("Strapi Data:", data);
        setProducts(data.data || []);
      } catch (error) {
        console.error(" Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch("http://localhost:1337/api/categories");
        const data = await res.json();
        const names = (data?.data || []).map((c: any) => c?.name).filter(Boolean);
        setCategoriesList(["All Products", ...names]);
      } catch (err) {
        console.warn("Could not load categories, using defaults", err);
      }
    };

    fetchCategories();
  }, []);

  
  useEffect(() => {
    const fetchColors = async () => {
      try {
        const res = await fetch("http://localhost:1337/api/colors");
        const data = await res.json();
        const names = (data?.data || []).map((c: any) => c?.name).filter(Boolean);
        setColorsList(["All Colors", ...names]);
      } catch (err) {
        console.warn("Could not load colors", err);
      }
    };

    const fetchPriceRanges = async () => {
      try {
        const res = await fetch("http://localhost:1337/api/price-ranges");
        const data = await res.json();
        const labels = (data?.data || []).map((p: any) => p?.label).filter(Boolean);
        setPriceRangesList(["All Prices", ...labels]);
      } catch (err) {
        console.warn("Could not load price ranges", err);
      }
    };

    fetchColors();
    fetchPriceRanges();
  }, []);


  useEffect(() => {
    console.log("Filters:", { selectedCategory, selectedColor, selectedPriceRange });
  }, [selectedCategory, selectedColor, selectedPriceRange]);


  const displayedProducts = products.filter((item) => {
    const prod = item || {};

   
    if (selectedCategory && selectedCategory !== "All Products") {
      if (prod?.category?.name !== selectedCategory) return false;
    }

   
    if (selectedColor && selectedColor !== "All Colors") {
      const prodColor = (prod?.color?.name || "").toString().trim().toLowerCase();
      if (prodColor !== selectedColor.toString().trim().toLowerCase()) return false;
    }

    
    if (selectedPriceRange && selectedPriceRange !== "All Prices") {
      const prodRange = (prod?.price_range?.label || "").toString().trim().toLowerCase();
      if (prodRange !== selectedPriceRange.toString().trim().toLowerCase()) return false;
    }

    return true;
  });

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-10 py-20">
      <h2 className="text-5xl md:text-6xl font-extrabold text-center mb-16">
        Explore Our Shop
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
       
        <aside className="md:col-span-1 flex flex-col gap-4">
         
          <div className="border rounded-lg bg-white px-4 py-3">
            <button
              onClick={() => toggleSection("categories")}
              className="w-full text-left font-semibold flex justify-between items-center"
            >
              Categories
              {openSection === "categories" ? (
                <ChevronUp size={18} className="text-gray-500" />
              ) : (
                <ChevronDown size={18} className="text-gray-500" />
              )}
            </button>

            {openSection === "categories" && (
              <div className="mt-4 space-y-2">
                {categoriesList.map((item) => (
                  <label
                    key={item}
                    className="flex items-center justify-between py-1 text-sm"
                  >
                    <span>{item}</span>
                    <input
                      type="radio"
                      name="category"
                      value={item}
                      checked={selectedCategory === item}
                      onChange={() => setSelectedCategory(item)}
                      className="accent-black"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>

          
          <div className="border rounded-lg bg-white px-4 py-3">
            <button
              onClick={() => toggleSection("price")}
              className="w-full text-left font-semibold flex justify-between items-center"
            >
              Price Ranges
              {openSection === "price" ? (
                <ChevronUp size={18} className="text-gray-500" />
              ) : (
                <ChevronDown size={18} className="text-gray-500" />
              )}
            </button>

            {openSection === "price" && (
              <div className="mt-4 space-y-2">
                {priceRangesList.map((range) => (
                  <label
                    key={range}
                    className="flex items-center justify-between py-1 text-sm"
                  >
                    <span>{range}</span>
                    <input
                      type="radio"
                      name="price"
                      value={range}
                      checked={selectedPriceRange === range}
                      onChange={() => setSelectedPriceRange(range)}
                      className="accent-black"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>

          
          <div className="border rounded-lg bg-white px-4 py-3">
            <button
              onClick={() => toggleSection("color")}
              className="w-full text-left font-semibold flex justify-between items-center"
            >
              Color
              {openSection === "color" ? (
                <ChevronUp size={18} className="text-gray-500" />
              ) : (
                <ChevronDown size={18} className="text-gray-500" />
              )}
            </button>

            {openSection === "color" && (
              <div className="mt-4 space-y-2">
                {colorsList.map((col) => (
                  <label
                    key={col}
                    className="flex items-center justify-between py-1 text-sm"
                  >
                    <span>{col}</span>
                    <input
                      type="radio"
                      name="color"
                      value={col}
                      checked={selectedColor === col}
                      onChange={() => setSelectedColor(col)}
                      className="accent-black"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </aside>

      
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProducts.map((item) => {
            
            const product = item || {};

           
            const imageUrl = product?.image?.url
              ? `http://localhost:1337${product.image.url}`
              : product?.image?.formats?.thumbnail?.url
              ? `http://localhost:1337${product.image.formats.thumbnail.url}`
              : "https://via.placeholder.com/300";

            const name = product?.name || "Unnamed Product";
            const price = product?.price ?? 0;
            const oldPrice = product?.oldprice ?? price + 10;
            const rating = product?.rating ?? 0;

           

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1"
              >
                <div className="overflow-hidden">
                  <img
                    src={imageUrl}
                    alt={name}
                    className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-900">
                    {name}
                  </h3>

                  <p className="text-xs text-gray-500">
                    
                  </p>

                  <div className="flex items-center gap-2 mt-1">
                    <Star size={14} className="text-orange-500" />
                    <span className="text-sm text-gray-600">({rating})</span>
                  </div>
                  <div className="mt-2">
                    <p className="text-lg font-semibold">${price}.00 USD</p>
                    <p className="text-sm text-gray-400 line-through">
                      ${oldPrice}.00 USD
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Shop;
