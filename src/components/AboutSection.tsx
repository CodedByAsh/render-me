"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import AboutForm from "./forms/AboutForm";
import { SquarePen } from "lucide-react";

export default function AboutSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const about = resumeData?.about;

  return (
     <div className=" h-full">
       <div className="flex justify-between items-center mb-6">
         <h2 className="font-bold text-2xl">Profile</h2>
         <button
           className="text-black mr-2 hover:text-accent transition duration-200"
           onClick={openModal}
         >
           <SquarePen />
         </button>
       </div>
      {/* Display Current Data */}
      {/* {about?.summary ? ( */}
      <div className="bg-background w-[700px] p-4 rounded-2xl space-y-4">
      <p className="text-gray-900">
        Even before brunch was cool, I was crafting code with artisan precision
        and sipping single-origin coffee. Fueled by creativity and a love for
        all things digital, I blend modern tech stacks with vintage vibes to
        build experiences that are as smooth as a vinyl record. When I’m not
        coding, you’ll find me exploring indie bookstores, sketching ideas in my
        Moleskine, or hunting for the city’s best pour-over.
      </p>
      </div>

      {/* ) : (<div className="text-gray-500">No about information added yet.</div> */}
      {/* )} */}
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <AboutForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
