import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, updateTask } from "../redux/slices/taskSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function TaskForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  const tasks = useSelector((state) => state.tasks.list);
  const user = useSelector((state) => state.auth.user);

  const existingTask = tasks.find((t) => t.id === id);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Todo");

  /* Load data when editing */
  useEffect(() => {
    if (existingTask) {
      setTitle(existingTask.title);
      setDescription(existingTask.description);
      setStatus(existingTask.status);
    }
  }, [existingTask]);

  const handleSubmit = async () => {
    if (id) {
      /* UPDATE */
      await dispatch(
        updateTask({
          taskId: id,
          data: { title, description, status },
        })
      );
    } else {
      /* CREATE */
      await dispatch(
        addTask({
          userId: user.uid,
          task: {
            title,
            description,
            status,
            createdAt: new Date().toISOString(),
          },
        })
      );
    }

    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 pt-20 pb-20 rounded-xl shadow-md w-90 ">

        <h2 className="text-xl font-bold mb-4 text-center">
          {id ? "Edit Task" : "Create Task"}
        </h2>

        <input
          className="w-full border p-2 mb-3"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="w-full border p-2 mb-3"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <select
          className="w-full border p-2 mb-3"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Todo">Todo</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          {id ? "Update Task" : "Create Task"}
        </button>

      </div>
    </div>
  );
}