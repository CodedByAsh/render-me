"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Portfolio } from "@/lib/types";
import { Button } from "../ui/button";

export default function PortfolioForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setPortfolio } = useResumeContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Portfolio>({
    defaultValues: resumeData?.portfolio || {
      name: "",
      creator: "",
      link: "",
    },
  });

  useEffect(() => {
    if (resumeData?.portfolio) {
      reset(resumeData.portfolio);
    }
  }, [resumeData?.portfolio, reset]);

  const onSubmit = async (data: Portfolio) => {
    await setPortfolio(data);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.portfolio) {
      reset(resumeData.portfolio);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Portfolio</h3>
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
            Portfolio Name
          </label>
          <input
            {...register("name", { required: "Portfolio name is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.name && (
            <span className="text-red-500 text-sm">{errors.name.message}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Creator Name
          </label>
          <input
            {...register("creator", { required: "Creator name is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.creator && (
            <span className="text-red-500 text-sm">
              {errors.creator.message}
            </span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Portfolio Link
          </label>
          <input
            {...register("link", {
              required: "Portfolio link is required",
              pattern: {
                value: /^https?:\/\/\S+$/i,
                message:
                  "Enter a valid URL (starting with http:// or https://)",
              },
            })}
            type="url"
            className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          {errors.link && (
            <span className="text-red-500 text-sm">{errors.link.message}</span>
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
