"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import ContactForm from "./forms/ContactForm";
import { Mail, MapPin, Phone, SquarePen } from "lucide-react";

export default function ContactSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const contact = resumeData?.contact;

   return (
     <div className="w-[300px]">
       <div className="flex justify-between items-center mb-10">
         <h2 className="font-bold text-2xl">Contact</h2>
         <button
           className="text-black mr-2 hover:text-accent transition duration-200"
           onClick={openModal}
         >
           <SquarePen />
         </button>
       </div>
{contact ? (
  <div className="space-y-3">
    <div className="flex items-center gap-6">
      {/* Phone Icon */}
      <Phone size={30} className="text-accent bg-black rounded-full p-2" />
      <span>{contact.phone}</span>
    </div>
    <div className="flex items-center gap-6">
      {/* Email Icon */}
      <Mail size={30} className="text-accent bg-black rounded-full p-2" />
      <span >{contact.email}</span>
    </div>
    <div className="flex items-center gap-6">
      {/* Location Icon */}
      <MapPin size={30} className="text-accent bg-black rounded-full p-2" />
      <span>{contact.address ? contact.address : "South Africa"}</span>
    </div>
  </div>
) : (
  <div className="text-gray-500">No contact information available</div>
)}
         {isModalOpen && (
           <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
             <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
               <ContactForm setIsModalOpen={setIsModalOpen} />
             </div>
           </div>
         )}
       
     </div>
   );
 }
