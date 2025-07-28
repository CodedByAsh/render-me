"use client";

import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "../ui/button";
import { Skill } from "@/lib/types";

type SkillInput = {
  image: string;
  title: string;
  level: number;
};

export default function SkillsForm({
  setIsModalOpen,
  isAddMode,
  editIndex
}: {
  setIsModalOpen: (open: boolean) => void;
  isAddMode: boolean;
  editIndex: number | null;
}) {
  const { resumeData, setSkills } = useResumeContext();
  const initialFormValue = useMemo(
    () =>
      isAddMode
        ? { image: "", title: "", level: 0 }
        : resumeData?.skills && editIndex !== null
        ? resumeData.skills[editIndex]
        : { image: "", title: "", level: 0 },
    [isAddMode, resumeData?.skills, editIndex]
  );

  const heading = isAddMode ? "Add Skill" : "Edit Skill";

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SkillInput>({
    defaultValues: initialFormValue,
  });

  useEffect(() => {
    reset(initialFormValue);
  }, [reset, initialFormValue]);

  const onSubmit = async (data: SkillInput) => {
    const newSkill: Skill = {
      image: data.image,
      title: data.title,
      level: Number(data.level),
    };

    let updatedSkills: Skill[];
    if (isAddMode) {
      updatedSkills = resumeData?.skills ? [...resumeData.skills, newSkill] : [newSkill];
    } else if (resumeData?.skills && editIndex !== null) {
      updatedSkills = resumeData.skills.map((item, idx) =>
        idx === editIndex ? newSkill : item
      );
    } else {
      updatedSkills = [newSkill];
    }

    await setSkills(updatedSkills);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    reset({ image: "", title: "", level: 0 });
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{heading}</h3>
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
           Icon
          </label>
          <input
            {...register("image", { required: "Icon is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="skill"
          />
          {errors.image && (
            <span className="text-red-500 text-sm">{errors.image.message}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Skill Title
          </label>
          <input
            {...register("title", { required: "Skill title is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="e.g. JavaScript"
          />
          {errors.title && (
            <span className="text-red-500 text-sm">{errors.title.message}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Level (%)
          </label>
          <input
            {...register("level", {
              required: "Level is required",
              min: { value: 0, message: "Minimum is 0" },
              max: { value: 100, message: "Maximum is 100" },
              valueAsNumber: true,
            })}
            type="number"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="e.g. 80"
          />
          {errors.level && (
            <span className="text-red-500 text-sm">{errors.level.message}</span>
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
