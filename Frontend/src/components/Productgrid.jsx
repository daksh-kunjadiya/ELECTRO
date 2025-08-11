import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FiRepeat } from "react-icons/fi";
import { AiOutlineHeart } from "react-icons/ai";

const products = [
  {
    id: 1,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
  {
    id: 2,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
  {
    id: 3,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
  {
    id: 4,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
  {
    id: 5,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
  {
    id: 6,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
  {
    id: 7,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
  {
    id: 8,
    category: "Speakers",
    title: "Lorem, ipsum dolor.",
    imageSrc: "/images/product1.jpg",
    price: "$685,00",
    productLink: "/shop/single-product-fullwidth.html",
    compareLink: "/shop/compare.html",
    wishlistLink: "/shop/wishlist.html",
  },
];

const ProductGrid = () => (
  <>
    {/* Internal CSS for 3D hover */}
    <style>{`
      .card-3d {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        transform-style: preserve-3d;
      }
      .card-3d:hover {
        transform: rotateY(8deg) rotateX(4deg) scale(1.05);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
      }
    `}</style>

    <ul className="grid grid-cols-4 gap-6 list-none p-0 mt-11">
      {products.slice(0, 8).map((product) => (
        <li
          key={product.id}
          className="bg-white rounded-lg shadow-md flex flex-col card-3d"
        >
          <div className="p-4 flex-grow flex flex-col">
            <a
              href="/shop/product-categories-7-column-full-width.html"
              className="text-xs text-gray-500 mb-2 block"
            >
              {product.category}
            </a>
            <h5 className="text-blue-600 font-bold text-lg mb-2">
              <a href={product.productLink}>{product.title}</a>
            </h5>
            <a href={product.productLink} className="block mb-4">
              <img
                src={product.imageSrc}
                alt={product.title}
                className="w-full h-auto object-contain"
              />
            </a>
            <div className="flex items-center justify-between mt-auto">
              <div className="text-gray-900 font-semibold">{product.price}</div>
              <a
                href={product.productLink}
                className="btn-add-cart bg-yellow-400 text-white p-2 rounded-full transition flex items-center justify-center hover:translate-y-[-4px] hover:shadow-lg transform duration-300"
                aria-label={`Add ${product.title} to cart`}
              >
                <FaShoppingCart className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="border-t pt-2 flex justify-between text-gray-500 text-xs px-4 pb-4">
            <a
              href={product.compareLink}
              className="flex items-center space-x-1 hover:text-gray-700"
            >
              <FiRepeat className="w-4 h-4" />
              <span>Compare</span>
            </a>
            <a
              href={product.wishlistLink}
              className="flex items-center space-x-1 hover:text-gray-700"
            >
              <AiOutlineHeart className="w-4 h-4" />
              <span>Add to Wishlist</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  </>
);

export default ProductGrid;
