import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/campus/HeroSection";
import { StatsBand } from "@/components/campus/StatsBand";
import { IdeaSection } from "@/components/campus/IdeaSection";
import { AgeGroupsSection } from "@/components/campus/AgeGroupsSection";
import { HowItWorksSection } from "@/components/campus/HowItWorksSection";
import { SkillsJourneySection } from "@/components/campus/SkillsJourneySection";
import { WhatTheyMakeSection } from "@/components/campus/WhatTheyMakeSection";
import { CertifierSection } from "@/components/campus/CertifierSection";
import { TutorSection } from "@/components/campus/TutorSection";
import { WhyCertciaSection } from "@/components/campus/WhyCertciaSection";
import { HoursSection } from "@/components/campus/HoursSection";
import { SafetySection } from "@/components/campus/SafetySection";
import { PackagesSection } from "@/components/campus/PackagesSection";
import { FrameworksSection } from "@/components/campus/FrameworksSection";
import { FaqSection } from "@/components/campus/FaqSection";
import { CtaBanner } from "@/components/campus/CtaBanner";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: "Learn AI, Build Skills, Earn Outcomes",
      description:
        "Certcia AI Campus is a guided AI learning campus for students and parents — structured pathways, real projects, and shareable certifications powered by Certifier.",
      path: "/",
    }),
  component: Home,
});

function Home() {
  return (
    <div className="overflow-x-hidden bg-[#F7F8FC]">
      <HeroSection />
      <StatsBand />
      <IdeaSection />
      <AgeGroupsSection />
      <HowItWorksSection />
      <SkillsJourneySection />
      <WhatTheyMakeSection />
      <CertifierSection />
      <TutorSection />
      <WhyCertciaSection />
      <HoursSection />
      <SafetySection />
      <PackagesSection />
      <FrameworksSection />
      <FaqSection />
      <CtaBanner />
    </div>
  );
}
