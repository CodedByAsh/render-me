"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Experience } from "@/lib/types";
import { Button } from "../ui/button";

export default function ExperienceForm({
  setIsModalOpen, 
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setExperience } = useResumeContext();

  // We'll just edit the first experience entry for simplicity.
  const initial =
    resumeData?.experience && resumeData.experience.length > 0
      ? resumeData.experience[0]
      : {
          company: "",
          position: "",
          startDate: "",
          endDate: "",
          description: "",
        };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Experience>({
    defaultValues: initial,
  });

// ExperienceForm.tsx
useEffect(() => {
    reset({
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
    });
  
}, [resumeData?.experience, reset]);

const onSubmit = async (data: Experience) => {
  const updated = resumeData?.experience
    ? [...resumeData.experience, data] // Add new experience to the end
    : [data]; // If none exist, start array
  await setExperience(updated);
  setIsModalOpen(false);
};

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.experience && resumeData.experience.length > 0) {
      reset(resumeData.experience[0]);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Experience</h3>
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
            Company
          </label>
          <input
            {...register("company", { required: "Company is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.company && (
            <span className="text-red-500 text-sm">
              {errors.company.message}
            </span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Position
          </label>
          <input
            {...register("position", { required: "Position is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.position && (
            <span className="text-red-500 text-sm">
              {errors.position.message}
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
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            {...register("description")}
            className="w-full border border-gray-300 rounded-md p-2"
            rows={3}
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
