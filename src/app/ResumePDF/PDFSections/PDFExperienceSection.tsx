"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";

import { Plus, SquarePen, Trash2 } from "lucide-react";
import { handleDeleted } from "@/lib/utils";
import { publicRouteEditorProps, Experience } from "@/lib/types";
import ExperienceForm from "@/components/forms/ExperienceForm";

type Props = publicRouteEditorProps & {
  data?: Experience[];
};

export default function PDFExperienceSection({ readOnly, data }: Props) {
  const { resumeData, setExperience } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const AddBtnFunc = () => {
    setIsAddMode(true);
    setIsModalOpen(true);
    setEditIndex(null);
  };

  const handleEditBtn = (index: number) => {
    setIsAddMode(false);
    setEditIndex(index);
    setIsModalOpen(true);
  };

  function formatDate(dateStr?: string) {
    if (!dateStr) return "Present";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "Present";
    return date.toLocaleString("en-US", { month: "short", year: "numeric" });
  }

  // Use data prop if provided, otherwise context
  const experience = data ?? resumeData?.experience ?? [];

  return (
    <div style={{ width: "100%", maxWidth: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h2 style={{ fontWeight: "bold", fontSize: 24 }}>Experience</h2>
        {!readOnly && (
          <button
            style={{
              background: "var(--color-background)",
              padding: 4,
              borderRadius: "9999px",
              cursor: "pointer",
            }}
            onClick={AddBtnFunc}
          >
            <Plus size={20} />
          </button>
        )}
      </div>
      {experience && experience.length > 0 ? (
        experience.map((exp, index) => (
          <div
            key={index}
            style={{
              background: "var(--color-background)",
              padding: 16,
              borderRadius: 16,
              marginBottom: 24,
            }}
          >
            <div>
              {/* Layout (single column for PDF reliability) */}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: 8,
                  }}
                >
                  <img
                    src={`/${exp.CompanyLogo}.png`}
                    alt={`${exp.company} logo`}
                    style={{ width: 48, height: 40 }}
                  />
                  <div
                    style={{
                      padding: "4px 16px",
                      background: "var(--color-accent)",
                      borderRadius: 16,
                      fontSize: 14,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <span>
                      {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    marginTop: 4,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "#374151",
                        fontWeight: "bold",
                        fontSize: 20,
                      }}
                    >
                      {exp.position}
                    </span>
                    <span
                      style={{
                        fontWeight: 500,
                        color: "#374151",
                        fontSize: 16,
                      }}
                    >
                      {exp.company}
                    </span>
                  </div>
                  {!readOnly && (
                    <div
                      style={{ display: "flex", gap: 8, marginLeft: 8 }}
                    >
                      <button
                        style={{
                          color: "#000",
                          transition: "color 0.2s",
                          cursor: "pointer",
                        }}
                        onClick={() =>
                          handleDeleted(index, experience, setExperience)
                        }
                      >
                        <Trash2 size={18} />
                      </button>
                      <button
                        style={{
                          color: "#000",
                          transition: "color 0.2s",
                          cursor: "pointer",
                        }}
                        onClick={() => handleEditBtn(index)}
                      >
                        <SquarePen size={18} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div style={{ marginTop: 16, fontWeight: 400 }}>
                <span style={{ color: "#374151" }}>{exp.description}</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <div style={{ color: "#6B7280" }}>No experience available</div>
      )}
      {/* Modal only in editor mode */}
      {!readOnly && isModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(200,198,185,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 50,
          }}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 24,
              width: "100%",
              maxWidth: 400,
              margin: 16,
            }}
          >
            <ExperienceForm
              setIsModalOpen={setIsModalOpen}
              isAddMode={isAddMode}
              editIndex={editIndex}
            />
          </div>
        </div>
      )}
    </div>
  );
}
