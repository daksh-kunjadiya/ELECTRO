import React from "react";
import { FaArrowRight } from "react-icons/fa";

const DealsSection = () => {
  const deals = [
    {
      img: "https://transvelo.github.io/electro-html/2.0/assets/img/190X150/img1.png",
      text: "CATCH BIG DEALS ON THE CAMERAS",
      link: "/shop/shop.html",
    },
    {
      img: "https://transvelo.github.io/electro-html/2.0/assets/img/190X150/img2.jpg",
      text: "CATCH BIG DEALS ON THE CAMERAS",
      link: "/shop/shop.html",
    },
    {
      img: "https://transvelo.github.io/electro-html/2.0/assets/img/190X150/img3.jpg",
      text: "CATCH BIG DEALS ON THE CAMERAS",
      link: "/shop/shop.html",
    },
    {
      img: "https://transvelo.github.io/electro-html/2.0/assets/img/190X150/img4.png",
      text: "CATCH BIG DEALS ON THE CAMERAS",
      link: "/shop/shop.html",
    },
  ];

  return (
    <div className="mb-5 mx-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {deals.map((deal, idx) => (
          <a key={idx} href={deal.link} className="block text-gray-900">
            <div className="min-h-[132px] py-1 flex bg-gray-100 items-center">
              <div className="w-1/2 pr-0">
                <img className="w-full h-auto" src={deal.img} alt="Deal" />
              </div>
              <div className="w-1/2 pl-2">
                <div className="mb-2 pb-1 text-lg font-light leading-6 tracking-tight">
                  {deal.text.split("DEALS")[0]}
                  <strong>DEALS</strong>
                  {deal.text.split("DEALS")[1]}
                </div>
                <div className="text-gray-900 font-bold text-sm flex items-center">
                  Shop now
                  <FaArrowRight className="ml-1 rounded rounded-full bg-yellow-400 p-1 text-lg" />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default DealsSection;
