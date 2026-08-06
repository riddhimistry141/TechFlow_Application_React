//import { button } from "framer-motion/client";
import { FaSpinner } from "react-icons/fa";

//import React from "react";


//step1 ts is type checker

type ButtonProps = {
  title: string;
  variant: "primary" | "success" | "danger" | "warning" | "secondary";
  onClick ?: () => void; //props optional
  type ? : "button" | "submit" | "reset";
  disabled ? : boolean
  loading? : boolean

};

function Button({ title, variant, onClick, type="button", disabled=false, loading=false}: ButtonProps) {
  const buttonVariants = {
    primary: "bg-blue-600 hover:bg-blue-700",
    success: "bg-green-600 hover:bg-green-700",
    danger: "bg-red-600 hover:bg-red-700",
    warning: "bg-yellow-500 hover:bg-yellow-600 text-black",
    secondary:"bg-gray-600 hover:bg-gray-700",

  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-lg px-4 py-2 font-medium transition text-white ${buttonVariants[variant]} ${ disabled ? "cursor-not-allowed bg-gray-400 opacity-60 shadow-none" 
        : "bg-blue-600 shadow-md hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-95" }`}
    >
      {loading && (
        <FaSpinner className="animate-spin" />
      )}

      {loading ? "Please wait..." : title}
    </button>
  );
}

export default Button;










