

import { useRouter } from 'next/navigation';
import React from 'react'

export default function ResumeEditorBtn() {

const router = useRouter();

  return (
    <div>
      <button onClick={() => router.push('/app/resumeEditor')} className="px-4 py-2 bg-black text-white rounded-2xl">
        Edit Resume
      </button>
    </div>
  )
}
