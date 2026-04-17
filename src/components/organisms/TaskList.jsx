import TaskCard from "../molecules/TaskCard";

export default function TaskList({ tasks, onDelete, onEdit }) {
  return (
    <>
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-white p-4 rounded-xl shadow-md border"
        >
          <h3 className="font-bold text-lg">{task.title}</h3>

          <p className="text-gray-600">{task.description}</p>

          <span className="text-sm text-blue-600">
            {task.status}
          </span>

          <div className="flex justify-between mt-4">
            <button
              onClick={() => onEdit(task)}
              className="text-blue-600"
            >
              Edit
            </button>

            <button
              onClick={() => onDelete(task.id)}
              className="text-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </>
  );
}