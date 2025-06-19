import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  className?: string;
};

export default function Button({ children, type, className }: ButtonProps) {
  return (
    <button className={className} type={type}>
      {children}
    </button>
  );
}
