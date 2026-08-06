import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import Input from "../common/Input";
import Button from "../common/Button";

import { login } from "../../services/authService";
import { saveToken } from "../../utils/token";
import { useLoading } from "../../context/LoadingContext";

type LoginFormData = {
  email: string;
  password: string;
  rememberMe: boolean;
};

function LoginForm() {
  const navigate = useNavigate();

  const { showLoader, hideLoader } = useLoading();

  // Show / hide password
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  // Login
  const onSubmit = async (data: LoginFormData) => {
    try {
      showLoader("Signing in...");

      const response = await login({
        email: data.email,
        password: data.password,
      });

      // Save JWT
      saveToken(response.accessToken);

      // Save email for profile
      localStorage.setItem("userEmail", data.email);

      // Remember email only when selected
      if (data.rememberMe) {
        localStorage.setItem("rememberedEmail", data.email);
      } else {
        localStorage.removeItem("rememberedEmail");
      }

      toast.success("Login successful");

      navigate("/dashboard");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.error ||
            error.response?.data?.message ||
            "Login failed",
        );
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      hideLoader();
    }
  };

  // Reset form
  const handleReset = () => {
    reset({
      email: "",
      password: "",
      rememberMe: false,
    });

    setShowPassword(false);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-lg"
      noValidate
    >
      <div className="rounded-3xl border border-white/60 bg-white/90 p-6 shadow-2xl backdrop-blur-xl sm:p-8 md:p-10">
        {/* Mobile Brand */}
        <div className="mb-7 lg:hidden">
          <h2 className="text-2xl font-extrabold text-blue-600">
            🚀 TaskFlow
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Smart Task Management
          </p>
        </div>

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            Welcome Back 👋
          </h1>

          <p className="mt-2 text-sm leading-6 text-gray-500 sm:text-base">
            Sign in to continue managing your tasks.
          </p>
        </div>

        <div className="space-y-5">
          {/* ================= EMAIL ================= */}

          <div>
            <label
              htmlFor="login-email"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Email
            </label>

            <div className="relative">
             {/* <FaEnvelope
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />*/}

              <Input
                id="login-email"
                type="email"
                placeholder="Enter your email"
                autoComplete="email"
                leftIcon={<FaEnvelope />}
                className="pl-12"
                aria-invalid={errors.email ? "true" : "false"}
                {...register("email", {
                  required: "Email is required",

                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address",
                  },
                })}
              />
            </div>

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* ================= PASSWORD ================= */}

          <div>
            <label
              htmlFor="login-password"
              className="mb-2 block text-sm font-semibold text-gray-700"
            >
              Password
            </label>

            <div className="relative">
             {/* <FaLock
                className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
                aria-hidden="true"
              />*/}

              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                autoComplete="current-password"
                leftIcon={<FaLock />}
                className="pl-12 pr-12"
                aria-invalid={errors.password ? "true" : "false"}
                {...register("password", {
                  required: "Password is required",

                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },

                  maxLength: {
                    value: 20,
                    message: "Password cannot exceed 20 characters",
                  },
                })}
              />

              {/* Password visibility button */}
              <button
                type="button"
                onClick={() => setShowPassword((previous) => !previous)}
                className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-gray-400 transition-colors duration-200 hover:text-blue-600 focus:outline-none"
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* ============== REMEMBER / FORGOT ============== */}

          <div className="flex items-center justify-between gap-4">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-600">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-blue-600"
              />

              <span>Remember me</span>
            </label>

            <Link
              to="/forgot-password"
              className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* ================= BUTTONS ================= */}

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
            <Button
              title="Sign In →"
              variant="primary"
              type="submit"
            />

            <Button
              title="Reset"
              variant="secondary"
              type="button"
              onClick={handleReset}
            />
          </div>
        </div>

        {/* ================= DIVIDER ================= */}

        <div className="my-8 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />

          <span className="text-xs font-medium text-gray-400">
            OR
          </span>

          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* ================= REGISTER ================= */}

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}

          <Link
            to="/register"
            className="font-semibold text-blue-600 transition-colors hover:text-blue-700 hover:underline"
          >
            Register →
          </Link>
        </p>
      </div>
    </form>
  );
}

export default LoginForm;