import RegisterForm from "../../components/auth/RegisterForm";
import { FaTasks } from "react-icons/fa";

// Replace this with your own illustration later
//import registerIllustration from "../assets/register-illustration.svg";

function Register() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100">
      {/* Background Blur */}
      <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl"></div>

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6">
        {/* Left Side */}

        <div className="hidden w-1/2 flex-col justify-center pr-16 lg:flex">
          <div className="mb-8 flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-3 text-white shadow-lg">
              <FaTasks size={30} />
            </div>

            <div>
              <h1 className="text-4xl font-extrabold text-gray-800">
                TaskFlow
              </h1>

              <p className="text-gray-500">
                Smart Task Management
              </p>
            </div>
          </div>

          <h2 className="mb-6 text-5xl font-bold leading-tight text-gray-800">
            Create your account.
            <br />
            Start organizing today.
          </h2>

          <p className="mb-10 text-lg leading-8 text-gray-600">
            Join TaskFlow and organize your work, manage projects,
            track progress and stay productive every day.
          </p>

          <img
            src="src\assets\register-illustration.svg"
            alt="Register Illustration"
            className="w-full max-w-lg"
          />
        </div>

        {/* Right Side */}

        <div className="flex w-full justify-center lg:w-1/2">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

export default Register;