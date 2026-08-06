import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaTimes,
} from "react-icons/fa";
import LogoutButton from "../auth/LogoutButton";

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
};

function MobileSidebar({
  open,
  onClose,
}: MobileSidebarProps) {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300
        ${
          open
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 h-screen w-64 bg-white shadow-xl
        transition-transform duration-300
        ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-xl font-bold">
            Task Manager
          </h2>

          <button
            onClick={onClose}
            className="rounded p-2 hover:bg-gray-100"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="flex flex-col p-4">

          <NavLink
            to="/dashboard"
            onClick={onClose}
            className="mb-2 rounded-lg px-4 py-3 hover:bg-gray-100"
          >
            <div className="flex items-center gap-3">
              <FaHome />
              Dashboard
            </div>
          </NavLink>

          <NavLink
            to="/profile"
            onClick={onClose}
            className="mb-2 rounded-lg px-4 py-3 hover:bg-gray-100"
          >
            <div className="flex items-center gap-3">
              <FaUser />
              Profile
            </div>
          </NavLink>

          <div className="mt-auto">
            <LogoutButton />
          </div>

        </nav>
      </aside>
    </>
  );
}

export default MobileSidebar;