"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export function VernanHeader() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="text-2xl md:text-3xl font-bold text-gray-900">
            Vernan
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-gray-700 hover:text-pink-500 transition-colors">About</a>
            <a href="#services" className="text-gray-700 hover:text-pink-500 transition-colors">Services</a>
            <a href="#portfolio" className="text-gray-700 hover:text-pink-500 transition-colors">Portfolio</a>
            <a href="#contact" className="text-gray-700 hover:text-pink-500 transition-colors">Contact</a>
          </div>
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsNavOpen(!isNavOpen)}
            aria-label="Toggle menu"
          >
            {isNavOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isNavOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            <a 
              href="#about" 
              className="block text-gray-700 hover:text-pink-500 transition-colors" 
              onClick={() => setIsNavOpen(false)}
            >
              About
            </a>
            <a 
              href="#services" 
              className="block text-gray-700 hover:text-pink-500 transition-colors" 
              onClick={() => setIsNavOpen(false)}
            >
              Services
            </a>
            <a 
              href="#portfolio" 
              className="block text-gray-700 hover:text-pink-500 transition-colors" 
              onClick={() => setIsNavOpen(false)}
            >
              Portfolio
            </a>
            <a 
              href="#contact" 
              className="block text-gray-700 hover:text-pink-500 transition-colors" 
              onClick={() => setIsNavOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

