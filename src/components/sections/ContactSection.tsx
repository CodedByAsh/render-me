"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import ContactForm from "../forms/ContactForm";
import { Mail, MapPin, Phone, SquarePen } from "lucide-react";
import { publicRouteEditorProps } from "@/lib/types";

export default function ContactSection({readOnly}: publicRouteEditorProps) {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);


  const openModal = () => setIsModalOpen(true);

  const contact = resumeData?.contact;


  const mapsURL = contact?.address
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`
    : "South Africa";

   return (
     <div>
       <div className="flex md:justify-between items-center md:mb-6 mb-4 gap-4 md:gap-0">
         <h2 className="font-bold text-2xl">Contact</h2>
         {!readOnly && (
         <button
           className="text-black md:mr-2 hover:text-accent transition duration-200 cursor-pointer"
           onClick={openModal}
         >
           <SquarePen  className="w-5 h-5 md:w-6 md:h-6"/>
         </button>
         )}

       </div>
{contact ? (
  <div className="space-y-1 md:space-y-3">
    <div className="flex items-center gap-2 md:gap-6">
      {/* Phone Icon */}
      <Phone className="text-black w-5 h-5 md:w-7 md:h-7"  />
      <span className="text-sm">{contact.phone}</span>
    </div>
    <div className="flex items-center gap-2 md:gap-6">
      {/* Email Icon */}
      <Mail className="text-black w-5 h-5 md:w-7 md:h-7 " />
      <span className="text-sm">{contact.email}</span>
    </div>
    <div className="flex items-center gap-2 md:gap-6">
      {/* Location Icon */}
      <MapPin className="text-black w-5 h-5 md:w-7 md:h-7"  />
      <a href={mapsURL} target="_blank" rel="noopener noreferrer">
        <span className="text-sm">{contact.address ? contact.address : "South Africa"}</span>
      </a>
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