"use client";

import { useContextFormData } from "@/context/formDataContext";
import React from "react";

export default function UserData() {
  const { resumeData } = useContextFormData();
  const { name, email, contact } = resumeData || {};
  return (
    <>
      <p> Name: {name}</p>
      <p> Email: {email} </p>
      <p> Contact number: {contact}</p>
    </>
  );
}
