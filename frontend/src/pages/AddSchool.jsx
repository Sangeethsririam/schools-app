import { useForm } from "react-hook-form";
import axios from "axios";
import { API_BASE } from "../api";
import { useState } from "react";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [status, setStatus] = useState(null);

  const onSubmit = async (data) => {
    try {
      setStatus(null);
      const formData = new FormData();
      Object.entries(data).forEach(([k, v]) => {
        if (k !== "image") formData.append(k, v);
      });
      if (data.image?.[0]) formData.append("image", data.image[0]);

      await axios.post(`${API_BASE}/api/schools`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setStatus({ type: "success", message: "✅ School added successfully!" });
      reset();
    } catch (err) {
      const msg = err.response?.data?.message || "❌ Something went wrong";
      setStatus({ type: "error", message: msg });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">➕ Add a New School</h1>
        
        {status && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm font-medium ${
              status.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {status.message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-1">School Name</label>
            <input
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name.message}</p>}
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold mb-1">Address</label>
            <textarea
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              rows={2}
              {...register("address", { required: "Address is required" })}
            />
            {errors.address && <p className="text-red-600 text-xs mt-1">{errors.address.message}</p>}
          </div>

          {/* City / State / Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">City</label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                {...register("city", { required: "City is required" })}
              />
              {errors.city && <p className="text-red-600 text-xs mt-1">{errors.city.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">State</label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                {...register("state", { required: "State is required" })}
              />
              {errors.state && <p className="text-red-600 text-xs mt-1">{errors.state.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Contact</label>
              <input
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                {...register("contact", {
                  required: "Contact is required",
                  pattern: {
                    value: /^[0-9()+\s-]{7,20}$/,
                    message: "Enter a valid phone number",
                  },
                })}
              />
              {errors.contact && <p className="text-red-600 text-xs mt-1">{errors.contact.message}</p>}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
              {...register("email_id", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                },
              })}
            />
            {errors.email_id && <p className="text-red-600 text-xs mt-1">{errors.email_id.message}</p>}
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-semibold mb-1">School Logo / Image</label>
            <input
              type="file"
              accept="image/*"
              className="w-full border border-gray-300 rounded-lg px-4 py-2"
              {...register("image")}
            />
          </div>

          {/* Submit */}
          <button
            className="w-full mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Save School
          </button>
        </form>
      </div>
    </div>
  );
}
