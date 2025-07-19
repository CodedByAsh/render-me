"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import HobbyForm from "./forms/HobbyForm";
import { Plus } from "lucide-react";

export default function HobbySection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const hobbies = resumeData?.hobbies || [];

  return (

     <div className=" h-full">
       <div className="flex justify-between items-center mb-6">
         <h2 className="font-bold text-2xl">Hobbies & Interests</h2>
         <button
           className="bg-[#EEE9E3]  p-1 rounded-full"
           onClick={openModal}
         >
           <Plus size={22} />
         </button>
       </div>
<div className="bg-[#EEE9E3] px-12 py-8 rounded-2xl ">
  {hobbies.length > 0 ? (
    <div className="flex flex-wrap gap-8 justify-center">
      {hobbies.map((hobby, index) => (
        <div key={index} className="flex flex-col items-center space-y-2">
          <img src={hobby.icon} alt={hobby.name} className="w-15 h-15 p-2 bg-[#D6DB26] rounded-full"/>
          <h3 className="text-lg font-normal">{hobby.name}</h3>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-gray-500">No hobbies added yet.</p>
  )}
</div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <HobbyForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
