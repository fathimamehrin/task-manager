import { useNavigate } from "react-router-dom";

export default function Navbar({ setFilter, activeFilter, search, setSearch }) {
  const navigate = useNavigate();

  const btnClass = (value) =>
    `px-3 py-1 rounded-lg transition ${
      activeFilter === value
        ? "bg-blue-600 text-white"
        : "hover:bg-gray-100"
    }`;

  return (
    <div className="bg-white border-b shadow-sm px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">

      {/* LEFT */}
      <div className="flex items-center gap-6">

        <h1 className="text-xl font-bold text-blue-600">
          TaskManagement
        </h1>

        {/* FILTERS */}
        <div className="flex gap-2 text-sm">

          <button onClick={() => setFilter("ALL")} className={btnClass("ALL")}>
            All
          </button>

          <button onClick={() => setFilter("Todo")} className={btnClass("Todo")}>
            Todo
          </button>

          <button onClick={() => setFilter("In Progress")} className={btnClass("In Progress")}>
            Progress
          </button>

          <button onClick={() => setFilter("Done")} className={btnClass("Done")}>
            Done
          </button>

        </div>
      </div>

      {/* RIGHT - SEARCH */}
      <div>
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 px-4 py-2 border rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

    </div>
  );
}