import React from "react";
import Categories from "../../component/Common/Product/Categories";

const Home = () => {
  return (
    <section>
      <div
        className="bg-cover bg-center bg-no-repeat h-[420px] flex flex-col-reverse md:flex-row items-center justify-between px-4 md:px-20"
        style={{ backgroundImage: "url('/img/banner.jpeg')" }}
      >
        {/* Left Text Section */}
        <div className="w-full md:w-1/2 text-center md:text-left py-6 md:py-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight">
            THE NEW <span className="block">STANDARD</span>
          </h1>
          <h6 className="text-sm md:text-base font-bold mt-3">
            UNDER FAVORABLE SMARTWATCHES
          </h6>
          <div className="mt-4">
            <span className="text-xs md:text-sm">FROM</span>
            <div className="text-3xl md:text-5xl font-bold leading-snug">
              <sup>$</sup>749<sup>99</sup>
            </div>
          </div>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg mt-5 transition duration-300">
            Start Buying
          </button>
        </div>

        {/* Right Image Section */}
        <div className="w-full md:w-[40%] flex justify-center items-center h-[420px]">
          <img
            src="/img/img1.png"
            alt="Smartwatch"
            className="h-full object-contain"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 m-10">
        <Categories image="/assets/img/190X150/img1.png" link="/shop" />
        <Categories image="/assets/img/190X150/img2.jpg" link="/shop" />
        <Categories image="/assets/img/190X150/img3.jpg" link="/shop" />
        <Categories image="/assets/img/190X150/img4.png" link="/shop" />
      </div>
    </section>
  );
};

export default Home;
