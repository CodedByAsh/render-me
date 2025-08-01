"use client";

import { Plus, SquarePen, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";

import { handleDeleted } from "@/lib/utils";
import { publicRouteEditorProps, Education } from "@/lib/types";
import EducationForm from "@/components/forms/EducationForm";

type Props = publicRouteEditorProps & {
  data?: Education[];
};

export default function PDFEducationSection({ readOnly, data }: Props) {
  const { resumeData, setEducation } = useResumeContext();
  const education = data ?? resumeData?.education;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  function formatDate(dateStr?: string) {
    if (!dateStr) return "Present";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "Present";
    return date.toLocaleString("en-US", { month: "short", year: "numeric" });
  }

  const openEditModal = (index: number) => {
    setEditIndex(index);
    setIsAddMode(false);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setEditIndex(null);
    setIsAddMode(true);
    setIsModalOpen(true);
  };

  return (
    <div className="w-[350px] md:w-[400px]">
      <div className="flex justify-between items-center mb-4 md:mb-6 ">
        <h2 className="font-bold text-2xl ">Education & Courses</h2>
        {!readOnly && (
          <button className="bg-background p-1 rounded-full cursor-pointer" onClick={openAddModal}>
            <Plus size={22} />
          </button>
        )}
      </div>
      <div className="bg-background p-4 md:p-3 rounded-2xl group relative cursor-pointer">
        {education?.length ? (
          education.map((data, arrayIndex) => (
            <div
              key={arrayIndex}
              className="border-l-2 border-accent pl-4 space-y-1 mb-2 md:mb-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="bg-accent w-40 p-1 rounded-2xl text-center text-sm mb-1">
                    {formatDate(data.startDate)} - {data.endDate ? formatDate(data.endDate) : "Present"}
                  </div>
                  <h3 className="text-xl font-semibold">{data.school}</h3>
                  <p className="text-md">{data.degree}</p>
                </div>
                {!readOnly && (
                  <div className="flex items-start justify-center gap-2">
                    <button className="text-black mr-2 hover:text-accent transition duration-200 cursor-pointer" onClick={() => handleDeleted(arrayIndex, education!, setEducation)}>
                      <Trash2 size={18} />
                    </button>
                    <button
                      onClick={() => openEditModal(arrayIndex)}
                      className="text-black mr-2 hover:text-accent transition duration-200 cursor-pointer"
                    >
                      <SquarePen size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-500">No education information added yet.</div>
        )}
        {/* EditModal */}
        {!readOnly && isModalOpen && (
          <div className="fixed inset-0 bg-overlay/50 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <EducationForm setIsModalOpen={setIsModalOpen} isAddMode={isAddMode} editIndex={editIndex} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
