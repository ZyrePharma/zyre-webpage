'use client';

import React, { memo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { ProductCardProps } from '../types';
import {
  ANIMATION_DELAYS,
  ANIMATION_DURATIONS,
  PRODUCT_CONFIG,
} from '../constants';

// Memoized component for better performance
const Card: React.FC<{ product: ProductCardProps }> = memo(({ product }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Animation variants
  const cardVariants = {
    initial: { opacity: 0, y: 30 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: ANIMATION_DURATIONS.NORMAL },
    },
    hover: {
      scale: 1.02,
      transition: { duration: ANIMATION_DURATIONS.FAST },
    },
    tap: {
      scale: 0.98,
      transition: { duration: ANIMATION_DURATIONS.FAST },
    },
  };

  const badgeVariants = {
    initial: { opacity: 0, y: -10 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: ANIMATION_DURATIONS.FAST,
        delay: ANIMATION_DELAYS.STAGGER_CHILD,
      },
    },
  };

  const infoVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: ANIMATION_DURATIONS.FAST,
        delay: ANIMATION_DELAYS.STAGGER_CHILD * 2,
      },
    },
  };

  const imageVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  // Truncate description if too long
  const truncatedDescription =
    product.description.length > PRODUCT_CONFIG.MAX_DESCRIPTION_LENGTH
      ? `${product.description.slice(
        0,
        PRODUCT_CONFIG.MAX_DESCRIPTION_LENGTH
      )}...`
      : product.description;

  // Image navigation handlers
  const handlePrevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleDotClick = (e: React.MouseEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex(index);
  };

  return (
    <Link
      href={`/products/${product.id}`}
      aria-label={`View details for ${product.name}`}
    >
      <motion.div
        whileHover="hover"
        whileTap="tap"
        variants={{
          hover: {
            scale: 1.02,
            transition: { duration: ANIMATION_DURATIONS.FAST },
          },
          tap: {
            scale: 0.98,
            transition: { duration: ANIMATION_DURATIONS.FAST },
          },
        }}
        className="max-w-[360px] w-full h-[450px] shadow-xl bg-gradient-to-br from-gray-50 to-white flex flex-col rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl transition-all duration-300 border border-gray-200"
      >
        {/* Image Section with Badge */}
        <div className="relative w-full h-80 bg-white overflow-hidden group">
          {/* Image Carousel */}
          <AnimatePresence initial={false} custom={currentImageIndex}>
            <motion.div
              key={currentImageIndex}
              custom={currentImageIndex}
              variants={imageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={product.images[currentImageIndex]}
                alt={`${product.name} - Image ${currentImageIndex + 1}`}
                fill
                className="object-fill p-2"
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                quality={PRODUCT_CONFIG.IMAGE_QUALITY}
                priority={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows - Only show if multiple images */}
          {product.images.length > 1 && (
            <>
              <button
                onClick={handlePrevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                aria-label="Previous image"
              >
                <FaChevronLeft className="text-primary text-sm" />
              </button>
              <button
                onClick={handleNextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                aria-label="Next image"
              >
                <FaChevronRight className="text-primary text-sm" />
              </button>

              {/* Image Dots Indicator */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex gap-1.5">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => handleDotClick(e, index)}
                    className={`w-2 h-2 rounded-full transition-all duration-200 ${index === currentImageIndex
                      ? 'bg-primary w-4'
                      : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    aria-label={`Go to image ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}


        </div>

        {/* Content Section */}
        <div className="w-full flex flex-col px-5 py-4 space-y-1.5 flex-grow">
          <div className="flex flex-col space-y-1">
            {/* Product Name and Category Badge */}
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-extrabold uppercase text-[#1a202c] tracking-tight line-clamp-2 flex-1">
                {product.name}
              </h3>
              <span className="text-[10px] text-white bg-emerald-500 px-2.5 py-1 rounded-full font-medium shadow-sm whitespace-nowrap flex-shrink-0">
                {product.category}
              </span>
            </div>

            {/* Generic Name */}
            <span className="text-sm uppercase text-[var(--color-zyre-red)] font-extrabold tracking-wide">
              {product.genericName}
            </span>

            {/* Description */}
            <p className="text-xs text-gray-600 leading-relaxed pt-0.5 line-clamp-2 min-h-[2.5rem]">
              {truncatedDescription}
            </p>
          </div>

          {/* Size Section */}
          <div className="flex items-center justify-start pt-2 border-t border-gray-200">
            <span className="text-sm text-gray-700 font-medium">{product.size}</span>
          </div>

          {/* Button */}
          <div className="pt-2 mt-auto">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full text-white bg-primary text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#2c5f99] transition-colors shadow-md flex items-center justify-center gap-2"
            >
              Learn More
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </Link>
  );
});

Card.displayName = 'ProductCard';

export default Card;
