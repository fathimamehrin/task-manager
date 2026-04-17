export default function Badge({ children, color }) {
  const colors = {
    done: "bg-green-100 text-green-700",
    progress: "bg-yellow-100 text-yellow-700",
    todo: "bg-gray-100 text-gray-700",
  };

  return (
    <span className={`text-xs px-2 py-1 rounded ${colors[color]}`}>
      {children}
    </span>
  );
}