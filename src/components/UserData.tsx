"use client";

import { useContextFormData } from "@/context/formDataContext";

import React from "react";

export default function UserData() {
  const { userPersonalInfo } = useContextFormData();
  const { name, email, contact } = userPersonalInfo!;

  return (
    <>
      <p> Name: {name}</p>
      <p> Email: {email} </p>
      <p> Contact number: {contact}</p>
    </>
  );
}
