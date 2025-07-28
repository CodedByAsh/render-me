
import PublicResumeBtn from "@/components/PublicResumeBtn";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HobbySection from "@/components/sections/HobbySection";
import PersonalInfoSection from "@/components/sections/PersonalInfoSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import SkillsSection from "@/components/sections/SkillsSection";
import SocialMediaSection from "@/components/sections/SocailMediaSection";
import React from "react";

export default function ResumeEditor() {
  return (
   <div className=" md:grid md:grid-cols-3 py-20  md:max-w-7xl md:w-full md:mx-auto ">

    <div className="absolute top-5 right-4 z-10 ">
      <PublicResumeBtn />
    </div>
      {/* Left column */}
      <div className="flex flex-col items-center md:items-start gap-4 md:col-span-1">
        
        <PersonalInfoSection />
        <EducationSection />
        <SkillsSection />
      </div>

      <div className="md:col-span-2 md:mx-auto mt-4 md:mt-0 flex flex-col md:block items-center md:items-start">
        <div className="md:grid md:grid-cols-2  md:gap-10 flex gap-2 items-start justify-center md:justify-start ">
          <PortfolioSection />
          <ContactSection />
        </div>
        <div className="mt-4 md:mt-6">
          <AboutSection />
        </div>
        <div className="mt-4 md:mt-6">  
          <ExperienceSection />
        </div>
        <div className="mt-4 md:mt-6 md:grid md:grid-cols-3 md:gap-10">
          <div className="md:col-span-1">
<HobbySection />
          </div>
          <div className="mt-4 md:mt-0 md:col-span-2">
<SocialMediaSection />
          </div>
          
        </div>

      </div>
    </div>
  );
}
