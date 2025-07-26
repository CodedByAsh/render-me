"use client"

import PersonalInfoSection from "@/components/sections/PersonalInfoSection";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function page() {

  const { uid } = useParams();
  const [resumeData, setResumeData] = useState(null);
  

    useEffect(() => {
    fetch(`/api/resume?uid=${uid}`)
      .then(res => res.json())
      .then(data => setResumeData(data));
  }, [uid]);

   if (!resumeData) return <div>Loading...</div>;


    return (
    <div className="grid grid-cols-3 py-6 gap-12 max-w-6xl mx-auto">
      {/* Render sections, passing resumeData as props */}
      {/* Make sure your sections can accept resumeData as a prop */}
      <PersonalInfoSection resumeData={resumeData} readOnly />
      {/* ...other sections... */}
    </div>
  );
}
