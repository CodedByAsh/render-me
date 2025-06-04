import RequireAuth from "@/components/RequireAuth";
import React from "react";

export default function Dashboard() {
  return (
    <RequireAuth>
      <div>
        <p>Dashboard Page</p>
      </div>
    </RequireAuth>
  );
}
