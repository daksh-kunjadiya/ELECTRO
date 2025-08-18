import React, { useState, useEffect } from "react";

export default function SpecialOfferCard() {
  const offerEndTime = new Date("2025-08-15 18:30:00").getTime();

  const [timeLeft, setTimeLeft] = useState({
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = offerEndTime - now;

      if (distance <= 0) {
        clearInterval(interval);
        setTimeLeft({ hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const hours = String(
        Math.floor((distance / (1000 * 60 * 60)) % 24)
      ).padStart(2, "0");
      const minutes = String(
        Math.floor((distance / (1000 * 60)) % 60)
      ).padStart(2, "0");
      const seconds = String(Math.floor((distance / 1000) % 60)).padStart(
        2,
        "0"
      );

      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(interval);
  }, [offerEndTime]);

  return (
    <div className="p-3 border-2 border-yellow-300 rounded-2xl bg-white min-w-[370px]">
      {/* Header */}
      <div className="flex justify-between items-center m-1 ml-2">
        <h3 className="text-lg font-normal leading-7 max-w-[120px]">
          Special Offer
        </h3>
        <div className="flex flex-col items-center justify-center bg-yellow-400 rounded-full h-[75px] w-[75px] leading-none text-white">
          <span className="text-xs">Save</span>
          <div className="text-xl font-bold">$120</div>
        </div>
      </div>

      {/* Image */}
      <div className="mb-4 text-center">
        <a href="#">
          <img
            className="mx-auto"
            src="https://transvelo.github.io/electro-html/2.0/assets/img/320X300/img1.jpg"
            alt="Game Console Controller"
          />
        </a>
      </div>

      {/* Title */}
      <h5 className="mb-2 text-sm text-center mx-auto max-w-[180px] leading-[18px]">
        <a href="#" className="text-blue-800 font-bold">
          Game Console Controller + USB 3.0 Cable
        </a>
      </h5>

      {/* Price */}
      <div className="flex items-center justify-center mb-3">
        <del className="text-lg text-gray-400 mr-2">$99.00</del>
        <ins className="text-2xl text-red-500 no-underline">$79.00</ins>
      </div>

      {/* Stock */}
      <div className="mb-3 mx-2">
        <div className="flex justify-between items-center mb-2">
          <span>
            Available: <strong>6</strong>
          </span>
          <span>
            Already Sold: <strong>28</strong>
          </span>
        </div>
        <div className="rounded-full bg-gray-300 h-5 relative">
          <span className="absolute left-0 top-0 bottom-0 rounded-full w-[30%] bg-yellow-400"></span>
        </div>
      </div>

      {/* Countdown */}
      <div className="mb-2">
        <h6 className="text-sm text-gray-400 text-center mb-3">
          Hurry Up! Offer ends in:
        </h6>
        <div className="flex justify-center">
          {/* Hours */}
          <div className="leading-none">
            <div className="text-2xl bg-gray-200 py-2 px-2 rounded-sm mb-2">
              {timeLeft.hours}
            </div>
            <div className="text-gray-400 text-xs text-center">HOURS</div>
          </div>
          <div className="mx-1 pt-1 text-gray-400 text-xl">:</div>
          {/* Minutes */}
          <div className="leading-none">
            <div className=" text-2xl bg-gray-200 py-2 px-2 rounded-sm mb-2">
              {timeLeft.minutes}
            </div>
            <div className="text-gray-400 text-xs text-center">MINS</div>
          </div>
          <div className="mx-1 pt-1 text-gray-400 text-xl">:</div>
          {/* Seconds */}
          <div className="leading-none">
            <div className=" text-2xl bg-gray-200 py-2 px-2 rounded-sm mb-2">
              {timeLeft.seconds}
            </div>
            <div className="text-gray-400 text-xs text-center">SECS</div>
          </div>
        </div>
      </div>
    </div>
  );
}
