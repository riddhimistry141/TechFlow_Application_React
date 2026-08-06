import { NavLink } from "react-router-dom";
import {
  FaBars,
  FaHome,
  FaUser,
} from "react-icons/fa";
import LogoutButton from "../auth/LogoutButton";

type SidebarProps = {
  collapsed: boolean;
  setCollapsed: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

function Sidebar({
  collapsed,
  setCollapsed,
}: SidebarProps) {
  return (
    <aside
      className={`fixed left-0 top-16 h-[calc(100vh-4rem)]
      border-r bg-gray-900 text-white shadow-sm transition-all duration-300
      ${collapsed ? "w-20" : "w-64"}`}
    >
      <div className="flex h-full flex-col p-4">

        {/* Collapse Button */}
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="mb-6 rounded-lg p-2 hover:bg-white/10"
        >
          <FaBars size={20} />
        </button>

        {/* Dashboard */}
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `mb-2 flex items-center gap-3 rounded-lg px-4 py-3 transition-all
            ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-white hover:bg-white/10"
            }`
          }
        >
          <FaHome size={18} />

          {!collapsed && <span>Dashboard</span>}
        </NavLink>

        {/* Profile */}
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `mb-2 flex items-center gap-3 rounded-lg px-4 py-3 transition-all
            ${
              isActive
                ? "bg-blue-600 text-white"
                : "text-white hover:bg-white/10"
            }`
          }
        >
          <FaUser size={18} />

          {!collapsed && <span>Profile</span>}
        </NavLink>

        {/* Push Logout to Bottom */}
        <div className="mt-auto">
            {!collapsed && <span><LogoutButton /></span>}
        </div>

      </div>
    </aside>
  );
}

export default Sidebar;