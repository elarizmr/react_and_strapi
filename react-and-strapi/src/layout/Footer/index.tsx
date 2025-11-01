import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-gray-800">
        
        <div>
          <h3 className="text-lg font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2 text-gray-600">
            <li>Home</li>
            <li>About Us</li>
            <li>Categories</li>
            <li>Shop</li>
            <li>Articles</li>
            <li>Contact</li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-gray-600">
            <li>Sneakers</li>
            <li>Boots</li>
            <li>Formal</li>
            <li>Running</li>
            <li>Oxford</li>
            <li>Sports Shoe</li>
          </ul>
        </div>

        
        <div>
          <h3 className="text-lg font-semibold mb-4">Utility Pages</h3>
          <ul className="space-y-2 text-gray-600">
            <li>Style Guide</li>
            <li>Licences</li>
            <li>Changelog</li>
            <li>Password Protected</li>
            <li>404 page</li>
          </ul>
        </div>

       
        <div>
          <h3 className="text-lg font-semibold mb-4">Our Locations</h3>
          <div className="space-y-6 text-gray-600">
            <div>
              <p className="font-semibold text-gray-900">NJ Store Location</p>
              <p>
                56757 Dream Avenue,
                <br />
                Garden City, 234564
                <br />
                New Jersey, USA
              </p>
              <p className="mt-2">snikei@gmail.com</p>
              <p className="font-medium">(345) 123 456 5368</p>
            </div>

            <div>
              <p className="font-semibold text-gray-900">NY Store Location</p>
              <p>
                12273 Dream Avenue,
                <br />
                Bronx, 123456
                <br />
                New York, USA
              </p>
              <p className="mt-2">snikei@gmail.com</p>
              <p className="font-medium">(313) 123 456 8888</p>
            </div>
          </div>
        </div>
      </div>

      
      <div className="border-t text-sm text-gray-500 py-6 px-6 md:px-10 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <p>
            Design by{" "}
            <a
              href="#"
              className="underline hover:text-black font-medium"
            >
              Meta Flow
            </a>
          </p>
          <span className="mx-2">|</span>
          <p>
            Powered by{" "}
            <a
              href="#"
              className="underline hover:text-black font-medium"
            >
              Webflow
            </a>
          </p>
        </div>

        <p className="mt-4 md:mt-0 text-gray-600 text-center">
          Copyright © Snikei. All Rights Reserved
        </p>

        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-black">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-black">
            Terms and Conditions
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
