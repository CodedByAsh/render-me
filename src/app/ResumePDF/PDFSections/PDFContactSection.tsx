"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";

import { Mail, MapPin, Phone, SquarePen } from "lucide-react";
import { publicRouteEditorProps, Contact } from "@/lib/types";
import ContactForm from "@/components/forms/ContactForm";

type Props = publicRouteEditorProps & {
  data?: Contact;
};

export default function PDFContactSection({ readOnly, data }: Props) {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  // Use data prop if provided, otherwise context
  const contact = data ?? resumeData?.contact;

  return (
    <div>
      <div className="flex md:justify-between items-center md:mb-6 mb-4 gap-4 md:gap-0">
        <h2 className="font-bold text-2xl">Contact</h2>
        {!readOnly && (
          <button
            className="text-black md:mr-2 hover:text-accent transition duration-200 cursor-pointer"
            onClick={openModal}
          >
            <SquarePen className="w-5 h-5 md:w-6 md:h-6" />
          </button>
        )}
      </div>
      {contact ? (
        <div className="space-y-1 md:space-y-3">
          <div className="flex items-center gap-2 md:gap-6">
            <Phone className="text-black w-5 h-5 md:w-7 md:h-7" />
            <a href={`tel:${contact.phone}`} className="text-sm hover:underline">
              {contact.phone}
            </a>
          </div>
          <div className="flex items-center gap-2 md:gap-6">
            <Mail className="text-black w-5 h-5 md:w-7 md:h-7 " />
            <a href={`mailto:${contact.email}`} className="text-sm hover:underline">
              {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-2 md:gap-6">
            <MapPin className="text-black w-5 h-5 md:w-7 md:h-7" />
            <span className="text-sm">{contact.address ? contact.address : "South Africa"}</span>
          </div>
        </div>
      ) : (
        <div className="text-gray-500">No contact information available</div>
      )}
      {/* Modal only in editor mode */}
      {!readOnly && isModalOpen && (
        <div className="fixed inset-0 bg-overlay/50 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <ContactForm setIsModalOpen={setIsModalOpen} />
          </div>
        </div>
      )}
    </div>
  );
}
