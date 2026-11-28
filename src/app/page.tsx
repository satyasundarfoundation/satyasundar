
import { createPageMetadata } from "@/lib/seo";
import OrganizationJsonLd from "@/components/seo/OrganizationJsonLd";

import HeroSection from "@/features/home/components/HeroSection";
import FocusAreas from "@/features/home/components/FocusAreas";
import InitiativesSection from "@/features/home/components/InitiativesSection";
import AboutSection from "@/features/home/components/AboutSection";
import MissionVisionSection from "@/features/home/components/MissionVisionSection";
import ImpactSection from "@/features/home/components/ImpactSection";
import RecentActivitiesSection from "@/features/home/components/RecentActivitiesSection";

export const metadata = createPageMetadata({
  path: "/",
});

export default function HomePage() {
  return (
    <main>
      <OrganizationJsonLd />

      <HeroSection />
      <FocusAreas />
      <InitiativesSection />
      <AboutSection />
      <MissionVisionSection />
      {/* <ImpactSection /> */}
      {/* <RecentActivitiesSection /> */}
    </main>
  );
}
