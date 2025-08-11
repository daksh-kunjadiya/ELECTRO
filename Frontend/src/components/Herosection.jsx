import React, { useState, useEffect } from "react";

const slides = [
  {
    bg: "/public/images/herobg.jpg",
    img: "/public/images/heroimg1.png",
  },
  {
    bg: "/public/images/herobg.jpg",
    img: "/public/images/heroimg2.png",
  },
  {
    bg: "/public/images/herobg.jpg",
    img: "/public/images/heroimg3.png",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(false);
  const length = slides.length;

  useEffect(() => {
    setAnimate(true);
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
      setAnimate(false);
      setTimeout(() => setAnimate(true), 50);
    }, 5000);

    return () => clearInterval(timer);
  }, [length]);

  if (!slides || length === 0) {
    return <div>No slides available</div>;
  }

  const getAnimationClass = () => {
    if (!animate) return "";

    switch (current) {
      case 0:
        return "animate-scaleBigToSmall";
      case 1:
        return "animate-moveUp";
      case 2:
        return "animate-moveRightToLeft";
      default:
        return "";
    }
  };

  return (
    <>
      <style>{`
        @keyframes scaleBigToSmall {
          0% {
            transform: scale(1.2);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes moveUp {
          0% {
            transform: translateY(50px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes moveRightToLeft {
          0% {
            transform: translateX(50px);
            opacity: 0;
          }
          100% {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-scaleBigToSmall {
          animation: scaleBigToSmall 1s ease forwards;
        }
        .animate-moveUp {
          animation: moveUp 1s ease forwards;
        }
        .animate-moveRightToLeft {
          animation: moveRightToLeft 1s ease forwards;
        }

        /* Responsive basics */
        @media (max-width: 768px) {
          .hero-container {
            flex-direction: column;
            height: auto !important;
            padding: 1.5rem;
          }
          .hero-text {
            width: 100% !important;
            max-width: none !important;
            margin-bottom: 1.5rem;
            margin-left: 0 !important;
          }
          .hero-image {
            width: 100% !important;
            max-height: 350px !important;
            margin-left: 0 !important;
          }
          h1 {
            font-size: 36px !important;
          }
          h1 span {
            font-size: 30px !important;
          }
          h6 {
            font-size: 12px !important;
          }
          .price {
            font-size: 28px !important;
          }
          .price sup {
            font-size: 12px !important;
          }
          .btn-primary {
            font-size: 16px !important;
            padding: 0.5rem 1.5rem !important;
          }
        }
      `}</style>

      <div
        className="mb-10 relative overflow-hidden"
        style={{ height: 500, maxHeight: 500 }}
      >
        <img
          src={slides[0].bg}
          alt="Background"
          className="absolute top-0 left-0 -z-10 select-none pointer-events-none"
          style={{ height: 500, width: "auto", userSelect: "none" }}
        />

        <div
          className="container mx-auto h-full flex items-center px-6 relative z-10 hero-container"
          style={{ maxHeight: 500 }}
        >
          <div
            className="select-none flex flex-col justify-center items-start space-y-4 hero-text"
            style={{ width: "50%", maxWidth: "600px", marginLeft: "4rem" }}
          >
            <h1
              className="font-light leading-tight text-6xl"
              style={{ lineHeight: 1.1, marginBottom: 0 }}
            >
              THE NEW <span className="block text-6xl">STANDARD</span>
            </h1>
            <h6
              className="font-bold tracking-wide"
              style={{ fontSize: "14px", marginBottom: "10px" }}
            >
              UNDER FAVORABLE SMARTWATCHES
            </h6>
            <div
              className="flex items-start space-x-1 font-bold leading-tight price"
              style={{ fontSize: "40px", marginBottom: "14px" }}
            >
              <sup style={{ fontSize: "30px", marginTop: "25px" }}>$</sup>
              <span>749</span>
              <sup style={{ fontSize: "30px", marginTop: "25px" }}>99</sup>
            </div>
            <a
              href=""
              className="btn-primary transition duration-300 rounded-lg py-2 px-6 text-lg font-normal bg-yellow-400 hover: shadow-md"
            >
              Start Buying
            </a>
          </div>

          <div
            className="flex justify-center items-center hero-image"
            style={{ width: "100%", height: "100%", marginLeft: "4rem" }}
          >
            <img
              src={slides[current].img}
              alt="Smartwatch"
              key={slides[current].img}
              className={`w-auto max-h-full object-contain transition-all duration-1000 ${getAnimationClass()}`}
              style={{ display: "block", height: "100%" }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
