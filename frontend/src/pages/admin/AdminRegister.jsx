import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { adminRegister } from "../../api/api";

export default function AdminRegister() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await adminRegister(form);
      navigate("/admin/login");
    } catch (err) {
      setError(err?.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-8">Admin Registration</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-gray-700 text-sm font-medium">Name</label>
            <input
              name="name"
              type="text"
              className="w-full border border-gray-300 rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="text-gray-700 text-sm font-medium">Email</label>
            <input
              name="email"
              type="email"
              className="w-full border border-gray-300 rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="text-gray-700 text-sm font-medium">Password</label>
            <input
              name="password"
              type="password"
              className="w-full border border-gray-300 rounded-lg p-3 mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-all">
            Register
          </button>
        </form>

        <p className="text-sm text-gray-600 mt-4">
          Already have an account? <Link to="/admin/login" className="text-blue-600">Login</Link>
        </p>
      </div>
    </div>
  );
}
