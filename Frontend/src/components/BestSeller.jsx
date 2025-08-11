import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FiRepeat } from "react-icons/fi";
import { AiOutlineHeart } from "react-icons/ai";

const products = [
  {
    id: 1,
    category: "Tablets",
    title: "Tablet Air 3 WiFi 64GB Gold",
    price: "$629.00",
    image: "/images/laptop.jpg",
  },
  {
    id: 2,
    category: "Laptops & Computers",
    title: "Tablet White EliteBook Revolve 810 G2",
    price: "$1,299.00",
    image: "/images/laptop.jpg",
  },
  {
    id: 3,
    category: "Accessories",
    title: "Pendrive USB 3.0 Flash 64 GB",
    price: "$110.00",
    image: "/images/laptop.jpg",
  },
  {
    id: 4,
    category: "Headphones",
    title: "White Solo 2 Wireless",
    price: "$110.00",
    image: "/images/laptop.jpg",
  },
   {
    id: 1,
    category: "Tablets",
    title: "Tablet Air 3 WiFi 64GB Gold",
    price: "$629.00",
    image: "/images/laptop.jpg",
  },
  {
    id: 2,
    category: "Laptops & Computers",
    title: "Tablet White EliteBook Revolve 810 G2",
    price: "$1,299.00",
    image: "/images/laptop.jpg",
  },
  {
    id: 3,
    category: "Accessories",
    title: "Pendrive USB 3.0 Flash 64 GB",
    price: "$110.00",
    image: "/images/laptop.jpg",
  },
  {
    id: 4,
    category: "Headphones",
    title: "White Solo 2 Wireless",
    price: "$110.00",
    image: "/images/laptop.jpg",
  },
];

export default function Bestsellers() {
  const tabs = [
    "Top 20",
    "Phones & Tablets",
    "Laptops & Computers",
    "Video Cameras",
  ];
  const [activeTab, setActiveTab] = useState("Top 20");

  return (
    <div className="pt-26">
      {/* Header Tabs */}
      <div className="bg-white mb-4 border-b pb-5 border-gray-300">
        <div className="flex flex-wrap md:flex-nowrap justify-between">
          <h3 className="text-xl font-bold mb-2 md:mb-0">Bestsellers</h3>
          <ul className="flex space-x-3 overflow-auto text-sm">
            {tabs.map((tab) => (
              <li key={tab}>
                <button
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1 rounded-full transition-all duration-200 border ${
                    activeTab === tab
                      ? "border-yellow-500 text-gray-900 font-bold"
                      : "border-gray-300 text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {tab}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Internal CSS for 3D Hover */}
      <style>{`
        .card-3d {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          transform-style: preserve-3d;
        }
        .card-3d:hover {
          transform: rotateY(8deg) rotateX(4deg) scale(1.05);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
        }
      `}</style>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-md flex flex-col hover:shadow-lg transition card-3d"
          >
            <div className="p-4 flex-grow flex flex-col">
              <p className="text-xs text-gray-500 mb-2">{p.category}</p>
              <h3 className="text-blue-600 font-bold text-sm mb-2">
                {p.title}
              </h3>
              <img
                src={p.image}
                alt={p.title}
                className="mx-auto max-w-[150px] mb-4"
              />
              <div className="flex items-center justify-between mt-auto">
                <span className="text-gray-900 font-semibold">{p.price}</span>
                <button className="bg-yellow-400 text-white p-2 rounded-full hover:translate-y-[-4px] hover:shadow transform transition">
                  <FaShoppingCart className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="border-t pt-2 flex justify-between text-gray-500 text-xs px-4 pb-4">
              <button className="flex items-center space-x-1 hover:text-gray-700">
                <FiRepeat className="w-4 h-4" />
                <span>Compare</span>
              </button>
              <button className="flex items-center space-x-1 hover:text-gray-700">
                <AiOutlineHeart className="w-4 h-4" />
                <span>Add to Wishlist</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
