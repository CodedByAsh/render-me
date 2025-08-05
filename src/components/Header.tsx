"use client";

import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function Header() {
  const [uid, setUid] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUid(user ? user.uid : null);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="flex justify-between w-[100vw] px-5 md:px-82 h-[70px] sticky py-4 top-0  shadow-xs items-center bg-white z-999">
      <div className="flex items-center gap-4">
        <img src="/logo.png" alt="Logo" className="w-11 h-11" />
                <p className="text-2xl hidden sm:block">
          Render<span className="font-bold text-accent">Me</span>
        </p>
      </div>
      <div className="flex items-center gap-6">
        <button
          className="pseudo-underline font-semibold"
          onClick={() => {
            if (uid) {
              router.push(`/resume/${uid}`);
            }
          }}
        >
          Resume
        </button>
        <button
          className="pseudo-underline font-semibold"
          onClick={() => {
            router.push("/app/resumeEditor");
          }}
        >
          Editor
        </button>
        <button
          onClick={() => router.push("/")}
          className="bg-black text-white px-6 py-2 rounded-[100px] cursor-pointer "
        >
          SignIn
        </button>
      </div>
    </div>
  );
}
