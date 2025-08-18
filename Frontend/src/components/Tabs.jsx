import { useState } from "react";

const Tabs = () => {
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

  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative z-20 mb-3 text-center">
      <ul className="flex overflow-x-auto overflow-y-visible border-b border-gray-300 pb-1 mb-0 justify-start lg:justify-center gap-2 whitespace-nowrap">
        {tabs.map((tab, index) => (
          <li key={index} className="flex-shrink-0">
            <button
              className={`px-4 py-2 text-sm md:flex md:items-center md:justify-center ${
                activeTab === index
                  ? "border-b-2 border-yellow-400 text-yellow-400 font-semibold"
                  : "text-gray-700 hover:text-yellow-400"
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4">
        {tabs.map((tab, index) => (
          <div
            key={index}
            className={activeTab === index ? "block" : "hidden"}
          >
            <h2 className="text-lg font-bold">{tab} Content</h2>
            <p className="text-gray-600 mt-2">
              This is the content for {tab}.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
