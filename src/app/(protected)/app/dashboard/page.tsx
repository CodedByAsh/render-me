"use client";

import RequireAuth from "@/components/RequireAuth";
import React from "react";

export default function Dashboard() {
  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log(e);

    const formData = new FormData();
  };
  return (
    <RequireAuth>
      <main className="m-4 h-screen w-screen flex items-center justify-center space-x-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold mb-4">Your Info</h1>
          <p> Name: Ashley Williams</p>
          <p> Email: codedbyash@gmail.com </p>
          <p> Contact number: 0615494028</p>
        </div>

        <form action="" className="flex flex-col gap-2 ">
          <label htmlFor="name">Name</label>
          <input
            type="name"
            className="border border-gray-300 rounded-md p-2"
          />
          <label htmlFor="email">Email</label>
          <input
            type="email"
            className="border border-gray-300 rounded-md p-2"
          />
          <label htmlFor="contact">Contact Number</label>
          <input type="tel" className="border border-gray-300 rounded-md p-2" />

          <button
            onClick={(e) => handleFormSubmit(e)}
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
