import { Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Sidebar from "./Sidebar";

function DashboardLayout() {
  const { user } = useAuth();

  // GUESTS AND CLIENTS DONT SHOW SIDEBAR
  if (!user || user.role !== "therapist") {
    return <Outlet />;
  }

  // DESIGN LAYOUT
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row md:items-start">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default DashboardLayout;
