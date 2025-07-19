"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import ExperienceForm from "./forms/ExperienceForm";
import { Plus } from "lucide-react";

export default function ExperienceSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);


 const openModal = () => {

  setIsModalOpen(true);
};



  function formatDate(dateStr?: string) {
  if (!dateStr) return "Present";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "Present";
  return date.toLocaleString("en-US", { month: "short", year: "numeric" });
}

  return (
     <div className="">
       <div className="flex justify-between items-center mb-6 ">
         <h2 className="font-bold text-2xl">Experience</h2>
         <button
           className="bg-[#EEE9E3] p-1 rounded-full"
           onClick={openModal}
         >
           <Plus size={20} />
         </button>
       </div>
{resumeData?.experience && resumeData.experience.length > 0 ? (
  resumeData.experience.map((experience, index) => (
    <div key={index} className="bg-[#EEE9E3] p-4 rounded-2xl space-y-4 w-[700px] mb-4">
      <div>
        <div className="flex items-center justify-around gap-18">
          <span className="text-gray-700 flex-1 text-xl font-bold">{experience.position}</span>
          <img src={experience.CompanyLogo} alt={`${experience.company} logo`} className="w-12 h-10" />
          <div className="px-4 py-1 bg-[#D6DB26] rounded-2xl">
            <span>{formatDate(experience.startDate)} - {formatDate(experience.endDate)}</span>
          </div>
        </div>
        <div>
          <span className="font-medium text-gray-700 text-md">{experience.company}</span>
        </div>
        <div className="mt-4 font-normal">
          <span className="text-gray-700">{experience.description}</span>
        </div>
      </div>
    </div>
  ))
) : (
  <div className="text-gray-500">No experience available</div>
)}



      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <ExperienceForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
