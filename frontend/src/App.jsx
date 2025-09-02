import { Link, Route, Routes, NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import AddSchool from "./pages/AddSchool.jsx";
import ShowSchools from "./pages/ShowSchools.jsx";
import EditSchool from "./pages/EditSchool.jsx";

export default function App() {
  const [search, setSearch] = useState("");
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col font-[Inter] bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600 tracking-tight">
            🏫 SchoolFinder
          </Link>

          {/* Nav + Search */}
          <div className="flex items-center gap-4">
            {/* Search bar only on Browse page */}
            {location.pathname === "/" && (
              <input
                type="text"
                placeholder="🔍 Search schools..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
            )}

            <nav className="flex gap-3">
              <NavLink
                to="/add"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow"
                      : "text-gray-700 hover:bg-blue-50"
                  }`
                }
              >
                ➕ Add
              </NavLink>
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow"
                      : "text-gray-700 hover:bg-blue-50"
                  }`
                }
              >
                Browse
              </NavLink>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<ShowSchools search={search} />} />
          <Route path="/add" element={<AddSchool />} />
          <Route path="/edit/:id" element={<EditSchool />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} <span className="font-semibold">SchoolFinder</span>
      </footer>
    </div>
  );
}
