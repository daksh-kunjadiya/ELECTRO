// src/components/ProductGrid.jsx
import React, { useState } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FiRepeat } from "react-icons/fi";
import { AiOutlineHeart } from "react-icons/ai";

const productsLeft = [
  {
    category: "Speakers",
    title: "Wireless Audio System Multiroom 360 degree Full base audio",
    img: "/images/product2.jpg",
    price: "$685,00",
  },
  {
    category: "Speakers",
    title: "Tablet White EliteBook Revolve 810 G2",
    img: "/images/product2.jpg",
    price: "$685,00",
  },
  {
    category: "Speakers",
    title: "Wireless Audio System Multiroom 360 degree Full base audio",
    img: "/images/product2.jpg",
    price: "$685,00",
  },
  {
    category: "Speakers",
    title: "GameConsole Destiny Special Edition",
    img: "/images/product2.jpg",
    price: "$685,00",
  },
];

const productsRight = [...productsLeft];

export default function Product() {
  const tabs = [
    "Best Deals",
    "TV & Video",
    "Cameras",
    "Audio",
    "Smartphones",
    "GPS & Navi",
    "Computers",
    "Portable Audio",
    "Accessories",
  ];

  const [activeTab, setActiveTab] = useState("Cameras");

  const renderProductCard = (p, i) => (
    <div
      key={i}
      className="bg-white rounded-lg shadow-md flex flex-col hover:shadow-lg transition card-3d"
    >
      <div className="p-4 flex-grow flex flex-col">
        <p className="text-xs text-gray-500 mb-2">{p.category}</p>
        <h3 className="text-blue-600 font-bold text-sm mb-2">{p.title}</h3>
        <img
          src={p.img}
          alt={p.title}
          className="w-full h-auto object-contain mb-4"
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
  );

  return (
    <>
     <div className="bg-white mb-10">
  <div className="container mx-auto px-4">
    <ul className="flex overflow-x-auto lg:flex-wrap lg:justify-center gap-8">
      {tabs.map((tab) => (
        <li key={tab} className="flex-shrink-0">
          <button
            onClick={() => setActiveTab(tab)}
            className={`relative pb-2 transition-all duration-200 ${
              activeTab === tab
                ? "font-bold text-gray-900 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-full after:bg-yellow-400"
                : "text-gray-700 hover:text-gray-900"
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

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left products */}
        <div className="grid grid-cols-2 gap-6">
          {productsLeft.map(renderProductCard)}
        </div>

        {/* Middle featured product */}
        <div className="bg-white rounded-lg shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition">
          <div>
            <p className="text-xs text-gray-500 mb-2">Game Consoles</p>
            <h3 className="text-blue-600 font-bold text-lg">
              Game Console Controller + USB 3.0 Cable
            </h3>
          </div>
          <img
            src="/images/product3.jpg"
            alt="controller"
            className="mx-auto my-4 object-contain"
          />
          <div className="flex justify-center space-x-2 mb-4">
            <img src="/images/img1.jpg" alt="" className="w-14 border" />
            <img src="/images/img2.jpg" alt="" className="w-14 border" />
            <img src="/images/img3.jpg" alt="" className="w-14 border" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-900 font-semibold">$685,00</span>
            <button className="bg-yellow-400 text-white px-4 py-2 rounded-full flex items-center gap-2 hover:translate-y-[-4px] hover:shadow transform transition">
              <FaShoppingCart />
              Add to Cart
            </button>
          </div>
          <div className="border-t pt-2 mt-4 flex justify-between text-gray-500 text-xs">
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

        {/* Right products */}
        <div className="grid grid-cols-2 gap-6">
          {productsRight.map(renderProductCard)}
        </div>
      </div>
    </>
  );
}
