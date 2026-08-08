export default function Button({
  children,
  type = "submit",
}) {
  return (
    <button
      type={type}
      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
    >
      {children}
    </button>
  );
}