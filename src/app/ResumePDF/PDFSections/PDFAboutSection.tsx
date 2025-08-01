"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { SquarePen } from "lucide-react";
import { publicRouteEditorProps, About } from "@/lib/types";
import AboutForm from "@/components/forms/AboutForm";

type Props = publicRouteEditorProps & {
  data?: About;
};

export default function PDFAboutSection({ readOnly, data }: Props) {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  // Use data prop if provided, otherwise context
  const about = data ?? resumeData?.about;

  return (
    <div style={{ width: "100%" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <h2 style={{ fontWeight: "bold", fontSize: 24 }}>Profile</h2>
        {!readOnly && (
          <button
            style={{
              color: "#000",
              marginRight: 8,
              transition: "color 0.2s",
              cursor: "pointer",
              background: "none",
              border: "none",
              padding: 0,
            }}
            onClick={openModal}
          >
            <SquarePen />
          </button>
        )}
      </div>
      <div
        style={{
          background: "var(--color-background)",
          padding: 16,
          borderRadius: 16,
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <p style={{ color: "#111827", margin: 0 }}>
          {about?.summary ||
            "No summary provided. Please add your profile summary."}
        </p>
      </div>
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
            <AboutForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
