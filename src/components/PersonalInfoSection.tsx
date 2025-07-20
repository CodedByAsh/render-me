"use client";

import { useResumeContext } from "@/context/ResumeContext";

import React, { useState } from "react";

import { Button } from "./ui/button";
import PersonalInfoForm from "./forms/PersonalInfoForm";
import { SquarePen } from "lucide-react";

export default function PersonalInfoSection() {
  const { resumeData, setPersonalInfo } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  return (
   
    <div>
      
      <div className="flex flex-col items-start justify-center mb-4 w-[400px]">
        <div className="flex items-center justify-center gap-6">
        <button className="text-black mr-2 hover:text-accent transition duration-200">
          <SquarePen />
        </button>
        <div className="py-1 bg-accent px-12 font-semibold text-sm mb-3 rounded-2xl">Senior Developer</div></div>

<h1 className="font-bold text-4xl text-left">
  Hello, I'm <br />
  <span
    className="after:block after:w-full after:h-2 after:bg-accent after:rounded-full after:mt-3"
  >
    {resumeData?.personalInfo.name}
  </span>
</h1>
      </div>
    </div>
  );
}
