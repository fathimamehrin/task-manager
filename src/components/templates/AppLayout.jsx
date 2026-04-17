import { Link, useLocation, useNavigate } from "react-router-dom";
import Navbar from "../organisms/Navbar";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../redux/slices/authSlice";

import {
  LayoutDashboard,
  PlusCircle,
  LogOut,
} from "lucide-react";

export default function AppLayout({
  children,
  setFilter,
  activeFilter,
  search,
  setSearch,
}) {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  const linkClass = (path) =>
    `flex items-center gap-3 px-3 py-2 rounded-xl transition font-medium
     ${
       location.pathname === path
         ? "bg-blue-50 text-blue-600"
         : "text-gray-600 hover:bg-gray-100"
     }`;

  return (
    <div className="min-h-screen flex bg-[#f6f7fb]">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r shadow-sm hidden md:flex flex-col">

        {/* LOGO */}
        <div className="p-5 text-xl font-bold text-blue-600">
          TaskFlow
        </div>

        {/* NAV */}
        <nav className="px-3 space-y-2 text-sm">
          <Link to="/dashboard" className={linkClass("/dashboard")}>
            <LayoutDashboard size={18} />
            Dashboard
          </Link>

          <Link to="/task" className={linkClass("/task")}>
            <PlusCircle size={18} />
            Create Task
          </Link>
        </nav>

        {/* PUSH LOGOUT TO BOTTOM */}
        <div className="mt-auto px-3 pb-4">

          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-red-600 hover:bg-red-50 transition font-medium"
          >
            <LogOut size={18} />
            Logout
          </button>

          {/* FOOTER */}
          <div className="mt-3 text-xs text-gray-400">
            © 2026 TaskFlow
          </div>

        </div>

      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col">
        <Navbar
          setFilter={setFilter}
          activeFilter={activeFilter}
          search={search}
          setSearch={setSearch}
        />

        <main className="p-6">{children}</main>
      </div>

    </div>
  );
}