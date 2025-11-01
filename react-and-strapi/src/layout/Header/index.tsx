import React from "react";
import { Search, ShoppingBag, User } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <header className="w-full fixed top-0 left-0 z-50  border-t-4 border-black bg-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-8">

       
        <div className="flex items-center">
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-wide text-black hover:text-gray-800 transition"
          >
            SNIKEI
          </Link>
        </div>

        
        <nav>
          <ul className="hidden md:flex items-center gap-10 text-base font-medium text-black">
            <li>
              <Link to="/categories" className="hover:text-gray-500 transition">
                Categories
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-gray-500 transition">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-gray-500 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-gray-500 transition">
                Blog
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gray-500 transition">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

       
        <div className="flex items-center gap-6 text-black">
          <button aria-label="Search">
            <Search size={22} className="hover:text-gray-500 transition" />
          </button>

          <button aria-label="Cart" className="relative">
            <ShoppingBag
              size={22}
              className="hover:text-gray-500 transition"
            />
            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
              0
            </span>
          </button>

          <button aria-label="User">
            <User size={22} className="hover:text-gray-500 transition" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
