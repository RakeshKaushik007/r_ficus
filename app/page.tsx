// app/services/page.tsx
import { androidServices } from "@/data/servicesData";
import { HeroSection } from "@/components/common/HeroSection";
import { ServiceGrid } from "@/components/common/ServiceGrid";
import { StatsSection } from "@/components/common/StatsSection";
import { CallToAction } from "@/components/common/CallToAction";

export default function ServicesPage() {
  return (
    <main>
      <HeroSection title={androidServices.title} subtitle={androidServices.intro} />
      <ServiceGrid skills={androidServices.skills} />
      <StatsSection stats={androidServices.stats} />
      <CallToAction heading={androidServices.cta.heading} actions={androidServices.cta.actions} />
    </main>
  );
}