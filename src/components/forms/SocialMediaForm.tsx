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
  const initial = {
    image: "",
    url: "",
  };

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
      reset({
        image: "",
        url: "",
     });
    }
  }, [resumeData?.socialMedia, reset]);

  const onSubmit = async (data: SocialMedia) => {
    // Replace or add the first social media entry
   const updated = resumeData?.socialMedia ? [...resumeData.socialMedia, data] : [data];
   await setSocialMedia(updated);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);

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
            Platform Logo
          </label>
          <input
            {...register("image", {
              required: "image is required",
              
            })}
            type="url"
            className="w-full border border-gray-300 rounded-md p-2"
            placeholder="Instagram"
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
