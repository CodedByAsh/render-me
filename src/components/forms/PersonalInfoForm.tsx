"use client";

import { useResumeContext } from "@/context/ResumeContext";
import { PersonalInfo } from "@/lib/types";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "../ui/button";

export default function PersonalInfoForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const { resumeData, setPersonalInfo } = useResumeContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PersonalInfo>({
    defaultValues: resumeData?.personalInfo,
  });

  useEffect(() => {
    if (resumeData?.personalInfo) {
      reset(resumeData.personalInfo);
    }
  }, [resumeData?.personalInfo, reset]);

  const onSubmit = (data: PersonalInfo) => {
    setPersonalInfo(data);
    if (onSuccess) onSuccess();
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 ">
        <label htmlFor="name">Name</label>
        <input
          {...register("name", { required: true })}
          type="text"
          className="border border-gray-300 rounded-md p-2"
        />
        {errors.name && <span className="text-red-500">Name is required</span>}
        <label htmlFor="email">Email</label>
        <input
          {...register("email", { required: true })}
          type="email"
          className="border border-gray-300 rounded-md p-2"
        />
        {errors.email && (
          <span className="text-red-500">Email is required</span>
        )}
        <label htmlFor="contact">Contact Number</label>
        <input
          {...register("contact", { required: true })}
          type="tel"
          className="border border-gray-300 rounded-md p-2"
        />
        <Button
          type="submit"
          className="bg-black text-white py-4 px-12 rounded-xl"
        >
          Save changes
        </Button>
      </form>
    </div>
  );
}
