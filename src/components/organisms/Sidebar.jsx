import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, PlusCircle } from "lucide-react";

export default function Sidebar({ setFilter }) {
  const location = useLocation();

  const linkClass = (path) =>
    `flex items-center gap-3 px-3 py-2 rounded-xl transition font-medium
    ${
      location.pathname === path
        ? "bg-blue-50 text-blue-600"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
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

        {/* FILTERS (OPTIONAL) */}
        <button
          onClick={() => setFilter("ALL")}
          className="w-full text-left px-3 py-2 rounded-xl hover:bg-gray-100"
        >
          All Tasks
        </button>

        <button
          onClick={() => setFilter("Todo")}
          className="w-full text-left px-3 py-2 rounded-xl hover:bg-gray-100"
        >
          Todo
        </button>

        <button
          onClick={() => setFilter("In Progress")}
          className="w-full text-left px-3 py-2 rounded-xl hover:bg-gray-100"
        >
          In Progress
        </button>

        <button
          onClick={() => setFilter("Done")}
          className="w-full text-left px-3 py-2 rounded-xl hover:bg-gray-100"
        >
          Completed
        </button>

      </nav>
    </aside>
  );
}