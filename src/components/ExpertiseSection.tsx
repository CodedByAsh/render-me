"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import ExpertiseForm from "./forms/ExpertiseForm";
import { Minus, Plus } from "lucide-react";

export default function ExpertiseSection() {
  const { resumeData, setExpertise } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const expertiseList = resumeData?.expertise || [];

  const deleteExpertise = async (index: number) => {
    const updated = expertiseList.filter((_, idx) => idx !== index);
    await setExpertise(updated);
  };

  return (
    <div className="w-[400px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-bold text-2xl">Expertise</h2>
        <button
          className="bg-[#EEE9E3] p-1 rounded-full"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={22} />
        </button>
      </div>
      <div className="bg-[#EEE9E3] p-3 rounded-2xl relative">
        {expertiseList.length ? (
          expertiseList.map((data, arrayIndex) => (
            <div
              key={arrayIndex}
              className="flex items-center mb-8"
            >
              {/* Logo */}
              <img src={data.logo} alt={data.area} className="w-8 h-8 rounded" />
              {/* Area Centered */}
              <span className="flex-1 text-center font-semibold text-gray-800">{data.area}</span>
              {/* Level Bar */}
              <div className="flex items-center gap-2 w-48">
                <div className="w-full h-5 bg-gray-300 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D6DB26] rounded-full"
            style={{ width: `${data.level}%` }}
          ></div>
                </div>
                <span className="text-sm text-gray-700 font-medium">{data.level}</span>
              </div>
              {/* Delete Button */}
              <button
                onClick={() => deleteExpertise(arrayIndex)}
                className="flex items-center justify-center bg-white text-black rounded-full shadow w-8 h-8 ml-2"
                title="Delete expertise"
              >
                <Minus size={18} />
              </button>
            </div>
          ))
        ) : (
          <div className="text-gray-500">No expertise information added yet.</div>
        )}
        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <ExpertiseForm setIsModalOpen={setIsModalOpen} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}