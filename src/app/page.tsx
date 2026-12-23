import HeroSection from "@/components/home/HeroSection";
import StackSection from "@/components/home/StackSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import ApproachSection from "@/components/home/ApproachSection";
import ServicesSection from "@/components/home/ServicesSection";
import ExperienceSection from "@/components/home/ExperienceSection";
import ContactSection from "@/components/home/ContactSection";
import { homeJsonLd, toJsonLd } from "@/lib/jsonld";

export default function HomePage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(homeJsonLd) }}
      />
      <HeroSection />
      <ProjectsSection />
      <StackSection />
      <ApproachSection />
      <ServicesSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
