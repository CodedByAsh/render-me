"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Education } from "@/lib/types";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";

export default function EducationForm({
  setIsModalOpen, isAddMode, editIndex
}: {
  setIsModalOpen: (open: boolean) => void;
  isAddMode: boolean;
  editIndex: number | null;
}) {
  const { resumeData, setEducation } = useResumeContext();
  const [startDate, setStartDate] = useState<Date | undefined>();
  const [endDate, setEndDate] = useState<Date | undefined>();
  const [isPresent, setIsPresent] = useState(false);

  const initialFormValue = isAddMode
    ? { school: "", degree: "", startDate: "", endDate: "" }
    : resumeData?.education && editIndex !== null
      ? resumeData.education[editIndex]
      : { school: "", degree: "", startDate: "", endDate: "" };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<Education>({
    defaultValues: initialFormValue,
  });


  // Use effect is setting the form values when button is clicked to the existing data if it is edit mode or empty if adding
  useEffect(() => {
    if(isAddMode){
      reset({ school: "", degree: "", startDate: "", endDate: "" });
    } else if (resumeData?.education && editIndex !== null) {
      reset(resumeData.education[editIndex]);
    }
  }, [resumeData?.education, reset, isAddMode, editIndex]);
  
const onSubmit = async (data: Education) => {
  const payload = {
    ...data,
    startDate: startDate ? startDate.toISOString() : "",
    endDate: isPresent ? "" : endDate ? endDate.toISOString() : "",
  };
  let updated: Education[];
  if (isAddMode) {
    updated = resumeData?.education ? [...resumeData.education, payload] : [payload];
  } else if (resumeData?.education && editIndex !== null) {
    updated = resumeData.education.map((item, idx) =>
      idx === editIndex ? payload : item
    );
  } else {
    updated = [payload];
  }
  await setEducation(updated);
  setIsModalOpen(false);
};

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.education && resumeData.education.length > 0) {
      reset(resumeData.education[0]);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">{isAddMode ? "Add to your" : "Edit your"} Education </h3>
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
            School
          </label>
          <input
            {...register("school", { required: "School is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.school && (
            <span className="text-red-500 text-sm">
              {errors.school.message}
            </span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Degree
          </label>
          <input
            {...register("degree", { required: "Degree is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.degree && (
            <span className="text-red-500 text-sm">
              {errors.degree.message}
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
