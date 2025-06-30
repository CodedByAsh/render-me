"use client";

import { useResumeData } from "@/hooks/useResumeApi";
import { useAuth } from "@/lib/authContext";
import { ResumeInfo } from "@/lib/types";
import React, { createContext, useContext } from "react";

type FormDataContextType = {
  userPersonalInfo: ResumeInfo | null;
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
  const { userPersonalInfo, updateResumeData, loading } = useResumeData(
    user!.uid
  );

  return (
    <FormDataContext.Provider
      value={{ userPersonalInfo, updateResumeData, loading }}
    >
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
