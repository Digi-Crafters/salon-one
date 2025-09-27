"use client";
import React, { useState, useEffect } from "react";
import { Scissors, Home, ArrowRight, Sparkles } from "lucide-react";

const NotFound = () => {
  const [countdown, setCountdown] = useState(10);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);

    
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
    
          window.location.href = "/";
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const redirectToHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/3 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/2 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-1/4 left-1/3 w-2 h-2 bg-white/20 rounded-full animate-pulse"
          style={{ animationDelay: "0s", animationDuration: "3s" }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-1 h-1 bg-white/30 rounded-full animate-pulse"
          style={{ animationDelay: "1s", animationDuration: "4s" }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse"
          style={{ animationDelay: "2s", animationDuration: "5s" }}
        />
      </div>

      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        {/* 404 Number */}
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
          }`}
        >
          <h1 className="text-8xl md:text-9xl font-serif font-light text-white mb-4 tracking-wider">
            4
            <span className="relative inline-block">
              0
              <Scissors className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-white/50 rotate-45" />
            </span>
            4
          </h1>
        </div>

        {/* Decorative Divider */}
        <div
          className={`flex items-center justify-center mb-8 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="h-px bg-white/20 w-16"></div>
          <Sparkles className="mx-6 w-6 h-6 text-white/70" />
          <div className="h-px bg-white/20 w-16"></div>
        </div>

        {/* Main Message */}
        <div
          className={`space-y-6 mb-12 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-4">
            This Page Doesn&#39;t Exist
          </h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
            It seems you&#39;ve wandered into uncharted territory. Don&#39;t
            worry - even the best stylists sometimes take a wrong turn.
            Let&#39;s get you back to where the magic happens.
          </p>
        </div>

        {/* Action Buttons */}
        <div
          className={`space-y-6 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <button
            onClick={redirectToHome}
            className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 font-serif text-lg hover:bg-white/20 hover:border-white/40 hover:scale-105 transition-all duration-300 tracking-wider group mr-4"
          >
            <span className="flex items-center justify-center">
              <Home className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
              Return Home
              <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>

        {/* Auto Redirect Notice */}
        <div
          className={`mt-12 transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div
                className={`w-16 h-16 rounded-full border-4 border-white/20 flex items-center justify-center relative`}
              >
                <span className="text-white font-serif text-xl">
                  {countdown}
                </span>
                <div
                  className="absolute inset-0 rounded-full border-4 border-transparent border-t-white/60 animate-spin"
                  style={{ animationDuration: "1s" }}
                ></div>
              </div>
            </div>
            <p className="text-white/80 text-sm font-serif">
              Automatically redirecting to home page in{" "}
              <span className="font-medium">{countdown}</span> seconds
            </p>
          </div>
        </div>

        {/* Bottom Tagline */}
        <div
          className={`mt-16 transition-all duration-1000 delay-1200 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-white/50 text-sm font-serif italic tracking-wide">
            Where Beauty Meets Artistry
          </p>
        </div>
      </div>

      {/* Corner Accents */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-white/10" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-white/10" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-white/10" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-white/10" />
    </div>
  );
};

export default NotFound;
