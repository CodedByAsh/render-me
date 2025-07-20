"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import SocialMediaForm from "./forms/SocialMediaForm";
import { Plus } from "lucide-react";

export default function SocialMediaSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const socialMedia = resumeData?.socialMedia || [];

  return (
     <div className=" h-full">
       <div className="flex justify-between items-center mb-6">
         <h2 className="font-bold text-2xl">Social Media</h2>
         <button
           className="bg-background  p-1 rounded-full"
           onClick={openModal}
         >
           <Plus size={22} />
         </button>
       </div>
<div className="bg-background px-12 py-8 rounded-2xl ">
  {socialMedia.length > 0 ? (
    <div className="flex flex-col flex-wrap gap-8 justify-center items-start">
      {socialMedia.map((item, index) => (
        <div key={index} className="flex items-center space-y-2">
          
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer" className="flex  gap-4"
          >
            <img src={item.image} alt={item.url} className="w-10 h-10 mb-1 rounded-xl" />
            <h3 className="text-lg font-normal">{item.url}</h3>
          </a>
        </div>
      ))}
    </div>
  ) : (
    <p className="text-gray-500">No social media links added yet.</p>
  )}
</div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <SocialMediaForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
