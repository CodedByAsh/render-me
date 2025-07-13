"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Expertise } from "@/lib/types";
import { Button } from "../ui/button";

export default function ExpertiseForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setExpertise } = useResumeContext();

  // We'll just edit the first expertise entry for simplicity.
  const initial =
    resumeData?.expertise && resumeData.expertise.length > 0
      ? resumeData.expertise[0]
      : { logo: "", area: "", level: "Beginner" as const };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Expertise>({
    defaultValues: initial,
  });

  useEffect(() => {
    if (resumeData?.expertise && resumeData.expertise.length > 0) {
      reset(resumeData.expertise[0]);
    }
  }, [resumeData?.expertise, reset]);

  const onSubmit = async (data: Expertise) => {
    // Replace or add the first expertise entry
    const updated = resumeData?.expertise
      ? [data, ...resumeData.expertise.slice(1)]
      : [data];
    await setExpertise(updated);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.expertise && resumeData.expertise.length > 0) {
      reset(resumeData.expertise[0]);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Expertise</h3>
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
            Area
          </label>
          <input
            {...register("area", { required: "Area is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="e.g. Frontend Development"
          />
          {errors.area && (
            <span className="text-red-500 text-sm">{errors.area.message}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Logo URL
          </label>
          <input
            {...register("logo")}
            type="url"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="https://example.com/logo.png"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Level
          </label>
          <select
            {...register("level", { required: "Level is required" })}
            className="w-full border border-gray-300 rounded-md p-2"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
            <option value="Expert">Expert</option>
          </select>
          {errors.level && (
            <span className="text-red-500 text-sm">{errors.level.message}</span>
          )}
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
