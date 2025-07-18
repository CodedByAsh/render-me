import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import HobbySection from "@/components/HobbySection";
import PersonalInfoSection from "@/components/PersonalInfoSection";
import PortfolioSection from "@/components/PortfolioSection";
import SkillsSection from "@/components/SkillsSection";
import SocialMediaSection from "@/components/SocailMediaSection";
import React from "react";

export default function page() {
  return (
    <div className=" w-full flex justify-center items-center py-6 gap-10">
      <div className="flex flex-col items-center self-start gap-10">


        <img
          src="/Placehoder.png"
          alt="Placeholder"
          width={150}
          height={150}
          className="rounded-full"
        />

        <PersonalInfoSection />
        <EducationSection />
        <SkillsSection />
        <ExpertiseSection />
      </div>
      <div>
        <div className="flex items-center gap-20">
          <PortfolioSection />
          <ContactSection />
        </div>

        <div className="mt-6">
          <AboutSection />
        </div>
        <div className="mt-6">
          <ExperienceSection />
        </div>
        <div className="mt-6">
          <HobbySection />
        </div>

        <div className="mt-6">
          <SocialMediaSection />
        </div>
      </div>
    </div>
  );
}
