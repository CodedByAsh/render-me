"use client";

import { useResumeContext } from "@/context/ResumeContext";
import React, { useState } from "react";

import { SquarePen } from "lucide-react";
import { publicRouteEditorProps, PersonalInfo } from "@/lib/types";
import PersonalInfoForm from "@/components/forms/PersonalInfoForm";

type Props = publicRouteEditorProps & {
  data?: PersonalInfo;
};

export default function PDFPersonalInfoSection({
  readOnly = false,
  data,
}: Props) {
  const context = useResumeContext();
  const personalInfo = data ?? context.resumeData?.personalInfo;
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const jobtitle = personalInfo?.title ? personalInfo.title : "Web Developer";

  return (
    <div>
      <div className="flex justify-center md:justify-start">
        <img
          src={`/${personalInfo?.profilePicture || "placeholder"}.png`}
          alt="Placeholder"
          className="rounded-full mb-4 md:mb-8 w-40 h-40 md:w-[200px] md:h-[200px]"
        />
      </div>
      <div className="flex md:flex-col items-center md:items-start justify-center md:mb-4 md:w-[400px]">
        <div className="flex items-center justify-center gap-4 mb-4 md:mb-0">
          {!readOnly ? (
            <button
              className="text-black md:mr-2 hover:text-accent transition duration-200 cursor-pointer"
              onClick={openModal}
            >
              <SquarePen />
            </button>
          ) : null}
          <span className="py-2 bg-accent px-12 font-semibold text-sm md:mb-3 rounded-2xl">
            {jobtitle}
          </span>
        </div>
      </div>
      <h1 className="font-bold  text-4xl text-center md:text-left">
        Hello, I&apos;m <br />
        <span className="after:block after:w-full after:h-2 after:bg-accent after:rounded-full after:mt-3">
          {personalInfo?.name}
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
