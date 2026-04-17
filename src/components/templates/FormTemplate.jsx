export default function FormTemplate({ title, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      {/* Card */}
      <div className="bg-white/80 backdrop-blur-lg border border-gray-200 shadow-xl rounded-2xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {title}
        </h2>

        {children}
      </div>
    </div>
  );
}