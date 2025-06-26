import React from "react";
import EditFormPopup from "./EditFormPopup";

export default function ContentBlock({
  children,
  type,
}: {
  children: React.ReactNode;
  type: string;
}) {
  return (
    <div className="relative group bg-slate-100 p-6 border-[0.5px] border-slate-200/80 rounded-2xl shadow-sm flex flex-col items-center justify-center">
      <div className="transition group-hover:opacity-0">{children}</div>
      <div className="absolute flex items-center justify-center  opacity-0 group-hover:opacity-100 transition-opacity ">
        <EditFormPopup type={type} />
      </div>
    </div>
  );
}
