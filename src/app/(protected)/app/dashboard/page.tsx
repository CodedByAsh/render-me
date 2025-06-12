"use client";

import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/lib/authContext";
import { db } from "@/lib/firebase";
import { ResumeInfo } from "@/lib/types";
import { useResumeData } from "@/lib/utils";
import { doc, setDoc } from "firebase/firestore";

import { useForm } from "react-hook-form";

export default function Dashboard() {
  const { user } = useAuth();
  const { resumeData, setResumeData } = useResumeData();
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm();

  const onSubmit = async (formData: ResumeInfo) => {
    if (!user) {
      return;
    }

    try {
      await setDoc(doc(db, "resume", user.uid), {
        ...formData,
        uid: user.uid,
      });
      console.log("User data saved successfully");
    } catch (error) {
      console.error("Error saving user data:", error);
      return;
    }
    setResumeData(formData);
    console.log("submitted", formData);
  };

  return (
    <RequireAuth>
      <main className="m-4 h-screen w-screen flex items-center justify-center space-x-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold mb-4">Your Info</h1>
          <p> Name: {resumeData?.name}</p>
          <p> Email: {resumeData?.email} </p>
          <p> Contact number: {resumeData?.contact}</p>
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-2 "
        >
          <label htmlFor="name">Name</label>
          <input
            {...register("name", { required: true })}
            type="text"
            className="border border-gray-300 rounded-md p-2"
          />
          {errors.name && (
            <span className="text-red-500">Name is required</span>
          )}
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

          <button
            type="submit"
            className="bg-black text-white p-3 mt-5 rounded-md"
          >
            Edit form
          </button>
        </form>
      </main>
    </RequireAuth>
  );
}
