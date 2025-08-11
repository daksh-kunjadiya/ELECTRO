import React, { useState, useEffect } from "react";
import { FaChevronRight } from "react-icons/fa";

const Sidebar = ({ isOpen, closeSidebar }) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true); // mount sidebar immediately
      // delay setting visible to trigger transition
      const showTimeout = setTimeout(() => setVisible(true), 20);
      return () => clearTimeout(showTimeout);
    } else {
      setVisible(false); // start fade out immediately
      // after animation duration, unmount sidebar
      const hideTimeout = setTimeout(() => setShouldRender(false), 500);
      return () => clearTimeout(hideTimeout);
    }
  }, [isOpen]);

  if (!shouldRender) return null;

  const openClasses = "opacity-100 translate-x-0 pointer-events-auto";
  const closeClasses = "opacity-0 -translate-x-full pointer-events-none";

  return (
    <aside
      className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl overflow-y-auto z-50 transform transition duration-500 ease-in-out ${
        visible ? openClasses : closeClasses
      }`}
    >
      <div className="absolute top-4 right-4 z-20">
        <button
          onClick={closeSidebar}
          aria-label="Close sidebar"
          className="text-2xl font-bold text-gray-500"
        >
          ×
        </button>
      </div>

      <div className="p-6 pt-12">
        <div className="py-4 mb-6">
          <img src="/images/logo.svg" alt="Logo" />
        </div>

        <ul className="mb-6 space-y-3 font-semibold text-gray-900">
          {["Value of the Day", "Top 100 Offers", "New Arrivals"].map((item) => (
            <li key={item} className="cursor-pointer hover:text-yellow-500">
              {item}
            </li>
          ))}
        </ul>

        <ul className="space-y-2 font-semibold text-gray-800">
          {[
            "Computers & Accessories",
            "Cameras, Audio & Video",
            "Mobiles & Tablets",
            "Movies, Music & Video",
            "TV & Audio",
            "Watches & Eyewear",
            "Car, Motorbike & Industrial",
            "Accessories",
          ].map((menu) => (
            <li key={menu}>
              <button
                className="w-full text-left flex justify-between items-center hover:text-yellow-500 focus:outline-none"
              >
                {menu}
                <FaChevronRight className="ml-2 text-gray-400" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
