"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Education } from "@/lib/types";
import { Button } from "../ui/button";

export default function EducationForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setEducation } = useResumeContext();

  // We'll just edit the first education entry for simplicity.
  const initial =
    resumeData?.education && resumeData.education.length > 0
      ? resumeData.education[0]
      : { school: "", degree: "", startDate: "", endDate: "" };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Education>({
    defaultValues: initial,
  });

  useEffect(() => {
    if (resumeData?.education && resumeData.education.length > 0) {
      reset(resumeData.education[0]);
    }
  }, [resumeData?.education, reset]);

  const onSubmit = async (data: Education) => {
    // Replace or add the first education entry
    const updated = resumeData?.education
      ? [data, ...resumeData.education.slice(1)]
      : [data];
    await setEducation(updated);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.education && resumeData.education.length > 0) {
      reset(resumeData.education[0]);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Education</h3>
        <button
          onClick={closeModal}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            School
          </label>
          <input
            {...register("school", { required: "School is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.school && (
            <span className="text-red-500 text-sm">
              {errors.school.message}
            </span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Degree
          </label>
          <input
            {...register("degree", { required: "Degree is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.degree && (
            <span className="text-red-500 text-sm">
              {errors.degree.message}
            </span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <input
            {...register("startDate", { required: "Start date is required" })}
            type="month"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.startDate && (
            <span className="text-red-500 text-sm">
              {errors.startDate.message}
            </span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Date
          </label>
          <input
            {...register("endDate")}
            type="month"
            className="w-full border border-gray-300 rounded-md p-2"
          />
        </div>
        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded flex-1"
          >
            Save Changes
          </Button>
          <Button
            type="button"
            onClick={closeModal}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </>
  );
}
