"use client";

import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import React from "react";

export default function Header() {
  const handleSignOut = async () => {
    await signOut(auth);
  };
  return (
    <div className="flex justify-between w-[100vw] md:px-82 h-[70px] sticky py-4 top-0  shadow-xs items-center bg-white">
      <div>
        <p className="text-[20px]">
          Render <span className="font-bold text-blue-400">Me</span>
        </p>
      </div>
      <div>
        <button
          onClick={() => handleSignOut()}
          className="bg-black text-white px-6 py-2 rounded-[100px] "
        >
          Sign Out
        </button>
      </div>
    </div>
  );
}
