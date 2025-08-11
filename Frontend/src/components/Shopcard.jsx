import React from "react";
import { FiArrowRight } from "react-icons/fi";

const ShopCard = () => {
  return (
    <div className="w-full md:w-1/2 xl:w-1/4 mb-4 md:mb-4 xl:mb-0 box-border">
      <a href="" className="block text-gray-900 no-underline">
        <div className="min-h-[132px] py-1 flex items-center bg-gray-100">
          <div className="w-1/2 xl:w-5/12 pr-0">
            <img
              className="w-full h-auto"
              src="/public/images/shopcardimg.png"
              alt="Image Description"
            />
          </div>
          <div className="w-1/2 xl:w-7/12">
            <div className="mb-2 pb-1 text-[20px] font-light tracking-tight leading-[23px]">
              <div>CATCH BIG</div>
              <div className="flex gap-2">
                <p className="font-bold">DEAL</p>
                <p> ON THE</p>
              </div>
              <div>CAMERAS</div>
            </div>
            <div className="text-gray-900 font-bold text-[15px] flex items-center cursor-pointer">
              Shop now
              <span className="ml-1 inline-flex">
                <FiArrowRight />
              </span>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};

export default ShopCard;
