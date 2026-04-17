import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteTask, setTasks } from "../redux/slices/taskSlice";

import TaskList from "../components/organisms/TaskList";
import AppLayout from "../components/templates/AppLayout";

import { db } from "../services/firebase";
import { collection, query, where, onSnapshot } from "firebase/firestore";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const tasks = useSelector((state) => state.tasks.list);
  const user = useSelector((state) => state.auth.user);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  // 🔥 REAL-TIME FIRESTORE SYNC
  useEffect(() => {
    if (!user?.uid) return;

    const q = query(
      collection(db, "tasks"),
      where("userId", "==", user.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const liveTasks = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      dispatch(setTasks(liveTasks));
    });

    return () => unsubscribe();
  }, [user?.uid, dispatch]);

  // 🔍 FILTER + SEARCH (FIXED)
  const filteredTasks = tasks
    // STATUS FILTER
    .filter((task) => {
      if (filter === "ALL") return true;
      return task.status?.toLowerCase() === filter.toLowerCase();
    })
    // SEARCH FILTER
    .filter((task) =>
      task.title?.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <AppLayout
  setFilter={setFilter}
  activeFilter={filter}
  search={search}
  setSearch={setSearch}
>

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-sm text-gray-500">
            Real-time task management system
          </p>
        </div>

        

      </div>

      {/* EMPTY STATE */}
      {tasks.length === 0 ? (
        <div className="text-center mt-20 text-gray-500">
          No tasks yet. Create your first task 🚀
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="text-center mt-20 text-gray-500">
          No matching tasks found 🔍
        </div>
      ) : (
        <TaskList
          tasks={filteredTasks}
          onEdit={(task) => navigate(`/task/${task.id}`)}
          onDelete={(id) =>
            dispatch(deleteTask({ taskId: id }))
          }
        />
      )}

    </AppLayout>
  );
}