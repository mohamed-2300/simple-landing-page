"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import About from "@/components/About";
import Explore from "@/components/Explore";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    const sections = gsap.utils.toArray<HTMLElement>("section");

    // Smoother snap scroll setup
    ScrollTrigger.create({
      trigger: sections[0],
      start: "top top+=-1",
      end: () => `+=${sections.length * window.innerHeight}`,
      snap: {
        snapTo: 1 / sections.length,
        duration: 1,
        ease: "power1.inOut",
      },
    });
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <Explore />
      <Footer />
    </main>
  );
};

export default App;
