import { useForm } from "react-hook-form";
import axios from "axios";
import { API_BASE } from "../api";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EditSchool() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  // fetch existing school details
  useEffect(() => {
    const fetchSchool = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/schools`);
        const school = res.data.find((s) => s.id === parseInt(id));
        if (!school) {
          setStatus({ type: "error", message: "School not found" });
          return;
        }
        reset(school);
      } catch (err) {
        setStatus({ type: "error", message: "Failed to load school" });
      }
    };
    fetchSchool();
  }, [id, reset]);

  // submit handler
  const onSubmit = async (data) => {
    try {
      setStatus(null);
      const formData = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        if (k !== "image") formData.append(k, v);
      });
      if (data.image?.[0]) formData.append("image", data.image[0]);

      await axios.put(`${API_BASE}/api/schools/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus({ type: "success", message: "School updated!" });
      setTimeout(() => navigate("/"), 1200);
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong";
      setStatus({ type: "error", message: msg });
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow">
      <h1 className="text-2xl font-semibold mb-4">Edit School</h1>
      {status && (
        <div className={`mb-4 p-3 rounded ${
          status.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
        }`}>
          {status.message}
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input className="w-full border rounded px-3 py-2"
            {...register("name", { required: "Name is required" })} />
          {errors.name && <p className="text-red-600 text-sm">{errors.name.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <textarea className="w-full border rounded px-3 py-2" rows={2}
            {...register("address", { required: "Address is required" })} />
          {errors.address && <p className="text-red-600 text-sm">{errors.address.message}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">City</label>
            <input className="w-full border rounded px-3 py-2"
              {...register("city", { required: "City is required" })} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">State</label>
            <input className="w-full border rounded px-3 py-2"
              {...register("state", { required: "State is required" })} />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Contact</label>
            <input className="w-full border rounded px-3 py-2"
              {...register("contact", {
                required: "Contact is required",
                pattern: {
                  value: /^[0-9()+\s-]{7,20}$/,
                  message: "Enter a valid phone number",
                },
              })} />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" className="w-full border rounded px-3 py-2"
            {...register("email_id", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })} />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Change Image</label>
          <input type="file" accept="image/*" className="w-full" {...register("image")} />
        </div>
        <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:opacity-90">
          Save Changes
        </button>
      </form>
    </div>
  );
}
