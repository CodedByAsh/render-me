"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "../ui/button";
import ExperienceForm from "../forms/ExperienceForm";
import { Plus, Square, SquarePen, Trash2 } from "lucide-react";
import { handleDeleted } from "@/lib/utils";
import { publicRouteEditorProps } from "@/lib/types";

export default function ExperienceSection({readOnly}: publicRouteEditorProps) {
  const { resumeData, setExperience } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);


 const openModal = () => {
  setIsModalOpen(true);
};

const AddBtnFunc = () => {
  setIsAddMode(true);
  setIsModalOpen(true);
  setEditIndex(null);
};

const handleEditBtn = (index: number) => {
  setIsAddMode(false);
  setEditIndex(index);
  setIsModalOpen(true);
};
  

  function formatDate(dateStr?: string) {
  if (!dateStr) return "Present";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "Present";
  return date.toLocaleString("en-US", { month: "short", year: "numeric" });
}

  return (
     <div className="w-[350px] md:w-full">
       <div className="flex justify-between items-center mb-4 md:mb-6 ">
         <h2 className="font-bold text-2xl">Experience</h2>
         {!readOnly && (
         <button
           className="bg-background p-1 rounded-full"
           onClick={() => AddBtnFunc()}
         >
           <Plus size={20} />
         </button>
         )}

       </div>
{resumeData?.experience && resumeData.experience.length > 0 ? (
  resumeData.experience.map((experience, index) => (
    <div key={index} className="bg-background p-4 rounded-2xl mb-6">
      <div>
{/* Mobile layout: image and date at top */}
<div className="flex flex-col md:hidden">
  <div className="flex justify-between items-start mb-2">
    <img src={`/${experience.CompanyLogo}.png`} alt={`${experience.company} logo`} className="w-12 h-10" />
    <div className="px-4 py-1 bg-accent rounded-2xl text-sm flex items-center">
      <span>{formatDate(experience.startDate)} - {formatDate(experience.endDate)}</span>
    </div>
  </div>
  {/* Job title, company, and buttons inline */}
  <div className="flex items-center justify-between w-full mt-1">
    <div className="flex flex-col items-start">
      <span className="text-gray-700 flex-1 text-xl font-bold">{experience.position}</span>
      <span className="font-medium text-gray-700 text-md">{experience.company}</span>
    </div>
    {!readOnly && (

    <div className="flex gap-2 ml-2">
      <button className="text-black hover:text-accent transition duration-200" onClick={() => handleDeleted(index, resumeData.experience!, setExperience)}>
        <Trash2 size={18} />
      </button>
      <button className="text-black hover:text-accent transition duration-200" onClick={() => handleEditBtn(index)}>
        <SquarePen size={18} />
      </button>
    </div>
    )}

  </div>
</div>

{/* Desktop layout: everything inline as before */}
<div className="hidden md:flex items-center gap-10  ">
  <img src={`/${experience.CompanyLogo}.png`} alt={`${experience.company} logo`} className="w-12 h-12" />
  <div className="flex flex-col items-start">
    <span className="text-gray-700 flex-1 text-xl font-bold">{experience.position}</span>
    <span className="font-medium text-gray-700 text-md">{experience.company}</span>
  </div>
      {!readOnly && (
        <div className="flex gap-10">
     <button className="mr-[-20px] text-black hover:text-accent transition duration-200" onClick={() => handleDeleted(index, resumeData.experience!, setExperience)}>
    <Trash2 size={18} />
  </button>
  <button className="text-black hover:text-accent transition duration-200" onClick={() => handleEditBtn(index)}>
    <SquarePen size={18} />
  </button>
        </div>
      )}

  <div className="px-4 py-1 bg-accent rounded-2xl ml-auto">
    <span>{formatDate(experience.startDate)} - {formatDate(experience.endDate)}</span>
  </div>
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
        <div className="fixed inset-0 bg-overlay/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <ExperienceForm setIsModalOpen={setIsModalOpen} isAddMode={isAddMode} editIndex={editIndex} />
          </div>
        </div>
      )}
    </div>
  );
}
