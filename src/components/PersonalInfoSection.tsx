"use client";

import { useResumeContext } from "@/context/ResumeContext";

import React, { useState } from "react";

import { Button } from "./ui/button";
import PersonalInfoForm from "./forms/PersonalInfoForm";

export default function PersonalInfoSection() {
  const { resumeData, setPersonalInfo } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => {
    setIsModalOpen(true);
  };

  return (
    // <div className="bg-white p-6 rounded-lg shadow-md w-[400px]">
    //   <div className="flex justify-between items-center mb-4">
    //     <h2 className="text-xl font-semibold">Personal Information</h2>
    //     <Button
    //       onClick={openModal}
    //       className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
    //     >
    //       Edit
    //     </Button>
    //   </div>

    //   {/* Display Current Data */}
    //   <div className="space-y-3">
    //     <div>
    //       <span className="font-medium text-gray-700">Name:</span>
    //       <span className="ml-2 text-gray-900">
    //         {resumeData?.personalInfo?.name || "Not set"}
    //       </span>
    //     </div>
    //     <div>
    //       <span className="font-medium text-gray-700">Email:</span>
    //       <span className="ml-2 text-gray-900">
    //         {resumeData?.personalInfo?.email || "Not set"}
    //       </span>
    //     </div>
    //     <div>
    //       <span className="font-medium text-gray-700">Contact:</span>
    //       <span className="ml-2 text-gray-900">
    //         {resumeData?.personalInfo?.contact || "Not set"}
    //       </span>
    //     </div>
    //   </div>

    //   {/* Modal */}
    //   {isModalOpen && (
    //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    //       <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
    //         <PersonalInfoForm setIsModalOpen={setIsModalOpen} />
    //       </div>
    //     </div>
    //   )}
    // </div>
    <div>
      
      <div className="flex flex-col items-center justify-center mb-4 w-[400px]">
        <div className="flex items-center justify-center gap-6">
        <button>Edit</button>
        <div className="py-1 bg-[#D6DB26] px-12 font-semibold text-sm mb-3 rounded-2xl">Senior Developer</div></div>

      <h1 className="font-bold text-4xl text-center">Hello, I'm <br /> {resumeData?.personalInfo.name}</h1>
      </div>
    </div>
  );
}
