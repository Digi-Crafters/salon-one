"use client";
import React, { useState, useEffect, useRef } from "react";
import { Scissors, Palette, Sparkles, Crown, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type ServiceItem = {
  icon: React.ElementType;
  title: string;
  description: string;
  price: string;
  features: string[];
  image: string;
};

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const services: ServiceItem[] = [
    {
      icon: Scissors,
      title: "Hair Styling",
      description:
        "Expert cuts, styling, and transformations for all hair types. Our master stylists bring years of experience to create the perfect look that complements your features and lifestyle.",
      price: "Starting at ₹800",
      features: [
        "Consultation",
        "Precision Cutting",
        "Styling",
        "Premium Products",
      ],
      image:
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    },
    {
      icon: Palette,
      title: "Hair Color",
      description:
        "Professional coloring from subtle highlights to bold transformations. Using premium color products, we ensure vibrant, long-lasting results while maintaining hair health.",
      price: "Starting at ₹2,500",
      features: [
        "Color Analysis",
        "Premium Products",
        "Root Touch-ups",
        "Professional Toning",
      ],
      image:
        "https://plus.unsplash.com/premium_photo-1661683904742-0a1e08dd8fc4?q=80&w=1476&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      icon: Sparkles,
      title: "Facial Treatments",
      description:
        "Rejuvenating facials and skincare for glowing skin. Our customized treatments address your specific skin concerns using advanced techniques and premium skincare products.",
      price: "Starting at ₹1,200",
      features: [
        "Skin Analysis",
        "Deep Cleansing",
        "Hydrating Therapy",
        "Anti-aging Care",
      ],
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      icon: Crown,
      title: "Bridal Services",
      description:
        "Complete makeovers for your special day with trial sessions. From elegant updos to flawless makeup, we ensure you look absolutely radiant on your wedding day.",
      price: "Starting at ₹8,000",
      features: [
        "Trial Session",
        "Hair & Makeup",
        "Professional Styling",
        "Touch-ups",
      ],
      image:
        "https://images.unsplash.com/photo-1665703156168-b9c74332a076?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const containerTop = containerRef.current.offsetTop;
      const containerHeight = containerRef.current.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const isVisible =
        scrollY + windowHeight > containerTop &&
        scrollY < containerTop + containerHeight;

      setIsInView(isVisible);
      const scrollProgress = Math.max(
        0,
        Math.min(
          1,
          (scrollY - containerTop + windowHeight / 2) /
            (containerHeight - windowHeight)
        )
      );

      const newIndex = Math.floor(scrollProgress * services.length);
      const clampedIndex = Math.max(0, Math.min(services.length - 1, newIndex));

      if (clampedIndex !== activeIndex) {
        setActiveIndex(clampedIndex);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeIndex, services.length]);

  return (
    <div className="w-full">
      <div
        ref={containerRef}
        className="relative"
        style={{ height: `${services.length * 100}vh` }}
      >
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 transition-all duration-700 ease-out">
            <Image
              src={services[activeIndex].image}
              alt={services[activeIndex].title}
              className="w-full h-full object-cover"
              fill
              priority
            />
            <div className="absolute inset-0 bg-black/60"></div>
          </div>
          <div className="relative z-10 w-full">
            <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-8">
              <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-3xl sm:text-4xl md:text-5xl playfair-medium text-white mb-4 sm:mb-6">
                  Our Premium Services
                </h2>
                <div className="flex justify-center items-center mb-6 sm:mb-8">
                  <div className="h-px bg-white/20 w-10 sm:w-16"></div>
                  <Scissors className="mx-4 sm:mx-6 w-4 h-4 sm:w-6 sm:h-6 text-white rotate-45" />
                  <div className="h-px bg-white/20 w-10 sm:w-16"></div>
                </div>
                <p className="font-serif-italic text-sm sm:text-base text-white/70 max-w-lg mx-auto">
                  Discover our range of premium salon services designed to
                  enhance your natural beauty
                </p>
              </div>
            </section>
            <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
              <div className="text-white space-y-6 sm:space-y-8 w-full">
                <div className="flex items-center space-x-3 sm:space-x-4 mb-4 sm:mb-6">
                  {React.createElement(services[activeIndex].icon, {
                    className:
                      "w-10 h-10 sm:w-12 sm:h-12 text-white p-2 bg-white/10 rounded-full backdrop-blur-sm",
                  })}
                  <div className="text-xs sm:text-sm text-white/70 font-medium tracking-wider uppercase">
                    Service {activeIndex + 1} of {services.length}
                  </div>
                </div>

                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl playfair-light leading-tight">
                  {services[activeIndex].title}
                </h3>

                <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed max-w-lg">
                  {services[activeIndex].description}
                </p>

                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-8 space-y-4 sm:space-y-0">
                  <div className="text-2xl sm:text-3xl playfair-bold text-white">
                    {services[activeIndex].price}
                  </div>
                  <Link href={"/booking"}>
                    <button className="bg-white text-black px-6 sm:px-8 py-3 sm:py-4 flex items-center justify-center sm:justify-start space-x-2 sm:space-x-3 hover:bg-gray-100 transition-all duration-300 group w-full sm:w-auto">
                      <span className="font-medium">Book Now</span>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </Link>
                </div>
              </div>
              <div className="mb-60 bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 lg:p-12 border border-white/20 w-full mt-6 lg:mt-0">
                <h4 className="text-xl sm:text-2xl playfair-medium mb-6 sm:mb-8 text-white border-b border-white/20 pb-3 sm:pb-4">
                  What&apos;s Included
                </h4>
                <div className="space-y-4 sm:space-y-6">
                  {services[activeIndex].features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-3 sm:space-x-4 py-2 sm:py-3 border-b border-white/10 last:border-0"
                      style={{
                        animationDelay: `${idx * 100}ms`,
                        animation: "fadeInUp 0.6s ease-out forwards",
                      }}
                    >
                      <div className="w-2 h-2 bg-white rounded-full flex-shrink-0"></div>
                      <span className="text-gray-200 text-sm sm:text-base md:text-lg">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {isInView && (
          <div className="fixed right-4 sm:right-6 md:right-8 top-1/2 transform -translate-y-1/2 z-20 space-y-2 sm:space-y-4">
            {services.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "bg-white scale-125"
                    : "bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-8 bg-neutral-950">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl sm:text-3xl md:text-4xl playfair-medium mb-4 sm:mb-6 text-white">
            Ready to Transform Your Look?
          </h3>
          <p className="text-gray-300 text-base sm:text-lg md:text-xl mb-8 sm:mb-10 max-w-2xl mx-auto font-serif-italic">
            Book your consultation with our expert stylists and discover the art
            of personalized beauty.
          </p>
          <Link href={"/booking"}>
            <button className="bg-white text-black px-8 sm:px-10 md:px-12 py-3 sm:py-4 text-base sm:text-lg playfair-medium hover:bg-gray-100 transition-colors">
              Schedule Your Appointment
            </button>
          </Link>
        </div>
      </section>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default Services;
