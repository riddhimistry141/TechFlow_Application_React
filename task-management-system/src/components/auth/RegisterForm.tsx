import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

// RegisterForm handles user sign-up with validation, loading state, and API submission.

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaVenusMars,
} from "react-icons/fa";

import Input from "../common/Input";
import Button from "../common/Button";

import type { RegisterRequest } from "../../types/auth";
import { register as registerUser } from "../../services/authService";
import { useLoading } from "../../context/LoadingContext";

// RegisterForm manages the signup form fields, validation, and registration API call.
type RegisterFormData = RegisterRequest & {
  confirmPassword: string;
};

function RegisterForm() {
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoading();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<RegisterFormData>({
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    const registerData: RegisterRequest = {
      fullName: data.fullName,
      email: data.email,
      password: data.password,
      gender: data.gender,
    };

    try {
      showLoader("Creating account...");

      const response = await registerUser(registerData);

      toast.success(response.message);

      localStorage.setItem("userEmail", data.email);

      navigate("/");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.error || "Registration failed");
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      hideLoader();
    }
  };

  const handleReset = () => {
    // Reset the entire form and restore password visibility state.
    reset();

    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full max-w-lg"
    >
      <div className="rounded-3xl border border-white/50 bg-white/90 p-8 shadow-2xl backdrop-blur-xl">
        <h1 className="text-4xl font-bold text-gray-800">Create Account</h1>

        <p className="mt-2 mb-8 text-gray-500">
          Create your account and start managing tasks.
        </p>

        <div className="space-y-5">
          {/* ================= Full Name ================= */}

          <Input
            id="register-fullname"
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            autoComplete="name"
            leftIcon={<FaUser />}
            error={errors.fullName?.message}
            {...register("fullName", {
              required: "Full Name is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters",
              },
            })}
          />

          {/* ================= Email ================= */}

          <Input
            id="register-email"
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            leftIcon={<FaEnvelope />}
            error={errors.email?.message}
            {...register("email", {
              required: "Email is required",

              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email",
              },
            })}
          />

          {/* ================= Password ================= */}

          <Input
            id="register-password"
            label="Password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Create password"
            leftIcon={<FaLock />}
            rightIcon={showPassword ? <FaEyeSlash /> : <FaEye />}
            onRightIconClick={() => setShowPassword(!showPassword)}
            error={errors.password?.message}
            {...register("password", {
              required: "Password is required",

              minLength: {
                value: 6,
                message: "Minimum 6 characters",
              },

              maxLength: {
                value: 20,
                message: "Maximum 20 characters",
              },
            })}
          />

          {/* ================= Confirm Password ================= */}

          <Input
            id="register-confirm-password"
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Confirm password"
            leftIcon={<FaLock />}
            rightIcon={showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
            onRightIconClick={() =>
              setShowConfirmPassword(!showConfirmPassword)
            }
            error={errors.confirmPassword?.message}
            {...register("confirmPassword", {
              required: "Please confirm password",

              validate: (value) =>
                value === getValues("password") || "Passwords do not match",
            })}
          />

          {/* ================= Gender ================= */}

          <div>
            <label
              htmlFor="register-gender"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Gender
            </label>

            <div className="relative">
              <FaVenusMars className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <select
                id="register-gender"
                className="
        w-full
        rounded-xl
        border
        border-gray-300
        bg-white
        py-3
        pl-12
        pr-4
        outline-none
        transition-all
        duration-200
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-100
      "
                defaultValue=""
                {...register("gender", {
                  required: "Gender is required",
                })}
              >
                <option value="" disabled>
                  Select Gender
                </option>

                <option value="male">Male</option>

                <option value="female">Female</option>
              </select>
            </div>

            {errors.gender && (
              <p className="mt-1 text-sm text-red-500">
                {errors.gender.message}
              </p>
            )}
          </div>
          {/* ================= Buttons ================= */}

          <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-2">
            <Button
              title={isSubmitting ? "Creating..." : "Create Account"}
              variant="primary"
              type="submit"
              disabled={isSubmitting || !isDirty}
            />

            <Button
              title="Reset"
              variant="secondary"
              type="button"
              onClick={handleReset}
              disabled={!isDirty}
            />
          </div>

          {/* ================= Divider ================= */}

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />

            <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
              OR
            </span>

            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* ================= Login ================= */}

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/"
              className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
            >
              Login →
            </Link>
          </p>
        </div>
      </div>
    </form>
  );
}

export default RegisterForm;
