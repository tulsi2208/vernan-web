import { VernanHero } from "@/components/vernan-hero";
import { AboutTeam } from "@/components/about-team";
import { AboutUs } from "@/components/about-us";
import { Services } from "@/components/services";
import { Portfolio } from "@/components/portfolio";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <VernanHero />
      <AboutTeam />
      <AboutUs />
      <Services />
      <Portfolio />
      <ContactSection />
    </div>
  );
}
