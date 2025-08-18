import React from "react";

const HeroSection = () => {
  return (
    <div className="mb-5">
      <div
        className="bg-cover bg-no-repeat bg-center"
        style={{
          backgroundImage:
            "url('https://transvelo.github.io/electro-html/2.0/assets/img/1920X422/img1.jpg')",
        }}
      >
        <div className="container mx-auto min-h-[420px] overflow-hidden">
          <div className="flex flex-wrap min-h-[420px] py-7 md:py-0">
            {/* Left text */}
            <div className="xl:ml-[25%] xl:w-1/3 w-1/2 mt-8">
              <h1 className="text-[64px] leading-[57px] font-light ">
                THE NEW <span className="block text-[55px]">STANDARD</span>
              </h1>
              <h6 className="text-[15px] font-bold mb-3">
                UNDER FAVORABLE SMARTWATCHES
              </h6>
              <div className="mb-4 animate-fadeInUp delay-300">
                <span className="text-[13px]">FROM</span>
                <div className="text-[50px] font-bold leading-[45px]">
                  <sup>$</sup>749<sup>99</sup>
                </div>
              </div>
              <a
                href="../shop/single-product-fullwidth.html"
                className="bg-yellow-400 hover:bg-yellow-400 transition-all rounded-lg font-normal py-2 px-3 md:px-7 text-[16px] text-white inline-block"
              >
                Start Buying
              </a>
            </div>

            {/* Right image */}
            <div className="xl:w-5/12 w-1/2 flex items-center justify-center">
              <img
                className="max-w-full h-auto"
                src="https://transvelo.github.io/electro-html/2.0/assets/img/416X420/img1.png"
                alt="Product"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
