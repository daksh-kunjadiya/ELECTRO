import React, { useState } from "react";
import { FaSearch, FaBars } from "react-icons/fa";
import { MdOutlineShoppingBag, MdFavoriteBorder } from "react-icons/md";
import Sidebar from "./Sidebar";

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <>
      <header className="bg-primary py-4 shadow-md text-dark font-sans">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <button
              className="p-2"
              aria-label="Toggle sidebar"
              onClick={toggleSidebar}
            >
              <FaBars />
            </button>

            <div className="w-64 flex items-center">
              <img src="/images/logo.svg" alt="Logo" className="h-8 w-auto" />
            </div>

            <div className="flex-1 hidden xl:block">
              <form className="w-full">
                <label htmlFor="searchproduct-item" className="sr-only">
                  Search
                </label>
                <div className="flex">
                  <input
                    id="searchproduct-item"
                    type="text"
                    placeholder="Search for Products"
                    className="w-full h-10 py-2 pl-5 text-base rounded-l-full border-2 border-yellow-400 border-r-0 focus:outline-none"
                  />
                  <select
                    className="h-10 border-t-2 border-b-2 border-yellow-400 border-l-0 px-3 focus:outline-none"
                    defaultValue="All Categories"
                  >
                    <option>All Categories</option>
                    <option>Two</option>
                    <option>Three</option>
                    <option>Four</option>
                  </select>
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-r-full bg-yellow-400 text-white flex items-center justify-center"
                  >
                    <FaSearch />
                  </button>
                </div>
              </form>
            </div>

            <div className="flex items-center space-x-4 text-xl">
              <button className="xl:hidden p-2">
                <FaSearch />
              </button>
              <a
                href="#"
                className="hidden xl:flex items-center gap-1 hover:text-black/80"
              >
                <MdFavoriteBorder />
                <span className="text-base">Wishlist</span>
              </a>
              <div className="relative">
                <button
                  className="flex items-center gap-2 p-2"
                  aria-haspopup="true"
                >
                  <MdOutlineShoppingBag />
                  <span className="hidden xl:inline font-bold text-base">
                    $1785.00
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />
    </>
  );
}
