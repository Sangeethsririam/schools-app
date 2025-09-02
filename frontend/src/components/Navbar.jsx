import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">SchoolFinder</Link>
      <div className="flex gap-4">
        <Link
          to="/add"
          className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
        >
          Add School
        </Link>
        <Link
          to="/"
          className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition"
        >
          Browse
        </Link>
      </div>
    </nav>
  );
}
