"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Experience } from "@/lib/types";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";

export default function ExperienceForm({
  setIsModalOpen,
  isAddMode,
  editIndex, 
}: {
  setIsModalOpen: (open: boolean) => void;
  isAddMode: boolean;
  editIndex: number | null;
}) {
  const { resumeData, setExperience } = useResumeContext();

  

const initial: Experience = useMemo(() => (
  isAddMode
    ? { company: "", position: "", startDate: "", endDate: "", description: "", CompanyLogo: "" }
    : resumeData?.experience && editIndex !== null
      ? resumeData.experience[editIndex]
      : { company: "", position: "", startDate: "", endDate: "", description: "", CompanyLogo: "" }
), [isAddMode, resumeData?.experience, editIndex]);

  const [isPresent, setIsPresent] = useState(!initial.endDate);

  const [startDate, setStartDate] = useState<Date | undefined>(
  initial.startDate ? new Date(initial.startDate) : undefined
);
const [endDate, setEndDate] = useState<Date | undefined>(
  initial.endDate ? new Date(initial.endDate) : undefined
);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Experience>({
    defaultValues: initial,
  });

useEffect(() => {
  reset(initial);
  setStartDate(initial.startDate ? new Date(initial.startDate) : undefined);
  setEndDate(initial.endDate ? new Date(initial.endDate) : undefined);
}, [initial, reset]);

const onSubmit = async (data: Experience) => {
  const payload = {
    ...data,
    startDate: startDate ? startDate.toISOString() : "",
    endDate: isPresent ? "" : endDate ? endDate.toISOString() : "",
  };

  let updated: Experience[] = [];
  if (isAddMode) {
    updated = resumeData?.experience ? [...resumeData.experience, payload] : [payload];
  } else if (resumeData?.experience && editIndex !== null) {
    updated = resumeData.experience.map((item, idx) =>
      idx === editIndex ? payload : item
    );
  } else {
    updated = [payload];
  }

  await setExperience(updated);
  setIsModalOpen(false);
};

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.experience && resumeData.experience.length > 0) {
      reset(resumeData.experience[0]);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{isAddMode ? "Add Experience" : "Edit Experience"}</h3>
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
    Company Logo
  </label>
  <input
    {...register("CompanyLogo")}
    type="text"
    className="w-full border border-gray-300 rounded-md p-2"
    placeholder="company name"
  />
</div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Company
          </label>
          <input
            {...register("company", { required: "Company is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.company && (
            <span className="text-red-500 text-sm">
              {errors.company.message}
            </span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Position
          </label>
          <input
            {...register("position", { required: "Position is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.position && (
            <span className="text-red-500 text-sm">
              {errors.position.message}
            </span>
          )}
        </div>
       <div>
  <label className="block text-sm font-medium text-gray-700 mb-1">
    Start Date
  </label>
  <Popover>
    <PopoverTrigger asChild>
      <Button
        
        data-empty={!startDate}
        className="data-[empty=true]:text-muted-foreground w-full justify-start text-left font-normal border border-gray-300 rounded-md "
        type="button"
      >
        {startDate ? startDate.toLocaleDateString() : <span>Pick a date</span>}
      </Button>
    </PopoverTrigger>
    <PopoverContent className="w-auto p-0">
     <Calendar
  mode="single"
  selected={startDate}
  captionLayout="dropdown" 
  onSelect={setStartDate}
/>
    </PopoverContent>
  </Popover>
</div>
<div>
  <div className="flex items-center mb-1">
    <label className="block text-sm font-medium text-gray-700">
      End Date
    </label>
    <label className="flex items-center text-sm ml-4">
      <input
        type="checkbox"
        checked={isPresent}
        onChange={e => {
          setIsPresent(e.target.checked);
          if (e.target.checked) setEndDate(undefined);
        }}
        className="mr-1"
      />
      Present
    </label>
  </div>
  <div className="flex items-center gap-2">
    <Popover>
      <PopoverTrigger asChild>
        <Button
          data-empty={!endDate || isPresent}
          className="data-[empty=true]:text-muted-foreground w-full justify-start text-left font-normal border border-gray-300 rounded-md"
          type="button"
          disabled={isPresent}
        >
          {isPresent
            ? <span>Present</span>
            : endDate
              ? endDate.toLocaleDateString()
              : <span>Pick a date</span>
          }
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={endDate}
          captionLayout="dropdown"
          onSelect={setEndDate}
        />
      </PopoverContent>
    </Popover>
  </div>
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
