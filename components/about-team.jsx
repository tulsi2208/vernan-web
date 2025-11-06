export function AboutTeam() {
  return (
    <section id="about" className="py-12 xs:py-16 sm:py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16">
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-8 xs:mb-12 md:mb-16 text-gray-900">
          About Team
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 xs:gap-6 md:gap-8 max-w-7xl mx-auto">
          {[1, 2, 3, 4, 5].map((member) => (
            <div
              key={member}
              className="flex flex-col items-center p-3 xs:p-4 md:p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow"
            >
              <div className="w-20 h-20 xs:w-24 xs:h-24 md:w-32 md:h-32 bg-gradient-to-br from-pink-200 to-purple-200 rounded-full mb-3 xs:mb-4 flex items-center justify-center">
                <span className="text-2xl xs:text-3xl md:text-4xl">👤</span>
              </div>
              <h3 className="text-xs xs:text-sm md:text-base font-semibold text-gray-700 text-center">Team Member {member}</h3>
              <p className="text-xs text-gray-500 mt-1 xs:mt-2 text-center">Role</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

