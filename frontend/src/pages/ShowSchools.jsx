import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE } from "../api";
import { Trash2, Edit } from "lucide-react";

export default function ShowSchools({ search }) {
  const [schools, setSchools] = useState([]);

  const fetchSchools = async () => {
    const res = await axios.get(`${API_BASE}/api/schools`);
    setSchools(res.data);
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("⚠️ Are you sure you want to remove this school?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_BASE}/api/schools/${id}`);
      setSchools((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      alert("❌ Failed to remove school");
    }
  };

  // Filter schools by search
  const filtered = schools.filter((s) =>
    [s.name, s.city, s.state, s.address, s.email_id]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">🏫 Browse Schools</h1>

      {filtered.length === 0 ? (
        <p className="text-gray-600">No schools match your search.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((school) => (
            <div
              key={school.id}
              className="relative bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col"
            >
              {/* Delete */}
              <button
                onClick={() => handleDelete(school.id)}
                className="absolute top-3 right-3 text-red-500 hover:text-red-700"
                title="Remove school"
              >
                <Trash2 size={20} />
              </button>

              {/* Edit */}
              <Link
                to={`/edit/${school.id}`}
                className="absolute top-3 left-3 text-blue-500 hover:text-blue-700"
                title="Edit school"
              >
                <Edit size={20} />
              </Link>

              {/* Image */}
              {school.imageUrl ? (
                <img
                  src={school.imageUrl}
                  alt={school.name}
                  className="w-full h-32 object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="w-full h-32 bg-gray-200 rounded-lg mb-4 flex items-center justify-center text-gray-500">
                  No Image
                </div>
              )}

              {/* Details */}
              <h2 className="text-lg font-semibold text-gray-900">{school.name}</h2>
              <p className="text-gray-600 text-sm">{school.address}</p>
              <p className="text-gray-500 text-xs mt-1">
                {school.city}, {school.state}
              </p>
              <p className="text-gray-700 text-sm mt-2">📞 {school.contact}</p>
              <p className="text-blue-600 text-sm">{school.email_id}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
