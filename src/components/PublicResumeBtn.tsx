"use client";

import { useAuth } from '@/lib/authContext';
import { useRouter } from 'next/navigation';
import React from 'react'

export default function PublicResumeBtn() {

    const {user} = useAuth();
    const router = useRouter();
  return (

    

    <div>
      <button onClick={() => {
          if (user?.uid) {
            router.push(`/resume/${user.uid}`);       
      }}
     } className="px-4 py-2 bg-black text-white  rounded-2xl cursor-pointer hover:bg-gray-800">
        View Public Resume
      </button>
    </div>
  )
}
