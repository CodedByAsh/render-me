"use client";

import { useResumeContext } from "@/context/ResumeContext";

import React, { useState } from "react";

import { Button } from "./ui/button";
import PersonalInfoForm from "./forms/PersonalInfoForm";
import { SquarePen } from "lucide-react";
import { ResumeData } from "@/lib/types";

export default function PersonalInfoSection({
  resumeData: propResumeData,
  readOnly = false,
}: {
  resumeData?: ResumeData;
  readOnly?: boolean;
} = {}) {
  const { resumeData, setPersonalInfo } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const jobtitle = resumeData?.personalInfo.title ? resumeData.personalInfo.title : "Web Developer";

  return (
    <div>
      <img
        src={`/${resumeData?.personalInfo?.profilePicture || "Placeholder.png"}`}
        alt="Placeholder"
        width={200}
        height={200}
        className="rounded-full mb-8"
      />
      <div className="flex flex-col items-start justify-center mb-4 w-[400px]">
        <div className="flex items-center justify-center gap-6">
          {/* Only show edit button if not readOnly */}
          {!readOnly && (
            <button
              className="text-black mr-2 hover:text-accent transition duration-200"
              onClick={openModal}
            >
              <SquarePen />
            </button>
          )}
          <div className="py-1 bg-accent px-12 font-semibold text-sm mb-3 rounded-2xl">
            {jobtitle}
          </div>
        </div>
        <h1 className="font-bold text-4xl text-left">
          Hello, I'm <br />
          <span className="after:block after:w-full after:h-2 after:bg-accent after:rounded-full after:mt-3">
            {resumeData?.personalInfo?.name}
          </span>
        </h1>
      </div>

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
