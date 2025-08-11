import React, { useState } from "react";
import { FaMapMarkerAlt, FaTruck, FaDollarSign, FaUser } from "react-icons/fa";

const Topbar = ({ onAuthOpen }) => {
  const [isLanguageOpen, setLanguageOpen] = useState(false);

  return (
    <div className="u-header-topbar py-2 hidden xl:block border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          {/* Left Section */}
          <div className="topbar-left">
            <span className="text-gray-700 text-sm hover:text-gray-900 font-normal cursor-default">
              Welcome to Worldwide Electronics Store
            </span>
          </div>

          {/* Right Section */}
          <div className="topbar-right ml-auto">
            <ul className="flex list-none mb-0 space-x-4 text-sm">
              {/* Store Locator */}
              <li className="flex items-center border-l border-gray-300 pl-4">
                <a
                  href="../home/contact-v2.html"
                  className="flex items-center text-gray-700 hover:text-gray-900"
                >
                  <FaMapMarkerAlt className="mr-1" /> Store Locator
                </a>
              </li>

              {/* Track Your Order */}
              <li className="flex items-center border-l border-gray-300 pl-4">
                <a
                  href="../shop/track-your-order.html"
                  className="flex items-center text-gray-700 hover:text-gray-900"
                >
                  <FaTruck className="mr-1" /> Track Your Order
                </a>
              </li>

              {/* Language Dropdown */}
              <li className="relative flex items-center border-l border-gray-300 pl-4">
                <button
                  type="button"
                  onClick={() => setLanguageOpen(!isLanguageOpen)}
                  className="flex items-center text-gray-700 hover:text-gray-900 font-normal"
                  aria-haspopup="true"
                  aria-expanded={isLanguageOpen}
                >
                  <FaDollarSign className="mr-1" /> Dollar (US)
                </button>

                {isLanguageOpen && (
                  <div className="absolute top-full left-0 mt-1 w-40 bg-white border rounded shadow-lg z-50">
                    <button
                      type="button"
                      onClick={() => setLanguageOpen(false)}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLanguageOpen(false)}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      Hindi
                    </button>
                    <button
                      type="button"
                      onClick={() => setLanguageOpen(false)}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      Gujarati
                    </button>
                  </div>
                )}
              </li>

              {/* Register / Sign in */}
              <li className="flex items-center border-l border-gray-300 pl-4">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onAuthOpen();
                  }}
                  className="flex items-center text-gray-700 hover:text-gray-900 font-normal cursor-pointer"
                >
                  <FaUser className="mr-1" /> Register{" "}
                  <span className="mx-1 text-gray-400">or</span> Sign in
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
