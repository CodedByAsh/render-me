"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import ExperienceForm from "./forms/ExperienceForm";

export default function ExperienceSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const experience =
    resumeData?.experience && resumeData.experience.length > 0
      ? resumeData.experience[0]
      : null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[700px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Experience</h2>
        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>
      {/* {experience ? ( */}
      <div className="space-y-2">
        <div>
          <span className="font-medium text-gray-700">Junior WebDeveloper</span>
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
