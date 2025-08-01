import React from "react";

import { ResumeData } from "@/lib/types";
import PDFAboutSection from "./PDFSections/PDFAboutSection";
import PDFContactSection from "./PDFSections/PDFContactSection";
import PDFEducationSection from "./PDFSections/PDFEducationSection";
import PDFExperienceSection from "./PDFSections/PDFExperienceSection";
import PDFHobbySection from "./PDFSections/PDFHobbySection";
import PDFPersonalInfoSection from "./PDFSections/PDFPersonalInfoSection";
import PDFPortfolioSection from "./PDFSections/PDFPortfolioSection";
import PDFSkillsSection from "./PDFSections/PDFSkillsSection";
import PDFSocialmediaSection from "./PDFSections/PDFSocialmediaSection";

// Pass all needed data as props for PDF safety!
export default function ResumePDFView({ resumeData }: { resumeData: ResumeData }) {
return (
  <div className="resume-page-container">
    <div className="resume-main-grid">
      {/* Left column */}
      <div className="left-col">
        <PDFPersonalInfoSection readOnly data={resumeData.personalInfo} />
        <PDFEducationSection readOnly data={resumeData.education} />
        <PDFSkillsSection readOnly data={resumeData.skills} />
      </div>
      <div className="right-col">
        <div className="right-inner-grid">
          <PDFPortfolioSection readOnly data={resumeData.portfolio} />
          <PDFContactSection readOnly data={resumeData.contact} />
        </div>
        <div className="mt-4 mt-md-6">
          <PDFAboutSection readOnly data={resumeData.about} />
        </div>
        <div className="mt-4 mt-md-6">
          <PDFExperienceSection readOnly data={resumeData.experience} />
        </div>
        <div className="mt-4 mt-md-6 hobby-social-grid">
          <div className="hobby-col">
            <PDFHobbySection readOnly data={resumeData.hobbies} />
          </div>
          <div className="mt-4 mt-md-0 social-col">
            <PDFSocialmediaSection readOnly data={resumeData.socialMedia} />
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
