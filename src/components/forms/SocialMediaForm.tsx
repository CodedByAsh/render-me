"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { SocialMedia } from "@/lib/types";
import { Button } from "../ui/button";

export default function SocialMediaForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setSocialMedia } = useResumeContext();

  // We'll just edit the first social media entry for simplicity.
  const initial =
    resumeData?.socialMedia && resumeData.socialMedia.length > 0
      ? resumeData.socialMedia[0]
      : { platform: "", url: "" };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SocialMedia>({
    defaultValues: initial,
  });

  useEffect(() => {
    if (resumeData?.socialMedia && resumeData.socialMedia.length > 0) {
      reset(resumeData.socialMedia[0]);
    }
  }, [resumeData?.socialMedia, reset]);

  const onSubmit = async (data: SocialMedia) => {
    // Replace or add the first social media entry
    const updated = resumeData?.socialMedia
      ? [data, ...resumeData.socialMedia.slice(1)]
      : [data];
    await setSocialMedia(updated);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.socialMedia && resumeData.socialMedia.length > 0) {
      reset(resumeData.socialMedia[0]);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Social Media</h3>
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
            Platform
          </label>
          <input
            {...register("platform", { required: "Platform is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="e.g. Twitter, LinkedIn"
          />
          {errors.platform && (
            <span className="text-red-500 text-sm">
              {errors.platform.message}
            </span>
          )}
        </div>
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
