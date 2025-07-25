"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { About } from "@/lib/types";
import { Button } from "../ui/button";

export default function AboutForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setAbout } = useResumeContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<About>({
    defaultValues: resumeData?.about || { summary: "" },
  });

  useEffect(() => {
    if (resumeData?.about) {
      reset(resumeData.about);
    }
  }, [resumeData?.about, reset]);

  const onSubmit = async (data: About) => {
    await setAbout(data);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.about) {
      reset(resumeData.about);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit About</h3>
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
            About You
          </label>
          <textarea
            {...register("summary", { required: "This field is required" })}
            rows={5}
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Write something about yourself..."
          />
          {errors.summary && (
            <span className="text-red-500 text-sm">
              {errors.summary.message}
            </span>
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
