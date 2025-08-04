"use client";

import { useResumeContext } from "@/context/ResumeContext";

import React, { useState } from "react";

import PersonalInfoForm from "../forms/PersonalInfoForm";
import { SquarePen } from "lucide-react";
import { publicRouteEditorProps } from "@/lib/types";

export default function PersonalInfoSection({
  readOnly = false,
}: publicRouteEditorProps) {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const jobtitle = resumeData?.personalInfo.title ? resumeData.personalInfo.title : "Web Developer";

const handleResumeDownload = () => {}

  return (
    <div>
     
    <div className="flex justify-center md:justify-start">
      <img
        src={`/${resumeData?.personalInfo?.profilePicture || "Placeholder"}.png`}
        alt="Placeholder"
        
        className="rounded-full mb-4 md:mb-8 w-40 h-40 md:w-[200px] md:h-[200px]"
      />

    </div>
      <div className="flex md:flex-col items-center md:items-start justify-center md:mb-4 md:w-[400px]">
        <div className="flex items-center justify-center gap-2 mb-4 md:mb-0">
         { readOnly && 
<a href="/AshleyWilliamsResume.pdf" download>
  <button type="button" className="bg-black text-accent px-4 py-1 rounded-2xl text-sm font-semibold cursor-pointer">
          Download Resume
         </button>
</a>
         }
          
          {!readOnly && (
            <button
              className="text-black md:mr-2 hover:text-accent transition duration-200 cursor-pointer"
              onClick={openModal}
            >
              <SquarePen />
            </button>
          )}
          <span className="py-1 bg-accent px-12 font-semibold text-sm  rounded-2xl">
            {jobtitle}
          </span>
        </div>
      </div>
        <h1 className="font-bold  text-4xl text-center md:text-left">
          Hello, I&apos;m <br />
          <span className="after:block after:w-full after:h-2 after:bg-accent after:rounded-full after:mt-3">
            {resumeData?.personalInfo?.name}
          </span>
        </h1>
     

      {/* Modal only in editor mode */}
      {!readOnly && isModalOpen && (
        <div className="fixed inset-0 bg-overlay/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <PersonalInfoForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}