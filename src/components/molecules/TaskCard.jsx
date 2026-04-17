export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border hover:shadow-xl hover:-translate-y-1 transition-all duration-200">

      {/* Title */}
      <h3 className="font-semibold text-lg">
        {task.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500 mt-2 line-clamp-3">
        {task.description}
      </p>

      {/* Status */}
      <div className="mt-4">
        <span
          className={`text-xs px-3 py-1 rounded-full font-medium
          ${
            task.status === "Done"
              ? "bg-green-100 text-green-700"
              : task.status === "In Progress"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {task.status}
        </span>
      </div>

      {/* Actions */}
      <div className="flex justify-between mt-5 text-sm">
        <button
          onClick={() => onEdit(task)}
          className="text-blue-600 hover:underline"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 hover:underline"
        >
          Delete
        </button>
      </div>

    </div>
  );
}