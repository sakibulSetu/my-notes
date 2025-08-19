import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Welcome to Notes App</h1>
      <Link
        to="/notes"
        className="bg-blue-500 text-white px-6 py-3 rounded shadow"
      >
        Go to Notes
      </Link>
    </div>
  );
}
