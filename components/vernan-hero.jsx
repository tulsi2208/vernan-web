"use client";

import { Button } from "@/components/ui/button";
import { VernanHeader } from "./vernan-header";

export function VernanHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50">
      <VernanHeader />

      {/* Hero Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20 md:mt-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight px-4">
          Vernan is where stories find their voice and form
        </h1>
        <Button
          className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-4 md:px-8 md:py-6 text-base md:text-lg lg:text-xl rounded-full font-medium transition-colors"
          onClick={() => {
            const servicesSection = document.getElementById("services");
            servicesSection?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          V Films
        </Button>
      </div>
    </section>
  );
}

