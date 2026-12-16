'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  id: number;
  imageUrl: string;
  alt: string;
}

const slides: Slide[] = [
  {
    id: 1,
    imageUrl: '/Carousel1.jpg',
    alt: 'City skyline at sunset',
  },
  {
    id: 2,
    imageUrl: 'Carousel2.jpg',
    alt: 'Modern architecture',
  },
  {
    id: 3,
    imageUrl: 'Carousel3.jpg',
    alt: 'Business meeting',
  },
];

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000); 

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full h-[81dvh] overflow-hidden bg-gray-900">
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="min-w-full h-full  relative"
          >
            <img
              src={slide.imageUrl}
              alt={slide.alt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 " />
          </div>
        ))}
      </div>

      {/* Left Arrow */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-red-700 backdrop-blur-sm hover:bg-white/40 text-white p-1 rounded-full transition-all duration-200 group"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-3 h-3 group-hover:scale-110 transition-transform cursor-pointer" />
      </button>

      {/* Right Arrow */}
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-red-700 backdrop-blur-sm hover:bg-white/40 text-white p-1 rounded-full transition-all duration-200 group"
        aria-label="Next slide"
      >
        <ChevronRight className="w-3 h-3 group-hover:scale-110 transition-transform cursor-pointer" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-white w-8'
                : 'bg-white/50 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>  
  );
}