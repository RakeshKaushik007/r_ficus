// components/atoms/Button.tsx
import React from "react";
import Link from "next/link";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "secondary";
  type?: "button" | "submit" | "reset";
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  href,
  variant = "primary",
  type = "button",
}) => {
  const baseStyles =
    "px-6 py-2 rounded font-medium transition-colors duration-200";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };

  const classes = `${baseStyles} ${variants[variant]}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {label}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {label}
    </button>
  );
};