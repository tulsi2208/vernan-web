export function AboutUs() {
  const stats = [
    { value: "85+", label: "Projects Completed" },
    { value: "50+", label: "Happy Clients" },
    { value: "10+", label: "Years Experience" },
  ];

  return (
    <section className="py-12 xs:py-16 sm:py-20 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 xs:mb-6 md:mb-8 text-gray-900">
            About Us
          </h2>
          <p className="text-base xs:text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 xs:mb-12 md:mb-16 leading-relaxed px-4">
            Every project is more than a task
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 xs:gap-8 md:gap-12 mt-8 xs:mt-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-pink-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm xs:text-base md:text-lg lg:text-xl text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 xs:mt-12 md:mt-16 px-4">
            <div className="w-full h-40 xs:h-48 sm:h-56 md:h-64 lg:h-80 bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

