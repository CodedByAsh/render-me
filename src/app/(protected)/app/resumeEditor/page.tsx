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
   <div className="md:grid md:grid-cols-3 py-15  md:max-w-7xl md:w-full md:mx-auto ">
      {/* Left column */}
      <div className="flex flex-col md:items-start gap-4 md:col-span-1">

        <PersonalInfoSection />
        <EducationSection />
        <SkillsSection />
      </div>

      <div className="md:col-span-2 md:mx-auto mt-4 md:mt-0">
        <div className="grid grid-cols-2  md:gap-10">
          <PortfolioSection />
          <ContactSection />
        </div>
        <div className="mt-4 md:mt-6">
          <AboutSection />
        </div>
        <div className="mt-4 md:mt-6">  
          <ExperienceSection />
        </div>
        <div className="mt-6 grid grid-cols-3 gap-10">
          <div className="col-span-1">
<HobbySection />
          </div>
          <div className="col-span-2">
<SocialMediaSection />
          </div>
          
        </div>

      </div>
    </div>
  );
}
