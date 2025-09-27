"use client";
import React, { useState, useEffect } from "react";
import { Scissors, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function SalonHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-[20s] ease-out hover:scale-110"
        style={{
          backgroundImage: `url("https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")`,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black/90" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/20 rounded-full animate-pulse"
          style={{ animationDelay: "0s", animationDuration: "3s" }}
        />
        <div
          className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/30 rounded-full animate-pulse"
          style={{ animationDelay: "1s", animationDuration: "4s" }}
        />
        <div
          className="absolute bottom-1/3 left-1/3 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse"
          style={{ animationDelay: "2s", animationDuration: "5s" }}
        />
      </div>

      <div
        className={`absolute top-12 left-1/2 transform -translate-x-1/2 text-white font-serif text-4xl md:text-6xl font-bold drop-shadow-lg text-center z-10 tracking-wider transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        Hair Crafters
      </div>

      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 delay-300 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <p className="text-xl md:text-3xl text-white/90 font-light mb-8 font-serif italic tracking-wide">
          Where Beauty Meets Artistry
        </p>

        <div className="flex items-center justify-center mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-24" />
          <Scissors className="mx-6 w-8 h-8 text-white/80 rotate-45 hover:rotate-90 transition-transform duration-500" />
          <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-24" />
        </div>

        <Link href={"/booking"}>
          <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 font-serif text-lg hover:bg-white/20 hover:border-white/40 hover:scale-105 transition-all duration-300 tracking-wider group">
            <span className="relative">
              Book Appointment
              <div className="absolute bottom-0 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full" />
            </span>
          </button>
        </Link>

        <p
          className={`text-white/60 text-sm font-serif mt-8 tracking-wide transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          Hair • Makeup • Skincare • Bridal
        </p>
      </div>

      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <button
          onClick={scrollToNext}
          className="flex flex-col items-center text-white/60 hover:text-white/90 transition-colors duration-300 group"
        >
          <span className="text-xs font-serif tracking-wider mb-2">
            Explore
          </span>
          <ChevronDown className="w-5 h-5 animate-bounce group-hover:translate-y-1 transition-transform duration-300" />
        </button>
      </div>

      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-white/20" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-white/20" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-white/20" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-white/20" />
    </div>
  );
}
