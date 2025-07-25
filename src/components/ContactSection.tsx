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
     <div>
       <div className="flex justify-between items-center mb-6">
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
      <Phone size={25} className="text-black "  />
      <span>{contact.phone}</span>
    </div>
    <div className="flex items-center gap-6">
      {/* Email Icon */}
      <Mail size={25} className="text-black " />
      <span >{contact.email}</span>
    </div>
    <div className="flex items-center gap-6">
      {/* Location Icon */}
      <MapPin size={25} className="text-black "  />
      <span>{contact.address ? contact.address : "South Africa"}</span>
    </div>
  </div>
) : (
  <div className="text-gray-500">No contact information available</div>
)}
         {isModalOpen && (
           <div className="fixed inset-0 bg-overlay/50 bg-opacity-50 flex items-center justify-center z-50">
             <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
               <ContactForm setIsModalOpen={setIsModalOpen} />
             </div>
           </div>
         )}
       
     </div>
   );
 }
