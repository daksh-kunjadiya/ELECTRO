import React, { useState } from "react";
import Topbar from "../components/Topbar";
import Header from "../components/Header";
import AuthSidebar from "../components/AuthSidebar";
import Bestsellers from "../components/BestSeller";
import Footer from "../components/Footer";
import HeroSection from "../components/Herosection";
import DealsSection from "../components/Shopcard";
import SpecialOfferCard from "../components/Specialoffer";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [isAuthOpen, setAuthOpen] = useState(false);

  const handleAuthOpen = () => {
    setAuthOpen(true);
  };

  const handleAuthClose = () => {
    setAuthOpen(false);
  };

  return (
    <main className="container mx-auto">
      <div>
        <Topbar onAuthOpen={handleAuthOpen} />
        <Header />
        <HeroSection />
        <DealsSection />
        <div className="flex space-x-6 mx-5">
          <SpecialOfferCard />
          <div className="grid grid-cols-4 gap-6 ">
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
            <ProductCard />
          </div>
        </div>
        <Bestsellers />
        <div className="mt-10">
          <Footer />
        </div>
        <AuthSidebar isOpen={isAuthOpen} onClose={handleAuthClose} />
      </div>
    </main>
  );
};

export default Home;
