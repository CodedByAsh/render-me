"use client";

import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useResumeContext } from "@/context/ResumeContext";
import { Contact } from "@/lib/types";
import { Button } from "../ui/button";
import PlacesAutocomplete from "react-places-autocomplete";

type PlacesAutocompleteRenderProps = {
  getInputProps: (options?: object) => React.InputHTMLAttributes<HTMLInputElement>;
  suggestions: Array<{
    description: string;
    active: boolean;

  }>;
  getSuggestionItemProps: (suggestion: any, options?: object) => object;
  loading: boolean;
};

export default function ContactForm({
  setIsModalOpen,
}: {
  setIsModalOpen: (open: boolean) => void;
}) {
  const { resumeData, setContact } = useResumeContext();
 

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm<Contact>({
    defaultValues: resumeData?.contact || {
      phone: "",
      email: "",
      address: "",
    },
  });

  useEffect(() => {
    if (resumeData?.contact) {
      reset(resumeData.contact);
    }
  }, [resumeData?.contact, reset]);

  const onSubmit = async (data: Contact) => {
    await setContact(data);
    setIsModalOpen(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (resumeData?.contact) {
      reset(resumeData.contact);
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Edit Contact</h3>
        <button
          onClick={closeModal}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone
          </label>
          <input
            {...register("phone", { required: "Phone is required" })}
            type="text"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.phone && (
            <span className="text-red-500 text-sm">{errors.phone.message}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Enter a valid email address",
              },
            })}
            type="email"
            className="w-full border border-gray-300 rounded-md p-2"
          />
          {errors.email && (
            <span className="text-red-500 text-sm">{errors.email.message}</span>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Location
          </label>
          <Controller
            name="address"
            control={control}
            render={({ field }) => (
              <PlacesAutocomplete
                value={field.value || ""}
                onChange={field.onChange}
                onSelect={field.onChange}
              >
                {({
                  getInputProps,
                  suggestions,
                  getSuggestionItemProps,
                  loading,
                }: PlacesAutocompleteRenderProps) => (
                  <div>
                    <input
                      {...getInputProps({
                        placeholder: "Type your location...",
                        className: "w-full border border-gray-300 rounded-md p-2",
                      })}
                    />
                    <div className="autocomplete-dropdown-container bg-white border rounded shadow">
                      {loading && <div>Loading...</div>}
                      {suggestions.map((suggestion: { description: string; active: boolean }, idx: number) => {
                        const className = suggestion.active
                          ? "suggestion-item--active bg-gray-200"
                          : "suggestion-item";
                        return (
                          <div
                            {...getSuggestionItemProps(suggestion, { className })}
                            key={idx}
                          >
                            <span>{suggestion.description}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </PlacesAutocomplete>
            )}
          />
        </div>
        <div className="flex gap-2 pt-4">
          <Button
            type="submit"
            className="bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded flex-1"
          >
            Save Changes
          </Button>
          <Button
            type="button"
            onClick={closeModal}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </>
  );
}
