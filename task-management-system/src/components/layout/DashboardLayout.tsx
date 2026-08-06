import { useState } from "react";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import MobileSidebar from "./MobileSidebar";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

function DashboardLayout({ children }: DashboardLayoutProps) {
  // Desktop Sidebar
  const [collapsed, setCollapsed] = useState(false);

  // Mobile Sidebar
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <Navbar onMenuClick={() => setMobileOpen(true)} />

      {/* Mobile Sidebar */}
      <MobileSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      {/* Desktop Sidebar */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Content */}
      <main
        className={`
          pt-20
          p-6
          transition-all
          duration-300

          ${collapsed ? "lg:ml-20" : "lg:ml-64"}
        `}
      >
        {children}
      </main>
    </div>
  );
}

export default DashboardLayout;