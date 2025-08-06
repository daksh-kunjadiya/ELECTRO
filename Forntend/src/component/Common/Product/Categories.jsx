import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleRight } from "@fortawesome/free-solid-svg-icons";

const Categories = () => {
  return (
    <div className="min-h-[132px] py-1 flex items-center bg-gray-100 rounded-lg shadow-sm overflow-hidden">
      {/* Left Image Section */}
      <div className="w-1/2 pr-0">
        <img
          src="/img/img2.png"
          alt="Camera"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Right Text Section */}
      <div className="w-1/2 pl-4">
        <div className="mb-2 pb-1 text-[18px] font-light tracking-tight leading-[1.3]">
          CATCH BIG <strong>DEALS</strong> ON THE CAMERAS
        </div>
        <button className="text-gray-900 font-bold text-[15px] flex items-center gap-1 hover:text-yellow-600 transition-colors">
          Shop now
          <FontAwesomeIcon
            icon={faCircleRight}
            className="text-yellow-400 ml-1"
          />
        </button>
      </div>
    </div>
  );
};

export default Categories;
