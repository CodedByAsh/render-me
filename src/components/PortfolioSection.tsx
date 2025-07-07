"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import PortfolioForm from "./forms/PortfolioForm";

export default function PortfolioSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const portfolio = resumeData?.portfolio;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Portfolio</h2>
        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>

      {/* Display Current Data */}
      {/* {portfolio ? ( */}
      <div className="space-y-3">
        <div>
          <span className="font-medium text-gray-700">CodedByAsh.co.za</span>
        </div>
        <div>
          <span className="text-gray-900">Ashley Williams</span>
        </div>
        <div>
          <a
            href="https://codedbyash.co.za/"
            target="_blank"
            rel="noopener noreferrer"
            className=" text-blue-600 underline"
          >
            https://codedbyash.co.za/
          </a>
        </div>
      </div>
      {/* ) : (
        <div className="text-gray-500">No portfolio information added yet.</div>
      )} */}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <PortfolioForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
