"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Card = {
  id: number;
  content: React.ReactNode;
  className: string;
  thumbnail: string;
};

export const LayoutGrid = ({ cards }: { cards: Card[] }) => {
  const [selected, setSelected] = useState<number | null>(null);

  const handleClick = (id: number) => {
    setSelected(id === selected ? null : id);
  };

  const handleOutsideClick = () => {
    setSelected(null);
  };

  return (
    <div className="w-full h-full p-2 sm:p-4 md:p-6">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 h-full">
        {cards.map((card) => (
          <div key={card.id} className={card.className}>
            <motion.div
              onClick={() => handleClick(card.id)}
              layout
              className={`${
                selected === card.id
                  ? "fixed inset-0 z-50 flex items-center justify-center"
                  : `relative bg-neutral-900 h-full w-full cursor-pointer overflow-hidden rounded-lg`
              }`}
            >
              <AnimatePresence>
                {selected === card.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/80 z-10"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOutsideClick();
                    }}
                  />
                )}
              </AnimatePresence>
              <div className="relative w-full h-full">
                <CardContent
                  id={card.id}
                  content={card.content}
                  thumbnail={card.thumbnail}
                  isSelected={selected === card.id}
                />
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

type CardContentProps = {
  thumbnail: string;
  id: number;
  content: React.ReactNode;
  isSelected: boolean;
};

const CardContent: React.FC<CardContentProps> = ({
  thumbnail,
  content,
  isSelected,
}) => {
  return (
    <div className="relative h-full w-full">
      <motion.div
        layout
        className="relative z-20 h-full w-full"
        initial={{ opacity: 0, y: 20, scale: 0.8 }}
        animate={
          isSelected
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0.8, y: 0, scale: 1 }
        }
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 h-full w-full bg-gradient-to-t from-neutral-900/70 to-neutral-900/30 z-10" />
        <Image
          src={thumbnail}
          alt="thumbnail"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-20 flex flex-col justify-end p-4 sm:p-6 md:p-10"
          >
            {content}
          </motion.div>
        )}
        {!isSelected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-20 flex flex-col justify-end p-2 sm:p-4 md:p-6"
          >
            {content}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

