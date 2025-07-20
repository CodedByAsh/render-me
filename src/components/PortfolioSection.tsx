"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Plus, SquarePen } from "lucide-react";
import PortfolioForm from "./forms/PortfolioForm";

export default function PortfolioSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const portfolio = resumeData?.portfolio;

  return (
    <div className="w-[300px]">
      <div className="flex justify-between items-center mb-10">
        <h2 className="font-bold text-2xl">Portfolio</h2>
        <button
          className="text-black mr-2 hover:text-accent transition duration-200"
          onClick={openModal}
        >
          <SquarePen />
        </button>
      </div>
    {portfolio ? (      <div className="space-y-1">
        <h3 className="text-xl font-bold">{portfolio.name}</h3>
        <p className="text-gray-600">{portfolio.creator}</p>
        <a href={portfolio.link} target="_blank" rel="noopener noreferrer" className="text-accent underline break-all">
          {portfolio.link}
        </a>
      </div>) : (
      <div className="text-gray-500">No portfolio available</div>
      )}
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