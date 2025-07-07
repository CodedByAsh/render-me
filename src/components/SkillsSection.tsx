"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import SkillsForm from "./forms/SkillsForm";

export default function SkillsSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const skills = resumeData?.skills || [];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[400px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Skills</h2>
        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>
      {skills.length > 0 ? (
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill, idx) => (
            <li
              key={idx}
              className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm"
            >
              {skill}
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-gray-500">No skills added yet.</div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <SkillsForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
