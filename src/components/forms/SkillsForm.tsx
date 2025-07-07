"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "../ui/button";

type SkillsInput = {
  skills: string;
};

export default function SkillsForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setSkills } = useResumeContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SkillsInput>({
    defaultValues: {
      skills: resumeData?.skills ? resumeData.skills.join(", ") : "",
    },
  });

  useEffect(() => {
    if (resumeData?.skills) {
      reset({ skills: resumeData.skills.join(", ") });
    }
  }, [resumeData?.skills, reset]);

  const onSubmit = async (data: SkillsInput) => {
    // Split by comma and trim whitespace
    const skillsArray = data.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    await setSkills(skillsArray);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.skills) {
      reset({ skills: resumeData.skills.join(", ") });
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Skills</h3>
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
            Skills (comma separated)
          </label>
          <input
            {...register("skills", {
              required: "Please enter at least one skill",
            })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="e.g. JavaScript, React, CSS"
          />
          {errors.skills && (
            <span className="text-red-500 text-sm">
              {errors.skills.message}
            </span>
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
