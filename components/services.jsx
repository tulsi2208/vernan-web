"use client";

import { useState } from "react";
import { Film, Palette, Brush } from "lucide-react";

export function Services() {
  const [activeService, setActiveService] = useState("production");

  const services = [
    {
      id: "production",
      title: "Film Production",
      icon: <Film size={48} className="text-pink-500" />,
      description: "Professional film production services",
    },
    {
      id: "branding",
      title: "Branding",
      icon: <Palette size={48} className="text-pink-500" />,
      description: "Complete branding solutions",
    },
    {
      id: "curation",
      title: "Art Curation",
      icon: <Brush size={48} className="text-pink-500" />,
      description: "Expert art curation services",
    },
  ];

  return (
    <section id="services" className="py-12 xs:py-16 sm:py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16">
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-8 xs:mb-12 md:mb-16 text-gray-900">
          Services
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-6 md:gap-8 max-w-7xl mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className={`p-4 xs:p-6 md:p-8 rounded-lg border-2 transition-all cursor-pointer ${
                activeService === service.id
                  ? "border-pink-500 bg-pink-50 shadow-lg"
                  : "border-gray-200 hover:border-pink-300"
              }`}
              onClick={() => setActiveService(service.id)}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-3 xs:mb-4">{service.icon}</div>
                <h3 className="text-lg xs:text-xl md:text-2xl font-semibold mb-2 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-xs xs:text-sm md:text-base">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Service Detail Section */}
        <div className="mt-8 xs:mt-12 md:mt-16 max-w-5xl mx-auto px-4">
          <div className="bg-gray-100 rounded-lg p-4 xs:p-6 md:p-8 min-h-[200px] xs:min-h-[250px] md:min-h-[300px] lg:min-h-[350px] flex items-center justify-center">
            <div className="text-center">
              <h3 className="text-xl xs:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 xs:mb-4 text-gray-900">
                {services.find((s) => s.id === activeService)?.title}
              </h3>
              <p className="text-sm xs:text-base md:text-lg text-gray-600">
                {services.find((s) => s.id === activeService)?.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

