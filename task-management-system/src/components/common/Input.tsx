//import React from "react";
//import type {InputHTMLAttributes} from "react";

/* type InputProps = { 
  type: "text" | "email" | "password";
  placeholder: string;
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
/* }; */

//type InputProps = InputHTMLAttributes<HTMLInputElement>;


/*function Input({ type, placeholder, value, onChange }: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:blue-600"
    />
  );
}*/

import {
  forwardRef,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  onRightIconClick?: () => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      leftIcon,
      rightIcon,
      onRightIconClick,
      className = "",
      disabled,
      id,
      ...props
    },
    ref,
  ) => {
    return (
      <div className="w-full">
        {/* Label */}

        {label && (
          <label
            htmlFor={id}
            className="mb-2 block text-sm font-semibold text-gray-700"
          >
            {label}
          </label>
        )}

        {/* Input */}

        <div className="relative">
          {/* Left Icon */}

          {leftIcon && (
            <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={id}
            disabled={disabled}
            className={`
              w-full
              rounded-xl
              border
              bg-white
              py-3
              text-gray-700
              placeholder:text-gray-400
              outline-none
              transition-all
              duration-200

              ${
                leftIcon
                  ? "pl-12"
                  : "pl-4"
              }

              ${
                rightIcon
                  ? "pr-12"
                  : "pr-4"
              }

              ${
                error
                  ? "border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-100"
                  : "border-gray-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              }

              ${
                disabled
                  ? "cursor-not-allowed bg-gray-100 opacity-70"
                  : ""
              }

              ${className}
            `}
            {...props}
          />

          {/* Right Icon */}

          {rightIcon && (
            <button
              type="button"
              onClick={onRightIconClick}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-blue-600"
            >
              {rightIcon}
            </button>
          )}
        </div>

        {/* Error */}

        {error && (
          <p className="mt-1 text-sm text-red-500">
            {error}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input"

export default Input;
