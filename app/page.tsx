"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import FAQ from "./components/FAQ";
import Product from "@/app/components/Product";
import Story from "./components/Story";
import FeaturedProduct from "./components/FeaturedProduct";
import Collection from "./components/Collection";
import Overlay from "./components/Overlay";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="">
      <Navbar />
      <Hero />
      <Product />
      <Story />
      <FeaturedProduct />
      <Collection />
      <FAQ />
      <Footer />
      <Overlay />
    </div>
  );
}