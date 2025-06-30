"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

import ResumeForm from "./ResumeForm";
import { Button } from "./ui/button";

export default function EditFormPopup({ type }: { type: string }) {
  const [open, setOpen] = useState(false);

  console.log(open);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          type="button"
          className="bg-black text-white py-4 px-12 rounded-xl"
        >
          Edit {type}
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-white text-black/80">
        <DialogHeader>
          <DialogTitle className="text-center text-[25px]">
            Resume Information
          </DialogTitle>
          <DialogDescription className="text-center text-[15px] text-black/70">
            Make changes to your resume information below and get your digital
            footprint out there !
          </DialogDescription>
        </DialogHeader>
        <ResumeForm onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
