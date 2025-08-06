import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faBagShopping,
  faMagnifyingGlass,
  faAngleDown,
  faXmark,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const dropdownRef = useRef(null);

  const categories = ["Mockups", "Templates", "Design", "Logos"];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-md transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <img src="./public/img/logo.svg" alt="" />
          <FontAwesomeIcon
            icon={faXmark}
            className="text-xl cursor-pointer text-gray-600"
            onClick={() => setSidebarOpen(false)}
          />
        </div>
        <ul className="px-4 py-4 text-gray-700 space-y-3">
          <li className="hover:cursor-pointer">Home</li>
          <li className="hover:cursor-pointer">Shop</li>
          <li className="hover:cursor-pointer">About</li>
          <li className="hover:cursor-pointer">Contact</li>
        </ul>
      </div>

      {/* Header */}
      <header className="w-full bg-white shadow-sm px-4 py-3 md:py-4 z-30 relative">
        <div className="flex items-center justify-between max-w-screen-xl mx-auto">
          {/* Logo + Mobile Menu */}
          <div className="flex items-center gap-4">
            <img
              src="/img/logo.svg"
              alt="Logo"
              className="h-8 sm:h-10 object-contain"
            />
            <FontAwesomeIcon
              icon={faBars}
              className="text-2xl cursor-pointer text-gray-800 md:hidden"
              onClick={() => setSidebarOpen(true)}
            />
          </div>

          {/* Search Bar (Desktop) */}
          <div
            className="flex-1 mx-4 hidden md:block relative"
            ref={dropdownRef}
          >
            <form className="flex border border-yellow-400 rounded-full overflow-hidden shadow-sm h-10 text-sm">
              {/* Dropdown Button */}
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="px-3 h-full text-sm font-medium bg-white text-gray-800 flex items-center whitespace-nowrap"
              >
                {selectedCategory}
                <FontAwesomeIcon icon={faAngleDown} className="ml-2" />
              </button>

              {/* Input */}
              <input
                type="search"
                placeholder="Search for Products"
                className="flex-1 px-3 h-full text-sm focus:outline-none"
                required
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="px-4 bg-yellow-400 hover:bg-yellow-300 transition text-black"
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} />
              </button>
            </form>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-full left-0 mt-1 z-50 bg-white border border-gray-200 rounded shadow-md w-48">
                <ul className="py-1 text-sm text-gray-700">
                  {categories.map((item) => (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(item);
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Header Icons */}
          <div className="flex items-center gap-4 text-gray-800 text-lg">
            <FontAwesomeIcon icon={faHeart} className="cursor-pointer" />
            <FontAwesomeIcon icon={faBagShopping} className="cursor-pointer" />
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="block md:hidden mt-3 px-2">
          <form className="flex border border-yellow-400 rounded-full overflow-hidden shadow-sm h-10 text-sm">
            <input
              type="search"
              placeholder="Search products..."
              className="flex-1 px-3 h-full focus:outline-none"
              required
            />
            <button
              type="submit"
              className="px-4 bg-yellow-400 hover:bg-yellow-300 transition text-black"
            >
              <FontAwesomeIcon icon={faMagnifyingGlass} />
            </button>
          </form>
        </div>
      </header>
    </>
  );
};

export default Header;
