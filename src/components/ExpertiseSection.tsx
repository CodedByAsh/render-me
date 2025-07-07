"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import ExpertiseForm from "./forms/ExpertiseForm";

export default function ExpertiseSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const expertise =
    resumeData?.expertise && resumeData.expertise.length > 0
      ? resumeData.expertise[0]
      : null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[400px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Expertise</h2>
        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>
      {expertise ? (
        <div className="space-y-2">
          <div>
            <span className="font-medium text-gray-700">Area:</span>
            <span className="ml-2 text-gray-900">{expertise.area}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700">Level:</span>
            <span className="ml-2 text-gray-900">{expertise.level}</span>
          </div>
          {expertise.logo && (
            <div>
              <span className="font-medium text-gray-700">Logo:</span>
              <img
                src={expertise.logo}
                alt="Expertise Logo"
                className="ml-2 inline-block w-8 h-8 object-contain"
              />
            </div>
          )}
        </div>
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
  );
}
