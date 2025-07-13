"use client";

import React, { useState } from "react";
import { useResumeContext } from "@/context/ResumeContext";
import { Button } from "./ui/button";
import ContactForm from "./forms/ContactForm";

export default function ContactSection() {
  const { resumeData } = useResumeContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);

  const contact = resumeData?.contact;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Contact</h2>
        <Button
          onClick={openModal}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
        >
          Edit
        </Button>
      </div>
      {/* Display Current Data */}
      {/* {contact ? ( */}
      <div className="space-y-3">
        <div>
          <span className="font-medium text-gray-700">+27 615494028</span>
        </div>
        <div>
          <span className="font-medium text-gray-700">
            codedbyash@gmail.com
          </span>
        </div>
        {/* {contact.address && ( */}
        <div>
          <span className="font-medium text-gray-700">
            Cape Town, Western Cape
          </span>
        </div>
        {/* )} */}
      </div>
      {/* ) : ( */}
      {/* <div className="text-gray-500">No contact information added yet.</div> */}
      {/* )} */}
      {/* Modal */}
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
