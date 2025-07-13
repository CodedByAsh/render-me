"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import SocialMediaForm from "./forms/SocialMediaForm";

export default function SocialMediaSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const socialMedia = resumeData?.socialMedia || [];

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-[700px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Social Media</h2>
        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>
      {socialMedia.length > 0 ? (
        <ul className="space-y-2">
          {socialMedia.map((item, idx) => (
            <li key={idx}>
              <span className="font-medium text-gray-700">
                {item.platform}:
              </span>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 text-blue-600 underline"
              >
                {item.url}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="text-gray-500">No social media links added yet.</div>
      )}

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
