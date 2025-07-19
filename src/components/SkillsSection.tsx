"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import SkillsForm from "./forms/SkillsForm";
import { Minus, Plus } from "lucide-react";

export default function SkillsSection() {
  const { resumeData, setSkills } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);


  const openModal = () => setIsModalOpen(true);

  const skills = resumeData?.skills || [];

  const deleteSkill = async (index: number) => {
    const updatedSkills = skills.filter((_, idx) => idx !== index);
    await setSkills(updatedSkills);
  };

  return (
 <div className="w-[400px]">
  <div className="flex justify-between items-center mb-4">
  <h2 className="font-bold text-2xl">Skills</h2>
    <button className=" bg-[#EEE9E3] p-1 rounded-full" onClick={() => setIsModalOpen(true)}>
      <Plus size={22} />
    </button>
    </div>
  <div className="bg-[#EEE9E3] p-3 rounded-2xl group relative">


{resumeData?.skills?.length ? (
  resumeData.skills.map((data, arrayIndex) => (
    <div
      key={arrayIndex}
      className="flex items-center mb-8"
    >
      {/* Skill Icon */}
      <img src={data.image} alt={data.title} className="w-8 h-8 rounded" />
      {/* Skill Title Centered */}
      <span className="flex-1 text-center font-semibold text-gray-800">{data.title}</span>
      {/* Percentage Bar */}
      <div className="flex items-center gap-2 w-48">
        <div className="w-full h-5 bg-gray-300 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D6DB26] rounded-full"
            style={{ width: `${data.level}%` }}
          ></div>
        </div>
      </div>
      {/* Delete Button */}
      <button
        onClick={() => deleteSkill(arrayIndex)}
        className="flex items-center justify-center bg-white text-black rounded-full shadow w-8 h-8 ml-2"
        title="Delete skill"
      >
        <Minus size={18} />
      </button>
    </div>
  ))
) : (
  <div className="text-gray-500">No skills information added yet.</div>
)}
    {/* EditModal */}
    {isModalOpen && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
          <SkillsForm setIsModalOpen={setIsModalOpen} />
        </div>
      </div>
    )}
    
  </div>
</div>
  )};
