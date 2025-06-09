"use client";

import RequireAuth from "@/components/RequireAuth";
import { FormValue } from "@/lib/types";
import { useState } from "react";

import { useForm } from "react-hook-form";

export default function Dashboard() {
  const [submittedData, setSubmittedData] = useState<FormValue | null>(null);

  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "Ashley Williams",
      email: "codedbyash@gmail.com",
      contact: "0615494028",
    },
  });

  const onSubmit = (data: FormValue) => {
    console.log("submitted", data);
    const user = {
      name: data.name,
      email: data.email,
      contact: data.contact,
    };
    setSubmittedData(user);
  };

  return (
    <RequireAuth>
      <main className="m-4 h-screen w-screen flex items-center justify-center space-x-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold mb-4">Your Info</h1>
          <p> Name: {submittedData?.name}</p>
          <p> Email: {submittedData?.email} </p>
          <p> Contact number: {submittedData?.contact}</p>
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
