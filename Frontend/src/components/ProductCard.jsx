import React from "react";
import { FiShoppingCart, FiHeart } from "react-icons/fi";
import { BiGitCompare } from "react-icons/bi";

const ProductCard = () => {
  return (
    <div className="hover:shadow-lg transition-shadow duration-300 ease-in-out">
      <li className="w-[250px] h-[390px] flex flex-col relative m-0 p-0 border border-gray-200 rounded-lg shadow-md bg-white text-gray-800 hover">
        <div className="flex flex-col h-full p-4">
          {/* Category */}
          <div className="mb-1">
            <a href="#" className="text-gray-400 text-xs hover:underline">
              Speakers
            </a>
          </div>

          {/* Product Title */}
          <h5 className="mb-2 font-semibold text-blue-800 text-sm leading-snug">
            <a href="#">Wireless Audio System Multiroom 360 degree Full...</a>
          </h5>

          {/* Product Image */}
          <div className="mb-3 text-center flex-grow">
            <a href="#">
              <img
                src="https://transvelo.github.io/electro-html/2.0/assets/img/212X200/img1.jpg"
                alt="Wireless Audio System"
                className="mx-auto max-w-full h-auto"
              />
            </a>
          </div>

          {/* Price & Add to Cart */}
          <div className="flex justify-between items-center mb-2">
            <div className="text-gray-900 font-bold text-base">$685,00</div>
            <div>
              <a
                href="#"
                className="bg-yellow-400 text-white p-2 rounded-full shadow-md flex items-center justify-center hover:scale-105 transition-transform"
              >
                <FiShoppingCart size={18} />
              </a>
            </div>
          </div>

          {/* Always-visible Icons */}
          <div className="flex justify-between items-center text-gray-500 text-xs border-t pt-2 mt-2">
            <a href="#" className="flex items-center gap-1 hover:text-gray-700">
              <BiGitCompare size={14} /> Compare
            </a>
            <a href="#" className="flex items-center gap-1 hover:text-gray-700">
              <FiHeart size={14} /> Add to Wishlist
            </a>
          </div>
        </div>
      </li>
    </div>
  );
};

export default ProductCard;
