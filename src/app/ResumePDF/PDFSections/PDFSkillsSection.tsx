"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";

import { Plus, SquarePen, Trash2 } from "lucide-react";
import { handleDeleted } from "@/lib/utils";
import { publicRouteEditorProps, Skill } from "@/lib/types";

import { TooltipArrow, TooltipContent, TooltipTrigger } from "@radix-ui/react-tooltip";
import { Tooltip } from "@/components/ui/tooltip";
import SkillsForm from "@/components/forms/SkillsForm";

type Props = publicRouteEditorProps & {
  data?: Skill[];
};

export default function PDFSkillsSection({ readOnly, data }: Props) {
  const { resumeData, setSkills } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const AddSkillBtn = () => {
    setIsAddMode(true);
    setIsModalOpen(true);
    setEditIndex(null);
  };

  const EditSkillBtn = (index: number) => {
    setIsAddMode(false);
    setEditIndex(index);
    setIsModalOpen(true);
  };

  // Use data prop if provided, otherwise context
  const skills = data ?? resumeData?.skills ?? [];

  return (
    <div className="w-[350px] md:w-[400px]">
      <div className="flex justify-between items-center mb-4 md:mb-6">
        <h2 className="font-bold text-2xl">Skills</h2>
        {!readOnly && (
          <button className=" bg-background p-1 rounded-full cursor-pointer" onClick={() => AddSkillBtn()}>
            <Plus size={22} />
          </button>
        )}
      </div>
      <div className="bg-background p-3 rounded-2xl group relative">
        {skills.length ? (
          skills.map((data, arrayIndex) => (
            <div key={arrayIndex}>
              <div>
                <div className="flex items-center w-full gap-8 mb-5 ">
                  {/* Skill Icon */}
                  <img src={`/${data.image}.svg`} alt={data.title} className="w-8 h-8 rounded" />
                  {/* Skill Title Centered */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span style={{ fontWeight: "semi-bold", display: "inline-block", width: "150px", color: "#222", cursor: "pointer" }}>
                        {data.title}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="bg-black text-white px-3 py-1 rounded shadow-lg text-xs w-25 text-center">
                      {`${data.level}%`}
                      <TooltipArrow className="fill-black" />
                    </TooltipContent>
                  </Tooltip>
                  {/* Percentage Bar */}
                  {readOnly ? (
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", width: "300px" }}>
                      <div style={{
                        width: "100%",
                        height: "10px",
                        background: "#e5e7eb",
                        borderRadius: "9999px",
                        overflow: "hidden"
                      }}>
                        <div
                          style={{
                            height: "100%",
                            background: "#FEE12B",
                            borderRadius: "9999px",
                            width: `${data.level}%`
                          }}
                        ></div>
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", width: "100px" }}>
                      <div style={{
                        width: "100%",
                        height: "8px",
                        background: "#e5e7eb",
                        borderRadius: "9999px",
                        overflow: "hidden"
                      }}>
                        <div
                          style={{
                            height: "100%",
                            background: "#FEE12B",
                            borderRadius: "9999px",
                            width: `${data.level}%`
                          }}
                        ></div>
                      </div>
                    </div>
                  )}
                  {!readOnly && (
                    <div className="flex items-center ml-auto gap-4">
                      <button
                        onClick={() => handleDeleted(arrayIndex, skills, setSkills)}
                        className="ml-auto text-black  hover:text-accent transition duration-200"
                        title="Delete skill"
                      >
                        <Trash2 size={18} />
                      </button>
                      <button
                        className="text-black  hover:text-accent transition duration-200"
                        onClick={() => EditSkillBtn(arrayIndex)}
                      >
                        <SquarePen size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-gray-500">No skills information added yet.</div>
        )}

        {isModalOpen && (
          <div className="fixed inset-0 bg-overlay/50 bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
              <SkillsForm setIsModalOpen={setIsModalOpen} isAddMode={isAddMode} editIndex={editIndex} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
