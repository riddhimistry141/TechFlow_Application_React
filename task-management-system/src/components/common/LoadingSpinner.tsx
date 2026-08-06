import { FaSpinner } from "react-icons/fa";

type LoadingSpinnerProps = {
  text?: string;
};

// LoadingSpinner shows a centered overlay spinner with an optional message.
function LoadingSpinner({
  text = "Loading...",
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={text}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/20 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center rounded-2xl bg-white/80 p-8 shadow-2xl backdrop-blur-lg">
        <FaSpinner className="text-5xl text-blue-600 animate-spin" />

        <p className="mt-4 text-lg font-semibold text-gray-700">
          {text}
        </p>
      </div>
    </div>
  );
}

export default LoadingSpinner;