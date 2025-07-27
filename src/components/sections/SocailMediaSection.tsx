"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "../ui/button";
import SocialMediaForm from "../forms/SocialMediaForm";
import { Plus, SquarePen, Trash2 } from "lucide-react";
import { handleDeleted } from "@/lib/utils";
import { publicRouteEditorProps } from "@/lib/types";

export default function SocialMediaSection({readOnly}: publicRouteEditorProps) {
  const { resumeData, setSocialMedia } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const socialPlatformNames = ["GitHub", "LinkedIn", "Instagram"]

  const openAddModal = () => {
    setIsModalOpen(true); 
    setIsAddMode(true);
  };

  const openEditModal = (index: number) => {
    setIsModalOpen(true);
    setIsAddMode(false);
    setEditIndex(index);
  };



  const socialMedia = resumeData?.socialMedia || [];

  return (
     <div className="w-[350px] md:w-full h-full">
       <div className="flex justify-between items-center mb-6">
         <h2 className="font-bold text-2xl">Let's connect on Social Media</h2>
         {
!readOnly && (
           <button
           className="bg-background  p-1 rounded-full"
           onClick={() => openAddModal()}
         >
           <Plus size={22} />
         </button>
)
         }

       </div>
<div className="bg-background px-8 py-8 rounded-2xl ">
  {socialMedia.length > 0 ? (
    <div className="flex gap-10 items-center justify-center">
{socialMedia.map((item, index) => (

  <div key={index} className="flex flex-col items-center justify-center">
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex gap-10 items-center"
    >
      <img src={`/${item.image}`} alt={item.name} className="w-18 h-18 rounded-xl" />

    </a>
    <div className="flex gap-4 mt-2">
      <button className="text-black hover:text-accent transition duration-200"
        onClick={() => handleDeleted(index, resumeData!.socialMedia!, setSocialMedia)}>
        <Trash2 size={18}/>
      </button>
      <button className="text-black hover:text-accent transition duration-200" onClick={() => openEditModal(index)}>
        <SquarePen size={18}/>
      </button>
    </div>
  </div>
))}
    </div>
  ) : (
    <p className="text-gray-500">No social media links added yet.</p>
  )}
</div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-overlay/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <SocialMediaForm setIsModalOpen={setIsModalOpen} isAddMode={isAddMode} editIndex={editIndex} />
          </div>
        </div>
      )}
    </div>
  );
}
