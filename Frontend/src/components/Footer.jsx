import React from "react";
import {
  FaFacebookF,
  FaGoogle,
  FaTwitter,
  FaGithub,
  FaHeadset,
  FaEnvelopeOpenText,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer>
      {/* Newsletter Section */}
      <div className="bg-yellow-400 py-4 p-10">
        <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between">
          <div className="flex flex-col lg:flex-row items-center gap-4">
            <div className="flex items-center gap-3">
              <FaEnvelopeOpenText className="text-4xl text-gray-900" />
              <h2 className="text-lg font-semibold">Sign up to Newsletter</h2>
            </div>
            <h5 className="text-sm">
              ...and receive <strong>$20 coupon for first shopping.</strong>
            </h5>
          </div>
          <form className="flex w-full lg:w-auto mt-4 lg:mt-0">
            <input
              type="email"
              placeholder="Email address"
              className="flex-1 px-3 py-2 rounded-l-full border-none focus:outline-none h-10"
            />
            <button
              type="submit"
              className="bg-gray-900 text-white px-5 py-2 rounded-r-full h-10"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="bg-gray-100 py-14 p-10">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Section */}
          <div>
            <div className="mb-6">
              <a href="#" className="text-2xl font-bold">
                Electro
              </a>
            </div>

            <div className="mb-4 flex items-center gap-3">
              <FaHeadset className="text-yellow-400 text-5xl" />
              <div>
                <div className="text-sm text-gray-600">
                  Got questions? Call us 24/7!
                </div>
                <a href="tel:+80080018588" className="text-lg text-gray-800">
                  (800) 8001-8588
                </a>
                ,{" "}
                <a href="tel:+0600874548" className="text-lg text-gray-800">
                  (0600) 874 548
                </a>
              </div>
            </div>

            <div className="mb-4">
              <h6 className="font-bold mb-1">Contact info</h6>
              <address className="not-italic text-gray-700">
                17 Princess Road, London, Greater London NW1 8JR, UK
              </address>
            </div>

            {/* Social Links */}
            <div className="flex gap-2">
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <FaGoogle />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Right Section - Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h6 className="font-bold mb-3">Find it Fast</h6>
              <ul className="space-y-1 text-gray-700">
                <li>
                  <a href="#">Laptops & Computers</a>
                </li>
                <li>
                  <a href="#">Cameras & Photography</a>
                </li>
                <li>
                  <a href="#">Smart Phones & Tablets</a>
                </li>
                <li>
                  <a href="#">Video Games & Consoles</a>
                </li>
                <li>
                  <a href="#">TV & Audio</a>
                </li>
                <li>
                  <a href="#">Gadgets</a>
                </li>
                <li>
                  <a href="#">Car Electronic & GPS</a>
                </li>
              </ul>
            </div>
            <div>
              <ul className="space-y-1 text-gray-700 mt-8 md:mt-0">
                <li>
                  <a href="#">Printers & Ink</a>
                </li>
                <li>
                  <a href="#">Software</a>
                </li>
                <li>
                  <a href="#">Office Supplies</a>
                </li>
                <li>
                  <a href="#">Computer Components</a>
                </li>
                <li>
                  <a href="#">Accessories</a>
                </li>
              </ul>
            </div>
            <div>
              <h6 className="font-bold mb-3">Customer Care</h6>
              <ul className="space-y-1 text-gray-700">
                <li>
                  <a href="#">My Account</a>
                </li>
                <li>
                  <a href="#">Order Tracking</a>
                </li>
                <li>
                  <a href="#">Wish List</a>
                </li>
                <li>
                  <a href="#">Customer Service</a>
                </li>
                <li>
                  <a href="#">Returns / Exchange</a>
                </li>
                <li>
                  <a href="#">FAQs</a>
                </li>
                <li>
                  <a href="#">Product Support</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-200 py-2">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-3 md:mb-0">
            ©{" "}
            <a href="#" className="font-bold text-gray-800">
              Electro
            </a>{" "}
            - All rights Reserved
          </div>

          {/* Payment Logos */}
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <span key={num} className="bg-white border rounded p-1">
                <img
                  src={`/images/footerimg${num}.jpg`}
                  alt={`Payment ${num}`}
                  className="max-w-[40px] h-auto"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
