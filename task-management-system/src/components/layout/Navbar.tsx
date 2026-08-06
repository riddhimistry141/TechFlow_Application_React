import { FaTasks } from "react-icons/fa";
//import LogoutButton from "../auth/LogoutButton";

//type NavbarProps = {
//onMenuClick: () => void;
//};

function Navbar(/* { onMenuClick }: NavbarProps */) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b bg-white px-6 shadow-sm">
      {/* Left */}
      <div className="flex items-center gap-4">
        {/* Mobile Hamburger 
        <button
          onClick={onMenuClick}
          className="rounded-md p-2 hover:bg-gray-100 lg:hidden"
        >
          <FaBars size={20} />
        </button>*/}
        <div className="rounded-xl bg-blue-600 p-3 text-white shadow-lg">
          <FaTasks size={28} />
        </div>
        <div>
          <h1 className="text-4xl font-extrabold text-gray-800">TaskFlow</h1>
        </div>
      </div>

      {/* Right 
      <div className="flex items-center gap-4">
        <LogoutButton />
      </div>*/}
    </nav>
  );
}

export default Navbar;
