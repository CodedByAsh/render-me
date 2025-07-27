"use client";

import { useResumeContext } from "@/context/ResumeContext";
import { PersonalInfo } from "@/lib/types";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";

export default function PersonalInfoForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setPersonalInfo } = useResumeContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PersonalInfo>({
    defaultValues: resumeData?.personalInfo || {
      name: "",
      title: "",
      profilePicture: "",
    },
  });

  // Update form when resumeData changes
  useEffect(() => {
    if (resumeData?.personalInfo) {
      reset(resumeData.personalInfo);
    }
  }, [resumeData?.personalInfo, reset]);

  const onSubmit = async (data: PersonalInfo) => {
    await setPersonalInfo(data);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.personalInfo) {
      reset(resumeData.personalInfo);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Personal Information</h3>
        <button
          onClick={closeModal}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Name
          </label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name.message}</span>
          )}
        </div>

        <div>
          <label
            
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Job Title
          </label>
          <input
            {...register("title", {
              required: "Job title is required",
            })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.title && (
            <span className="text-red-500 text-sm">{errors.title.message}</span>
          )}
        </div>
                <div>
          <label
            
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Profile Image
          </label>
          <input
            {...register("profilePicture", {
              required: "Profile image is required",

            })}
            placeholder="Profile image"
            type="text"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.profilePicture && (
            <span className="text-red-500 text-sm">{errors.profilePicture.message}</span>
          )}
        </div>




        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            className="bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded flex-1"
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
