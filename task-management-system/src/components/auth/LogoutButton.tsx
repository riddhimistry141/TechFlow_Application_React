import { useNavigate } from "react-router-dom";
import { removeToken } from "../../utils/token";
import { FiLogOut } from "react-icons/fi";
import toast from "react-hot-toast";
import { useLoading } from "../../context/LoadingContext";


function LogoutButton() {
  const navigate = useNavigate();
  const { showLoader, hideLoader } = useLoading();

  const handleLogout = async () => {
    // Show a global loading indicator while logout is in progress.
    showLoader("Logging out...");
    
    // Small delay for UX polish before the navigation occurs.
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Remove stored auth token and user email from local storage.
    removeToken();
    toast.success("Logged out successfully");
    hideLoader();

    // Redirect the user back to the public home/login page.
    navigate("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-red-500 hover:bg-red-50"
    >
      <FiLogOut />
      Logout
    </button>
  );
}

export default LogoutButton;