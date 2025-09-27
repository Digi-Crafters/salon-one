"use client";
import React from "react";
import { Scissors } from "lucide-react";
import { LayoutGrid } from "./ui/layout-grid";

const SalonImage1 = () => {
  return (
    <div>
      <p className="font-bold text-lg sm:text-xl md:text-3xl lg:text-4xl font-serif text-white leading-tight">
        Elegant Styling
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base mt-2 md:my-4 max-w-lg text-neutral-200 line-clamp-3 md:line-clamp-none">
        Our expert stylists craft personalized looks that enhance your natural
        beauty and reflect your unique personality.
      </p>
    </div>
  );
};

const SalonImage2 = () => {
  return (
    <div>
      <p className="font-bold text-lg sm:text-xl md:text-3xl lg:text-4xl font-serif text-white leading-tight">
        Premium Products
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base mt-2 md:my-4 max-w-lg text-neutral-200 line-clamp-3 md:line-clamp-none">
        We use only the finest salon-exclusive products that nourish your hair
        while creating stunning styles that last.
      </p>
    </div>
  );
};

const SalonImage3 = () => {
  return (
    <div>
      <p className="font-bold text-lg sm:text-xl md:text-3xl lg:text-4xl font-serif text-white leading-tight">
        Luxurious Space
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base mt-2 md:my-4 max-w-lg text-neutral-200 line-clamp-3 md:line-clamp-none">
        Our salon is designed to provide a serene escape where you can relax and
        rejuvenate while receiving exceptional service.
      </p>
    </div>
  );
};

const SalonImage4 = () => {
  return (
    <div>
      <p className="font-bold text-lg sm:text-xl md:text-3xl lg:text-4xl font-serif text-white leading-tight">
        Expert Colorists
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base mt-2 md:my-4 max-w-lg text-neutral-200 line-clamp-3 md:line-clamp-none">
        Our color specialists create customized hues that complement your skin
        tone and enhance your natural beauty.
      </p>
    </div>
  );
};

const salonGalleryCards = [
  {
    id: 1,
    content: <SalonImage1 />,
    className: "md:col-span-2",
    thumbnail:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=3474&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    content: <SalonImage2 />,
    className: "col-span-1",
    thumbnail:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=3474&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    content: <SalonImage3 />,
    className: "col-span-1",
    thumbnail:
      "https://images.unsplash.com/photo-1470259078422-826894b933aa?q=80&w=3474&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    content: <SalonImage4 />,
    className: "md:col-span-2",
    thumbnail:
      "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=3469&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const AboutUs = () => {
  return (
    <div className="py-16 md:py-24 bg-neutral-950 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-pink-500/10 to-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-72 h-72 bg-gradient-to-tr from-blue-500/10 to-purple-500/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-wider">
            Our Story
          </h2>
          <div className="flex items-center justify-center mt-4">
            <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-12 md:w-16" />
            <Scissors className="mx-3 md:mx-4 w-4 h-4 md:w-5 md:h-5 text-white/80 rotate-45" />
            <div className="h-px bg-gradient-to-r from-transparent via-white/50 to-transparent w-12 md:w-16" />
          </div>
        </div>
        <div className="flex flex-col gap-10 md:gap-12">
          
          <div className="w-full h-[400px] sm:h-[500px] md:h-[600px]">
            <LayoutGrid cards={salonGalleryCards} />
          </div>

          <div className="text-white/90 w-full max-w-3xl mx-auto">
            <p className="text-lg md:text-xl font-serif italic mb-6 text-white/70 text-center">
              &ldquo;Beauty begins the moment you decide to be yourself&rdquo;
            </p>

            <p className="mb-6 leading-relaxed text-sm md:text-base">
              Founded in 2010, Your Salon Name has been a sanctuary of beauty
              and self-care for over a decade. What started as a small studio
              with a passion for hair styling has grown into a full-service
              beauty destination committed to excellence and artistry.
            </p>

            <p className="mb-6 leading-relaxed text-sm md:text-base">
              Our team of skilled professionals brings years of experience and
              continuous education to every service we provide. We believe that
              true beauty comes from enhancing your natural features and
              expressing your unique personality.
            </p>
            <div className="mt-8 md:mt-10 flex flex-row justify-center flex-wrap gap-8 md:gap-12">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif font-bold text-white">
                  15+
                </span>
                <span className="text-white/60 text-sm mt-1">
                  Expert Stylists
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif font-bold text-white">
                  10+
                </span>
                <span className="text-white/60 text-sm mt-1">
                  Years Experience
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-3xl font-serif font-bold text-white">
                  5K+
                </span>
                <span className="text-white/60 text-sm mt-1">
                  Happy Clients
                </span>
              </div>
            </div>

            {/* Button - Centered on all screens */}
            <div className="mt-10 flex justify-center">
              <button
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-3 md:px-8 md:py-3 font-serif text-base md:text-lg hover:bg-white/20 transition-all duration-300 tracking-wider"
                onClick={() => {
                  const teamSection = document.getElementById("team");
                  if (teamSection) {
                    teamSection.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Meet Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
