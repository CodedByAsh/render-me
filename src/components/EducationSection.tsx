"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import EducationForm from "./forms/EducationForm";

export default function EducationSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const education =
    resumeData?.education && resumeData.education.length > 0
      ? resumeData.education[0]
      : null;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[400px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Education</h2>
        <div>
          <span className="ml-2 text-gray-900">2020</span>
          {/* {education.endDate && ( */}

          <span className="ml-2 text-gray-900">- 2024</span>

          {/* )} */}
        </div>

        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>
      {/* {education ? ( */}
      <div className="space-y-2">
        <div>
          <span className="font-medium text-gray-700">School:</span>
          <span className="ml-2 text-gray-900">Trinityhouse High</span>
        </div>
        <div>
          <span className="font-medium text-gray-700">Degree:</span>
          <span className="ml-2 text-gray-900">
            Matric Certificate Bacherlors Degree
          </span>
        </div>
      </div>
      {/* ) : ( */}
      {/* <div className="text-gray-500">No education information added yet.</div> */}
      {/* )} */}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <EducationForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
