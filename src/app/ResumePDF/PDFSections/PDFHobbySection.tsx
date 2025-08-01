"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";

import { Plus, SquarePen, Trash2 } from "lucide-react";
import { handleDeleted } from "@/lib/utils";
import { publicRouteEditorProps, Hobby } from "@/lib/types";
import HobbyForm from "@/components/forms/HobbyForm";

type Props = publicRouteEditorProps & {
  data?: Hobby[];
};

export default function PDFHobbySection({ readOnly, data }: Props) {
  const { resumeData, setHobbies } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  // Use data prop if provided, otherwise context
  const hobbies = data ?? resumeData?.hobbies ?? [];

  const handleOpenAddModal = () => {
    setIsAddMode(true);
    setIsModalOpen(true);
    setEditIndex(null);
  };

  const handleEditModal = (index: number) => {
    setIsAddMode(false);
    setEditIndex(index);
    setIsModalOpen(true);
  };

  return (
    <div className="w-[350px] md:w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-bold text-2xl">Hobbies & Interests</h2>
        {!readOnly && (
          <button
            className="bg-background p-1 rounded-full cursor-pointer"
            onClick={handleOpenAddModal}
          >
            <Plus size={20} />
          </button>
        )}
      </div>
      <div className="bg-background px-4 py-8 rounded-2xl ">
        {hobbies.length > 0 ? (
          <div className="flex flex-col gap-6 justify-center">
            {hobbies.map((hobby, index) => (
              <div key={index} className="flex items-center gap-4 ">
                <img src={`/${hobby.icon}.png`} alt={hobby.name} className="w-10 h-10 p-2 bg-accent rounded-full"/>
                <h3 className="text-lg font-normal">{hobby.name}</h3>
                {!readOnly && (
                  <div className="flex items-center gap-2 ml-auto">
                    <button className="text-black hover:text-accent transition duration-200 cursor-pointer"
                      onClick={() => handleDeleted(index, hobbies, setHobbies)}>
                      <Trash2 size={18}/>
                    </button>
                    <button className="text-black hover:text-accent transition duration-200 cursor-pointer"
                      onClick={() => handleEditModal(index)}>
                      <SquarePen size={18}/>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No hobbies added yet.</p>
        )}
      </div>
      {/* Modal only in editor mode */}
      {!readOnly && isModalOpen && (
        <div className="fixed inset-0 bg-overlay/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <HobbyForm setIsModalOpen={setIsModalOpen} isAddMode={isAddMode} editIndex={editIndex} />
          </div>
        </div>
      )}
    </div>
  );
}
