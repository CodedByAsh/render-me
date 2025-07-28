"use client"

import ResumeEditorBtn from "@/components/ResumeEditorBtn";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HobbySection from "@/components/sections/HobbySection";
import PersonalInfoSection from "@/components/sections/PersonalInfoSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import SkillsSection from "@/components/sections/SkillsSection";
import SocialMediaSection from "@/components/sections/SocailMediaSection";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Page() {

  const { uid } = useParams();
console.log("UID from params:", uid);
  const [resumeData, setResumeData] = useState(null);
const [error, setError] = useState('');

useEffect(() => {
  if (!uid) return;
  fetch(`/api/resume?uid=${uid}`)
    .then(res => res.json())
    .then(data => {
      if (data.error) setError(data.error);
      else setResumeData(data);
    })
    .catch(err => {
      setError('Fetch error');
      console.error("Fetch error:", err);
    });
}, [uid]);

if (error) return <div>{error}</div>;
if (!resumeData) return <div>Loading...</div>;


  
    return (
   <div className=" md:grid md:grid-cols-3 py-15  md:max-w-7xl md:w-full md:mx-auto ">

      {/* Left column */}
      <div className="flex flex-col items-center md:items-start gap-4 md:col-span-1">

        <PersonalInfoSection readOnly/>
        <EducationSection  readOnly/>
        <SkillsSection  readOnly/>
      </div>

      <div className="md:col-span-2 md:mx-auto mt-4 md:mt-0 flex flex-col md:block items-center md:items-start">
        <div className="md:grid md:grid-cols-2  md:gap-10 flex gap-2 items-start justify-center md:justify-start ">
          <PortfolioSection readOnly />
          <ContactSection  readOnly />
        </div>
        <div className="mt-4 md:mt-6">
          <AboutSection  readOnly />
        </div>
        <div className="mt-4 md:mt-6">  
          <ExperienceSection readOnly />
        </div>
        <div className="mt-4 md:mt-6 md:grid md:grid-cols-3 md:gap-10">
          <div className="md:col-span-1">
            <HobbySection readOnly />
          </div>
          <div className="mt-4 md:mt-0 md:col-span-2">
            <SocialMediaSection  readOnly />
          </div>
          
        </div>

      </div>
    </div>
  );
}
