import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import PersonalInfoSection from "@/components/PersonalInfoSection";
import PortfolioSection from "@/components/PortfolioSection";
import React from "react";

export default function page() {
  return (
    <div className=" w-full flex justify-center items-center py-6 gap-10">
      <div className="flex flex-col items-center gap-10">
        <img
          src="/Placehoder.png"
          alt="Placeholder"
          width={150}
          height={150}
          className="rounded-full"
        />
        <PersonalInfoSection />
      </div>
      <div>
        <div className="flex items-center gap-20">
          <PortfolioSection />
          <ContactSection />
        </div>

        <div className="mt-6">
          <AboutSection />
        </div>
      </div>
    </div>
  );
}
