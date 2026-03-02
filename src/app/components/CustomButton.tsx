import React from "react";

interface CustomButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

const CustomButton: React.FC<CustomButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
}) => {
  const baseClasses = `
    relative
    border-2
    outline-none
    background-color-transparent
    transition-all
    duration-500
    rounded-full
    font-medium
    cursor-pointer
    overflow-hidden
    custom-button
    hover:scale-105
  `;

  const sizeClasses = {
    sm: "px-6 py-2.5 text-sm min-w-[8em] h-[2.5em]",
    md: "px-8 py-3.5 text-base min-w-[10em] h-[3.5em]",
    lg: "px-10 py-4 text-lg min-w-[12em] h-[4em]",
  };

  const variantClasses = {
    primary: `
      border-black
      text-black
      hover:shadow-[inset_0px_0px_25px_rgba(0,0,0,0.3)]
      before:bg-white
      after:bg-white
    `,
    secondary: `
      border-white
      text-white
      hover:shadow-[inset_0px_0px_25px_rgba(255,255,255,0.3)]
      before:bg-black
      after:bg-black
    `,
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default CustomButton;
