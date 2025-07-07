"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Hobby } from "@/lib/types";
import { Button } from "../ui/button";

export default function HobbyForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setHobbies } = useResumeContext();

  // We'll just edit the first hobby entry for simplicity.
  const initial =
    resumeData?.hobbies && resumeData.hobbies.length > 0
      ? resumeData.hobbies[0]
      : { name: "", description: "" };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Hobby>({
    defaultValues: initial,
  });

  useEffect(() => {
    if (resumeData?.hobbies && resumeData.hobbies.length > 0) {
      reset(resumeData.hobbies[0]);
    }
  }, [resumeData?.hobbies, reset]);

  const onSubmit = async (data: Hobby) => {
    // Replace or add the first hobby entry
    const updated = resumeData?.hobbies
      ? [data, ...resumeData.hobbies.slice(1)]
      : [data];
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
        <h3 className="text-lg font-semibold">Edit Hobby</h3>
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
