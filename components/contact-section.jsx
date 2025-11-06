import { ContactForm } from "./contact-form";

export function ContactSection() {
  return (
    <section id="contact" className="py-12 xs:py-16 sm:py-20 md:py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)`,
        }}></div>
      </div>

      <div className="container mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-8 xs:mb-12 md:mb-16 text-gray-900">
          Contact
        </h2>
        <ContactForm />
      </div>
    </section>
  );
}

