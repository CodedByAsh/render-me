"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import ExperienceForm from "./forms/ExperienceForm";
import { Plus } from "lucide-react";

export default function ExperienceSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const experience =
    resumeData?.experience && resumeData.experience.length > 0
      ? resumeData.experience[0]
      : null;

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
      {/* {experience ? ( */}
      <div className="bg-[#EEE9E3] p-4 rounded-2xl space-y-4 w-[700px]">
      <div className="space-y-2">
        <div className="flex items-center justify-around gap-2">
          <span className="font-medium text-gray-700 ">Junior WebDeveloper</span>
          <img src={experience?.CompanyLogo} alt={`${experience?.company} logo`} className="w-12 h-10" />
          <div className=" px-4 py-1 bg-[#D6DB26] rounded-2xl "><span>Jan 2025 - Present</span></div>
        </div>
        <div>
          <span className="font-medium text-gray-700">DBS Technology</span>
        </div>
        <div>
          <span className="font-medium text-gray-700">2025</span>
        </div>
        {/* {experience.endDate && ( */}
        <div>
          <span className="font-medium text-gray-700">Present</span>
        </div>
        {/* )} */}
        {/* {experience.description && ( */}
        <div>
          <span className="font-medium text-gray-700">
            Tilde artisan ennui, poke banh mi roof party. Kombucha chillwave
            vexillologist, lumbersexual irony bicycle rights. Portland echo park
            farm-to-table, flannel selfies street art.
          </span>
        </div>
      </div>
        {/* )} */}
      </div>
      {/* ) : ( */}
      {/* <div className="text-gray-500">No experience information added yet.</div> */}
      {/* )} */}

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
