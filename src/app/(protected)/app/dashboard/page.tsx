"use client";

import ContentBlock from "@/components/ContentBlock";
import EditFormPopup from "@/components/EditFormPopup";
import FormDataDisplay from "@/components/FormDataDisplay";
import PersonalInfoForm from "@/components/forms/PersonalInfoForm";
import IntroText from "@/components/IntroText";
import PersonalInfoSection from "@/components/PersonalInfoSection";
import { useResumeContext } from "@/context/ResumeContext";

export default function Dashboard() {
  const { resumeData } = useResumeContext();

  return (
    <main className="m-4 h-screen w-screen flex flex-col items-center justify-center space-x-10">
      <IntroText />

      {/* <PersonalInfoForm /> */}
      <PersonalInfoSection />
    </main>
  );
}
