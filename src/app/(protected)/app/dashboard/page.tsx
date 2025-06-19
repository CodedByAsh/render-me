"use client";

import EditFormPopup from "@/components/EditFormPopup";

import UserData from "@/components/UserData";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";

export default function Dashboard() {
  const handleSignOut = async () => {
    await signOut(auth);
  };

  return (
    <main className="m-4 h-screen w-screen flex items-center justify-center space-x-10">
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold mb-4">Your Info</h1>
        <UserData />
      </div>
      <EditFormPopup />

      <button onClick={() => handleSignOut()}>Sign Out</button>
    </main>
  );
}
