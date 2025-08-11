import React, { useEffect, useState } from "react";

const SpecialOffer = () => {
  const offerEndDate = new Date("2025-08-15T18:30:00");

  const calculateTimeLeft = () => {
    const now = new Date();
    const diff = offerEndDate - now;

    if (diff <= 0) {
      return { hours: "00", minutes: "00", seconds: "00" };
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return {
      hours: hours.toString().padStart(2, "0"),
      minutes: minutes.toString().padStart(2, "0"),
      seconds: seconds.toString().padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="col-auto mb-6 md:mb-0 mt-10 mx-10" style={{ width: "470px" }}>
      <div
        className="p-3 border-2 rounded-[20px] bg-white"
        style={{ borderColor: "#fed700" }}
      >
        <div className="flex justify-between items-center m-1 ml-2">
          <h3 className="text-[22px] mb-0 font-normal leading-[28px] max-w-[120px]">
            Special Offer
          </h3>
          <div
            className="flex flex-col items-center justify-center rounded-full h-[75px] w-[75px] leading-[1]"
            style={{ backgroundColor: "#fed700" }}
          >
            <span className="text-[12px]">Save</span>
            <div className="text-[20px] font-bold">$120</div>
          </div>
        </div>
        <div className="mb-4">
          <a href="" className="block text-center">
            <img
              src="/images/specialofferimg.jpg"
              alt="Special Offer"
              className="mx-auto max-w-full h-auto"
            />
          </a>
        </div>
        <h5 className="mb-2 text-[14px] text-center mx-auto max-w-[180px] leading-[18px]">
          <a href="" className="text-[#0062bd] font-bold">
            Game Console Controller + USB 3.0 Cable
          </a>
        </h5>
        <div className="flex items-center justify-center mb-3">
          <del className="text-[18px] mr-2 text-gray-500">$99,00</del>
          <ins className="text-[30px] text-[#ee0000] no-underline">$79,00</ins>
        </div>
        <div className="mb-3 mx-2">
          <div className="flex justify-between items-center mb-2 text-gray-700">
            <span>
              Available: <strong>6</strong>
            </span>
            <span>
              Already Sold: <strong>28</strong>
            </span>
          </div>
          <div className="rounded-full bg-gray-300 h-[20px] relative">
            <span
              className="absolute left-0 top-0 bottom-0 rounded-full"
              style={{ width: "30%", backgroundColor: "#fed700" }}
            ></span>
          </div>
        </div>
        <div className="mb-2">
          <h6 className="text-[15px] text-gray-500 text-center mb-3">
            Hurry Up! Offer ends in:
          </h6>
          <div className="flex justify-center items-center space-x-2 text-gray-700">
            {/* HOURS */}
            <div className="text-center">
              <div className="text-[30px] bg-gray-200 py-2 px-2 rounded-sm mb-2">
                {timeLeft.hours}
              </div>
              <div className="text-[12px]">HOURS</div>
            </div>
            <div className="text-[24px]">:</div>

            {/* MINUTES */}
            <div className="text-center">
              <div className="text-[30px] bg-gray-200 py-2 px-2 rounded-sm mb-2">
                {timeLeft.minutes}
              </div>
              <div className="text-[12px]">MINS</div>
            </div>
            <div className="text-[24px]">:</div>

            {/* SECONDS */}
            <div className="text-center">
              <div className="text-[30px] bg-gray-200 py-2 px-2 rounded-sm mb-2">
                {timeLeft.seconds}
              </div>
              <div className="text-[12px]">SECS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialOffer;
