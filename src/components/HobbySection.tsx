"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import HobbyForm from "./forms/HobbyForm";

export default function HobbySection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const hobbies = resumeData?.hobbies || [];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[700px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Hobbies</h2>
        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>
      {hobbies.length > 0 ? (
        <ul className="space-y-2">
          {hobbies.map((hobby, idx) => (
            <li key={idx}>
              <span className="font-medium text-gray-700">{hobby.name}</span>
              {hobby.description && (
                <span className="ml-2 text-gray-900">{hobby.description}</span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-gray-500">No hobbies added yet.</div>
      )}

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
