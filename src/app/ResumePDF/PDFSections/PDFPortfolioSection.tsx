"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { SquarePen } from "lucide-react";

import { publicRouteEditorProps, Portfolio } from "@/lib/types";
import PortfolioForm from "@/components/forms/PortfolioForm";

type Props = publicRouteEditorProps & {
  data?: Portfolio;
};

export default function PDFPortfolioSection({ readOnly, data }: Props) {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  // Use data prop if provided, otherwise context
  const portfolio = data ?? resumeData?.portfolio;

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 24,
          gap: 16,
          justifyContent: "space-between",
        }}
      >
        <h2 style={{ fontWeight: "bold", fontSize: 24 }}>Portfolio</h2>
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
            <SquarePen style={{ width: 24, height: 24 }} />
          </button>
        )}
      </div>
      {portfolio ? (
        <div>
          <h3 style={{ fontSize: 18, fontWeight: "bold" }}>{portfolio.name}</h3>
          <p style={{ color: "#4B5563", fontSize: 16 }}>{portfolio.creator}</p>
          <a
            href={portfolio.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#000",
              textDecoration: "underline",
              wordBreak: "break-all",
              fontSize: 14,
              display: "inline-block",
              marginTop: 4,
            }}
          >
            {portfolio.link}
          </a>
        </div>
      ) : (
        <div style={{ color: "#6B7280" }}>No portfolio available</div>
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
            <PortfolioForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}