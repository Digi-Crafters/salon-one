"use client";
import React, { useState } from "react";
import { Scissors, Star, Award, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Team = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const teamMembers = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Master Stylist & Founder",
      speciality: "Precision Cuts & Color",
      experience: "12+ Years",
      image:
        "https://plus.unsplash.com/premium_photo-1661420194736-29db7bb577f4?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      description:
        "Priya brings artistry to every cut with her innovative techniques and eye for detail.",
      icon: Scissors,
    },
    {
      id: 2,
      name: "Arjun Patel",
      role: "Senior Hair Colorist",
      speciality: "Balayage & Highlights",
      experience: "8+ Years",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description:
        "Master of color transformations, Arjun creates stunning looks that complement your style.",
      icon: Star,
    },
    {
      id: 3,
      name: "Kavya Reddy",
      role: "Lead Aesthetician",
      speciality: "Facial Treatments & Skincare",
      experience: "10+ Years",
      image:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description:
        "Kavya's gentle touch and expertise in skincare will leave your skin glowing and refreshed.",
      icon: Heart,
    },
    {
      id: 4,
      name: "Rohit Kumar",
      role: "Makeup Artist",
      speciality: "Bridal & Special Events",
      experience: "6+ Years",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      description:
        "Rohit creates flawless looks that enhance your natural beauty for life's special moments.",
      icon: Award,
    },
  ];

  return (
    <section
      className="min-h-screen bg-black py-20 px-8 relative overflow-hidden"
      id="team"
    >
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

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-serif font-light text-white mb-6">
            Meet Our Artists
          </h2>
          <div className="flex justify-center items-center mb-8">
            <div className="h-px bg-white/20 w-16"></div>
            <Scissors className="mx-6 w-6 h-6 text-white rotate-45" />
            <div className="h-px bg-white/20 w-16"></div>
          </div>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto">
            Our passionate team of experts brings years of experience and
            artistic vision to create your perfect look
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => {
            const IconComponent = member.icon;
            return (
              <div
                key={member.id}
                className="group relative"
                onMouseEnter={() => setHoveredCard(member.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className={`absolute -inset-1 bg-gradient-to-r from-white/20 via-white/40 to-white/20 rounded-2xl blur-lg transition-all duration-500 ${
                    hoveredCard === member.id
                      ? "opacity-100 scale-110"
                      : "opacity-0 scale-100"
                  }`}
                ></div>

                <div
                  className={`relative bg-neutral-900 rounded-2xl p-6 border transition-all duration-500 transform ${
                    hoveredCard === member.id
                      ? "border-white/30 shadow-2xl shadow-white/20 -translate-y-2 scale-105"
                      : "border-white/10 shadow-xl shadow-black/50"
                  }`}
                >
                  <div className="relative mb-6">
                    <div
                      className={`w-32 h-32 mx-auto rounded-full overflow-hidden border-4 transition-all duration-500 ${
                        hoveredCard === member.id
                          ? "border-white/50 shadow-lg shadow-white/30"
                          : "border-white/20"
                      }`}
                    >
                      <Image
                        src={member.image}
                        alt={member.name}
                        className={`w-full h-full object-cover transition-all duration-500 ${
                          hoveredCard === member.id
                            ? "scale-110 brightness-110"
                            : "scale-100"
                        }`}
                        height={100}
                        width={100}
                      />
                    </div>

                    <div
                      className={`absolute -bottom-2 -right-2 w-12 h-12 bg-black rounded-full border-2 flex items-center justify-center transition-all duration-500 ${
                        hoveredCard === member.id
                          ? "border-white/50 shadow-lg shadow-white/30"
                          : "border-white/20"
                      }`}
                    >
                      <IconComponent
                        className={`w-6 h-6 transition-all duration-500 ${
                          hoveredCard === member.id
                            ? "text-white"
                            : "text-white/70"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="text-center space-y-3">
                    <h3
                      className={`text-xl font-serif font-medium transition-all duration-500 ${
                        hoveredCard === member.id
                          ? "text-white"
                          : "text-white/90"
                      }`}
                    >
                      {member.name}
                    </h3>

                    <p
                      className={`text-sm font-medium transition-all duration-500 ${
                        hoveredCard === member.id
                          ? "text-white/80"
                          : "text-white/60"
                      }`}
                    >
                      {member.role}
                    </p>

                    <div
                      className={`text-xs px-3 py-1 rounded-full border inline-block transition-all duration-500 ${
                        hoveredCard === member.id
                          ? "text-white border-white/30 bg-white/10"
                          : "text-white/70 border-white/20 bg-white/5"
                      }`}
                    >
                      {member.speciality}
                    </div>

                    <p
                      className={`text-xs transition-all duration-500 ${
                        hoveredCard === member.id
                          ? "text-white/70"
                          : "text-white/50"
                      }`}
                    >
                      {member.experience}
                    </p>
                  </div>

                  <div
                    className={`mt-4 text-center transition-all duration-500 overflow-hidden ${
                      hoveredCard === member.id
                        ? "max-h-20 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    <p className="text-white/80 text-sm leading-relaxed font-light">
                      {member.description}
                    </p>
                  </div>

                  <div
                    className={`absolute inset-0 rounded-2xl pointer-events-none transition-all duration-500 ${
                      hoveredCard === member.id
                        ? "shadow-inner shadow-white/10"
                        : ""
                    }`}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-20">
          <p className="text-gray-400 mb-6 font-serif italic">
            Experience the difference that true artistry makes
          </p>
          <Link href="/booking">
            <button className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-3 font-serif text-lg hover:bg-white/20 hover:border-white/40 hover:scale-105 transition-all duration-300 tracking-wider">
              Book with Our Team
            </button>
          </Link>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .group:hover .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Team;
