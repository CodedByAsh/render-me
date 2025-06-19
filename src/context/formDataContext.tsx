"use client";

import { useResumeData } from "@/hooks/useResumeApi";
import { useAuth } from "@/lib/authContext";
import { ResumeInfo } from "@/lib/types";
import React, { createContext, useContext } from "react";

type FormDataContextType = {
  resumeData: ResumeInfo | null;
  updateResumeData: (data: ResumeInfo) => void;
  loading: boolean;
};

const FormDataContext = createContext<FormDataContextType | undefined>(
  undefined
);

export const FormDataProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { user } = useAuth();
  if (!user) return null;
  const { resumeData, updateResumeData, loading } = useResumeData(user!.uid);

  return (
    <FormDataContext.Provider value={{ resumeData, updateResumeData, loading }}>
      {children}
    </FormDataContext.Provider>
  );
};

export const useContextFormData = () => {
  const context = useContext(FormDataContext);
  if (!context) {
    throw new Error(
      "useContextFormData must be used within a FormDataProvider"
    );
  }
  return context;
};
