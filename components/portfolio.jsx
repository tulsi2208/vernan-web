"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Portfolio() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const portfolioItems = [
    { id: 1, title: "Project 1", image: "https://via.placeholder.com/800x600?text=Portfolio+1" },
    { id: 2, title: "Project 2", image: "https://via.placeholder.com/800x600?text=Portfolio+2" },
    { id: 3, title: "Project 3", image: "https://via.placeholder.com/800x600?text=Portfolio+3" },
    { id: 4, title: "Project 4", image: "https://via.placeholder.com/800x600?text=Portfolio+4" },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % portfolioItems.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + portfolioItems.length) % portfolioItems.length);
  };

  return (
    <section id="portfolio" className="py-12 xs:py-16 sm:py-20 md:py-24 bg-gray-50 relative">
      <div className="container mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16">
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-8 xs:mb-12 md:mb-16 text-gray-900">
          Portfolio
        </h2>
        
        <div className="max-w-6xl mx-auto relative">
          <div className="relative overflow-hidden rounded-lg bg-white p-3 xs:p-4 md:p-8 shadow-xl">
            <div className="relative h-48 xs:h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px]">
              <div
                className="flex transition-transform duration-500 ease-in-out h-full"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {portfolioItems.map((item) => (
                  <div
                    key={item.id}
                    className="min-w-full h-full flex items-center justify-center bg-gradient-to-br from-pink-100 to-purple-100 rounded-lg"
                  >
                    <div className="text-center px-4">
                      <div className="w-full h-36 xs:h-48 sm:h-56 md:h-64 lg:h-80 xl:h-96 bg-gradient-to-r from-pink-200 to-purple-200 rounded-lg mb-3 xs:mb-4 flex items-center justify-center">
                        <span className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl">📸</span>
                      </div>
                      <h3 className="text-lg xs:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-900">{item.title}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-1 xs:left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 xs:p-2 md:p-3 shadow-lg transition-all z-10"
              aria-label="Previous slide"
            >
              <ChevronLeft size={20} className="xs:w-6 xs:h-6 md:w-6 md:h-6 text-gray-700" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-1 xs:right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-1.5 xs:p-2 md:p-3 shadow-lg transition-all z-10"
              aria-label="Next slide"
            >
              <ChevronRight size={20} className="xs:w-6 xs:h-6 md:w-6 md:h-6 text-gray-700" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-3 xs:mt-4 md:mt-6 space-x-2">
              {portfolioItems.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 xs:w-2.5 xs:h-2.5 md:w-3 md:h-3 rounded-full transition-all ${
                    index === currentIndex ? "bg-pink-500 w-5 xs:w-6 md:w-8 h-2 xs:h-2.5 md:h-3" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

