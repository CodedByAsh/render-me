"use client";

import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Hobby } from "@/lib/types";
import { Button } from "../ui/button";

export default function HobbyForm({
  setIsModalOpen,
  isAddMode,
  editIndex,
}: {
  setIsModalOpen: (open: boolean) => void;
  isAddMode: boolean;
  editIndex: number | null;
}) {
  const { resumeData, setHobbies } = useResumeContext();

  const initial = useMemo(
    () =>
      isAddMode
        ? { name: "", icon: "" }
        : resumeData?.hobbies && editIndex !== null
        ? resumeData.hobbies[editIndex]
        : { name: "", icon: "" },
    [isAddMode, resumeData?.hobbies, editIndex]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Hobby>({
    defaultValues: initial,
  });

  useEffect(() => {
    reset(initial);
  }, [reset, initial]);

  const onSubmit = async (data: Hobby) => {
    let updated: Hobby[];
    if (isAddMode) {
      updated = resumeData?.hobbies ? [...resumeData.hobbies, data] : [data];
    } else if (resumeData?.hobbies && editIndex !== null) {
      updated = resumeData.hobbies.map((item, idx) =>
        idx === editIndex ? data : item
      );
    } else {
      updated = [data];
    }
    await setHobbies(updated);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.hobbies && resumeData.hobbies.length > 0) {
      reset(resumeData.hobbies[0]);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">
          {isAddMode ? "Add Hobby" : "Edit Hobby"}
        </h3>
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
            Hobby Name
          </label>
          <input
            {...register("name", { required: "Hobby name is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name.message}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Icon
          </label>
          <input
            {...register("icon")}
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="Hobby"
          />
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
