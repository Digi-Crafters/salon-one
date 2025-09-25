import React from "react";
import { Scissors } from "lucide-react";

export default function SalonHero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{
          backgroundImage: `url("/hero.jpg")`,
        }}
      />
      
      {/* Darker Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/80 to-black/90" />
      
      {/* Salon Name Text */}
      <div className="absolute top-12 left-1/2 transform -translate-x-1/2 text-white font-serif text-4xl md:text-6xl font-bold drop-shadow-lg text-center z-10 tracking-wider">
        Your Salon Name
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6">
        {/* Tagline */}
        <p className="text-xl md:text-3xl text-white/90 font-light mb-8 font-serif italic tracking-wide">
          Where Beauty Meets Artistry
        </p>

        {/* Decorative Element */}
        <div className="flex items-center justify-center mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-24" />
          <Scissors className="mx-6 w-8 h-8 text-white/80 rotate-45" />
          <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-24" />
        </div>

        {/* Call to Action Button */}
        <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 font-serif text-lg hover:bg-white/20 transition-all duration-300 tracking-wider">
          Book Appointment
        </button>
      </div>
    </div>
  );
}