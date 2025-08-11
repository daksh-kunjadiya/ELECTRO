import React, { useState } from "react";
import Topbar from "../components/Topbar";
import Header from "../components/Header";
import Hero from "../components/Herosection";
import ShopCard from "../components/Shopcard";
import SpecialOffer from "../components/Specialoffer";
import AuthSidebar from "../components/AuthSidebar";
import ProductGrid from "../components/Productgrid";
import Product from "../components/Product";
import Bestsellers from "../components/BestSeller";
import Footer from "../components/Footer";

const Home = () => {
  const [isAuthOpen, setAuthOpen] = useState(false);

  const handleAuthOpen = () => {
    setAuthOpen(true);
  };

  const handleAuthClose = () => {
    setAuthOpen(false);
  };

  return (
    <main className="container">
      <div>
        <Topbar onAuthOpen={handleAuthOpen} />
        <Header />
        <Hero />
        <div className="flex">
          <ShopCard />
          <ShopCard />
          <ShopCard />
          <ShopCard />
        </div>
        <div className="flex space-x-6">
          <SpecialOffer />
          <ProductGrid />
        </div>
        <div className="min-h-screen mt-20">
          <Product />
        </div>
        <Bestsellers />
       <div className="mt-10"> <Footer/></div>
        <AuthSidebar isOpen={isAuthOpen} onClose={handleAuthClose} />
      </div>
    </main>
  );
};

export default Home;
