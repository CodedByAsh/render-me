"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { SquarePen } from "lucide-react";
import PortfolioForm from "../forms/PortfolioForm";
import { publicRouteEditorProps } from "@/lib/types";

export default function PortfolioSection({readOnly}: publicRouteEditorProps) {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const portfolio = resumeData?.portfolio;

  return (
    <div >
      <div className="flex md:justify-between items-center mb-4 md:mb-6 gap-4 md:gap-0 ">
        <h2 className="font-bold text-2xl">Portfolio</h2>
        {!readOnly && (
        <button
          className="text-black md:mr-2 hover:text-accent transition duration-200 cursor-pointer"
          onClick={openModal}
        >
          <SquarePen className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        )}

      </div>
    {portfolio ? (      <div className="md:space-y-1">
        <h3 className="text-md md:text-xl font-bold">{portfolio.name}</h3>
        <p className="text-gray-600 text-md">{portfolio.creator}</p>
        <a href={portfolio.link} target="_blank" rel="noopener noreferrer" className="text-black underline break-all text-sm">
          {portfolio.link}
        </a>
      </div>) : (
      <div className="text-gray-500">No portfolio available</div>
      )}
        {isModalOpen && (
          <div className="fixed inset-0 bg-overlay/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <PortfolioForm setIsModalOpen={setIsModalOpen} />
            </div>
          </div>
        )}
      
    </div>
  );
}