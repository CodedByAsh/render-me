"use client";

import React, { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { SocialMedia } from "@/lib/types";
import { Button } from "../ui/button";

export default function SocialMediaForm({
  setIsModalOpen,
  isAddMode,
  editIndex,
}: {
  setIsModalOpen: (open: boolean) => void;
  isAddMode: boolean;
  editIndex: number | null;
}) {
  const { resumeData, setSocialMedia } = useResumeContext();

  // We'll just edit the first social media entry for simplicity.
  const initial = useMemo(
    () =>
      isAddMode
        ? { image: "", url: "" }
        : resumeData?.socialMedia && editIndex !== null
        ? resumeData.socialMedia[editIndex]
        : { image: "", url: "" },
    [isAddMode, resumeData?.socialMedia, editIndex]
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SocialMedia>({
    defaultValues: initial,
  });

  useEffect(() => {
    reset(initial);
  }, [reset, initial]);

  const onSubmit = async (data: SocialMedia) => {
    let updated: SocialMedia[];
    if (isAddMode) {
      updated = resumeData?.socialMedia ? [...resumeData.socialMedia, data] : [data];
    } else if (resumeData?.socialMedia && editIndex !== null) {
      updated = resumeData.socialMedia.map((item, idx) =>
        idx === editIndex ? data : item
      );
    } else {
      updated = [data];
    }

    await setSocialMedia(updated);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);

  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{isAddMode ? "Add Social Media" : "Edit Social Media"}</h3>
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
            URL
          </label>
          <input
            {...register("url", {
              required: "URL is required",
              pattern: {
                value: /^https?:\/\/\S+$/i,
                message:
                  "Enter a valid URL (starting with http:// or https://)",
              },
            })}
            type="url"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="https://..."
          />
          {errors.url && (
            <span className="text-red-500 text-sm">{errors.url.message}</span>
          )}
        </div>
                <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Icon
          </label>
          <input
            {...register("image", {
              required: "Icon is required",

            })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="instagram.png"
          />
          {errors.image && (
            <span className="text-red-500 text-sm">{errors.image.message}</span>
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
