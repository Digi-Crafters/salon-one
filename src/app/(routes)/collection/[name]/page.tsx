"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
  Eye,
  Shield,
  Clock,
  Award,
} from "lucide-react";
import { Playfair_Display, Cormorant } from "next/font/google";
import collectionsData from "../../../../data/collection.json";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const CollectionPage = ({ params }: { params: { name: string } }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState<
    Record<string, number>
  >({});
  const [wishlist, setWishlist] = useState<string[]>([]);

  // Find the collection based on the name
  console.log(params.name);
  const collection = collectionsData.collections.find(
    (c: { id: string }) => c.id === params.name
  );

  if (!collection) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <h1 className={`text-white text-2xl mb-4 ${playfair.className}`}>
            Collection Not Found
          </h1>
          <Link href="/collection" className="text-[#D4B78F] hover:underline">
            Return to Collections
          </Link>
        </div>
      </div>
    );
  }

  // Filter items based on selected filter
  const filteredItems = collection.items.filter((item) => {
    if (selectedFilter === "all") return true;
    if (selectedFilter === "available") return item.inStock;
    if (selectedFilter === "bestsellers") return item.bestseller;
    return true;
  });

  const toggleWishlist = (itemId: string) => {
    setWishlist((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0A0A0A] to-[#1A1A1A]">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={collection.heroImage}
            alt={collection.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </div>

        {/* Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 flex items-center justify-between p-8"
        >
          <Link href="/collections">
            <motion.button
              className="flex items-center gap-3 px-6 py-3 border border-white/20 text-white hover:border-[#D4B78F] hover:text-[#D4B78F] transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <ArrowLeft className="w-4 h-4" />
              <span
                className={`text-xs tracking-[0.2em] uppercase ${cormorant.className}`}
              >
                Back to Collections
              </span>
            </motion.button>
          </Link>

          <div className="text-right">
            <p
              className={`text-[#B29F7E] text-xs tracking-[0.3em] uppercase ${cormorant.className}`}
            >
              {collection.category} Collection
            </p>
          </div>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center h-full px-8">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.6, 0.05, 0.01, 0.9] }}
              className="max-w-3xl"
            >
              <p
                className={`text-[#B29F7E] text-xs tracking-[0.3em] uppercase mb-6 ${cormorant.className}`}
              >
                {collection.subtitle}
              </p>

              <h1
                className={`text-white mb-8 ${playfair.className}`}
                style={{
                  fontSize: "clamp(3rem, 6vw, 5rem)",
                  letterSpacing: "-0.02em",
                  fontWeight: 300,
                  lineHeight: 1.1,
                }}
              >
                {collection.title}
              </h1>

              <div className="w-24 h-[1px] bg-gradient-to-r from-[#D4B78F] to-transparent mb-8"></div>

              <p
                className={`text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl ${cormorant.className}`}
                style={{ fontSize: "1.2rem", fontWeight: 300 }}
              >
                {collection.longDescription}
              </p>

              {/* Collection Stats */}
              <div className="flex items-center gap-12 mb-12">
                <div className="text-center">
                  <p
                    className={`text-[#D4B78F] text-2xl font-light ${playfair.className}`}
                  >
                    {collection.items.length}
                  </p>
                  <p
                    className={`text-white/60 text-xs tracking-widest uppercase ${cormorant.className}`}
                  >
                    Pieces
                  </p>
                </div>
                <div className="text-center">
                  <p
                    className={`text-[#D4B78F] text-2xl font-light ${playfair.className}`}
                  >
                    {collection.year}
                  </p>
                  <p
                    className={`text-white/60 text-xs tracking-widest uppercase ${cormorant.className}`}
                  >
                    Collection
                  </p>
                </div>
                <div className="text-center">
                  <p
                    className={`text-[#D4B78F] text-2xl font-light ${playfair.className}`}
                  >
                    {collection.items.filter((item) => item.inStock).length}
                  </p>
                  <p
                    className={`text-white/60 text-xs tracking-widest uppercase ${cormorant.className}`}
                  >
                    Available
                  </p>
                </div>
              </div>

              {/* Scroll Indicator */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex flex-col items-center gap-2"
              >
                <p
                  className={`text-white/40 text-xs tracking-widest ${cormorant.className}`}
                >
                  Explore Collection
                </p>
                <div className="w-[1px] h-8 bg-gradient-to-b from-[#D4B78F] to-transparent"></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collection Details */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-8">
          {/* Collection Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#D4B78F]" />
                <h3 className={`text-white text-lg ${playfair.className}`}>
                  Materials
                </h3>
              </div>
              <div className="space-y-2">
                {collection.materials.map((material, index) => (
                  <p
                    key={index}
                    className={`text-gray-400 text-sm ${cormorant.className}`}
                  >
                    • {material}
                  </p>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#D4B78F]" />
                <h3 className={`text-white text-lg ${playfair.className}`}>
                  Crafting
                </h3>
              </div>
              <p className={`text-gray-400 text-sm ${cormorant.className}`}>
                Handcrafted to perfection
              </p>
              <p className={`text-[#D4B78F] text-sm ${cormorant.className}`}>
                {collection.craftingTime}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-[#D4B78F]" />
                <h3 className={`text-white text-lg ${playfair.className}`}>
                  Warranty
                </h3>
              </div>
              <p className={`text-gray-400 text-sm ${cormorant.className}`}>
                Comprehensive coverage
              </p>
              <p className={`text-[#D4B78F] text-sm ${cormorant.className}`}>
                {collection.warranty}
              </p>
            </div>
          </motion.div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mb-16"
          >
            <div className="flex items-center gap-8 border border-white/10 p-2">
              {[
                {
                  id: "all",
                  label: "All Pieces",
                  count: collection.items.length,
                },
                {
                  id: "available",
                  label: "Available",
                  count: collection.items.filter((item) => item.inStock).length,
                },
                {
                  id: "bestsellers",
                  label: "Bestsellers",
                  count: collection.items.filter((item) => item.bestseller)
                    .length,
                },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`px-6 py-3 text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
                    selectedFilter === filter.id
                      ? "text-[#D4B78F] bg-[#D4B78F]/10"
                      : "text-white/60 hover:text-white"
                  } ${cormorant.className}`}
                >
                  {filter.label} ({filter.count})
                </button>
              ))}
            </div>
          </motion.div>

          {/* Items Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredItems.map((item, index) => {
                const currentImageIndex = selectedImageIndex[item.id] || 0;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group relative bg-[#111111] border border-[rgba(255,255,255,0.05)] hover:border-[rgba(212,183,143,0.2)] transition-all duration-500"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    {/* Image Container */}
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={item.images[currentImageIndex]}
                        alt={item.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />

                      {/* Status Badges */}
                      <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {item.bestseller && (
                          <div className="px-2 py-1 bg-[#D4B78F] text-black text-xs tracking-wide uppercase font-medium">
                            Bestseller
                          </div>
                        )}
                        {!item.inStock && (
                          <div className="px-2 py-1 bg-red-900/80 text-red-200 text-xs tracking-wide uppercase">
                            Sold Out
                          </div>
                        )}
                        {item.originalPrice && (
                          <div className="px-2 py-1 bg-green-900/80 text-green-200 text-xs tracking-wide uppercase">
                            On Sale
                          </div>
                        )}
                      </div>

                      {/* Wishlist & Quick View */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <motion.button
                          onClick={() => toggleWishlist(item.id)}
                          className={`p-2 backdrop-blur-sm border transition-all duration-300 ${
                            wishlist.includes(item.id)
                              ? "bg-red-500/20 border-red-500 text-red-500"
                              : "bg-black/40 border-white/20 text-white hover:border-[#D4B78F] hover:text-[#D4B78F]"
                          }`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              wishlist.includes(item.id) ? "fill-current" : ""
                            }`}
                          />
                        </motion.button>
                        <motion.button
                          className="p-2 bg-black/40 border border-white/20 text-white hover:border-[#D4B78F] hover:text-[#D4B78F] transition-all duration-300 backdrop-blur-sm"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Eye className="w-4 h-4" />
                        </motion.button>
                      </div>

                      {/* Image Navigation Dots */}
                      {item.images.length > 1 && (
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                          {item.images.map((_, imgIndex) => (
                            <button
                              key={imgIndex}
                              onClick={() =>
                                setSelectedImageIndex((prev) => ({
                                  ...prev,
                                  [item.id]: imgIndex,
                                }))
                              }
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                currentImageIndex === imgIndex
                                  ? "bg-[#D4B78F]"
                                  : "bg-white/30 hover:bg-white/60"
                              }`}
                            />
                          ))}
                        </div>
                      )}

                      {/* Hover Overlay */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: hoveredItem === item.id ? 1 : 0,
                        }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-black/60 flex items-center justify-center"
                      >
                        <motion.button
                          disabled={!item.inStock}
                          className={`px-6 py-3 text-xs tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-2 ${
                            item.inStock
                              ? "border border-[#D4B78F] text-[#D4B78F] hover:bg-[#D4B78F] hover:text-black"
                              : "border border-gray-500 text-gray-500 cursor-not-allowed"
                          }`}
                          whileHover={item.inStock ? { scale: 1.05 } : {}}
                          whileTap={item.inStock ? { scale: 0.95 } : {}}
                        >
                          <ShoppingBag className="w-4 h-4" />
                          {item.inStock ? "Add to Cart" : "Unavailable"}
                        </motion.button>
                      </motion.div>
                    </div>

                    {/* Product Info */}
                    <div className="p-6">
                      <h3
                        className={`text-white group-hover:text-[#D4B78F] transition-colors duration-300 mb-2 ${playfair.className}`}
                        style={{ fontSize: "1.1rem", fontWeight: 300 }}
                      >
                        {item.name}
                      </h3>

                      <p
                        className={`text-gray-400 text-sm mb-4 line-clamp-2 ${cormorant.className}`}
                      >
                        {item.description}
                      </p>

                      {/* Price */}
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className={`text-[#D4B78F] text-lg ${playfair.className}`}
                        >
                          {formatPrice(item.price)}
                        </span>
                        {item.originalPrice && (
                          <span
                            className={`text-gray-500 text-sm line-through ${cormorant.className}`}
                          >
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                      </div>

                      {/* Specifications Preview */}
                      <div className="space-y-1">
                        {Object.entries(item.specifications)
                          .slice(0, 2)
                          .map(([key, value]) => (
                            <div
                              key={key}
                              className="flex justify-between text-xs"
                            >
                              <span
                                className={`text-gray-500 capitalize ${cormorant.className}`}
                              >
                                {key.replace(/([A-Z])/g, " $1").toLowerCase()}:
                              </span>
                              <span
                                className={`text-gray-400 ${cormorant.className}`}
                              >
                                {value}
                              </span>
                            </div>
                          ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};

export default CollectionPage;
