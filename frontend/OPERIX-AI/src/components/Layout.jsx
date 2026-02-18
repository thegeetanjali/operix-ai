import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="h-full flex overflow-hidden bg-gray-50">
      {/* Fixed Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-56 z-30 bg-white border-r">
        <Sidebar />
      </div>
      {/* Main Area */}
      <div className="flex-1 ml-56 flex flex-col min-w-0">
        {/* Scrollable Content (no Navbar) */}
        <main className="flex-1 overflow-y-auto px-4 md:px-8 lg:px-16 pb-8 min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}