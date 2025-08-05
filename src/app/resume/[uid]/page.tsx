"use client"

import React, { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import ResumePDFView from "@/app/ResumePDF/ResumePDFView";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import HobbySection from "@/components/sections/HobbySection";
import PersonalInfoSection from "@/components/sections/PersonalInfoSection";
import PortfolioSection from "@/components/sections/PortfolioSection";
import SkillsSection from "@/components/sections/SkillsSection";
import SocialMediaSection from "@/components/sections/SocailMediaSection";
import { ResumeData } from "@/lib/types";

export default function Page() {
  const { uid } = useParams();
const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [error, setError] = useState('');
  const resumeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!uid) return;
    fetch(`/api/resume?uid=${uid}`)
      .then(res => res.json())
      .then(data => {
        if (data.error) setError(data.error);
        else setResumeData(data);
        console.log("Resume data fetched:", data);
        
      })
      .catch(err => {
        setError('Fetch error');
        console.error("Fetch error:", err);
      });
  }, [uid]);

  if (error) return <div>{error}</div>;
  if (!resumeData) return <div>Loading...</div>;

  // PDF Download Handler
  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return;
    const html2pdfModule = await import("html2pdf.js");
    const html2pdf = html2pdfModule.default || html2pdfModule;
    setTimeout(() => {
      html2pdf()
        .set({
          margin: 0,
          filename: "resume.pdf",
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        })
        .from(resumeRef.current)
        .save();
    }, 100);
  };

  return (
    <div className="w-full">
      {/* Download PDF Button */}
      {/* <div className="flex justify-end mb-4">
        <button
          className="py-2 bg-black px-6 font-semibold text-sm rounded-2xl text-accent"
          onClick={handleDownloadPDF}
        >
          Download PDF
        </button>
      </div> */}
      {/* Resume Content for PDF Export */}
      <div style={{ display: "none" }}>
        {/* Hidden PDF view for export only */}
        <div ref={resumeRef}>
          <ResumePDFView resumeData={resumeData} />
        </div>
      </div>
      {/* Interactive Resume Content */}
      <div className="md:grid md:grid-cols-3 py-15 md:max-w-7xl md:w-full md:mx-auto">
        {/* Left column */}
        <div className="flex flex-col items-center md:items-start gap-4 md:col-span-1">
          <PersonalInfoSection readOnly />
          <EducationSection readOnly />
          <SkillsSection readOnly />
        </div>
        <div className="md:col-span-2 md:mx-auto mt-4 md:mt-0 flex flex-col md:block items-center md:items-start">
          {/* Only this row is items-start on mobile */}
          <div className="md:grid md:grid-cols-2 md:gap-10 flex flex-col gap-4 items-start w-full px-10 md:px-0">
            <PortfolioSection readOnly />
            <ContactSection readOnly />
          </div>
          <div className="mt-4 md:mt-6 flex items-center">
            <AboutSection readOnly />
          </div>
          <div className="mt-4 md:mt-6 flex items-center">
            <ExperienceSection readOnly />
          </div>
          <div className="mt-4 md:mt-6 md:grid md:grid-cols-3 md:gap-10">
            <div className="md:col-span-1">
              <HobbySection readOnly />
            </div>
            <div className="mt-4 md:mt-0 md:col-span-2">
              <SocialMediaSection readOnly />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
