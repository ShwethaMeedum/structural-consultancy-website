import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import { fetchStructural, adminAddStructural, adminDeleteStructural } from "../../api/api";

export default function ManageStructural() {
  const [designs, setDesigns] = useState([]);
  const [form, setForm] = useState({ title: "", desc: "", image: null });
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchStructural().then((res) => setDesigns(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => v && data.append(k, v));
    try {
      await adminAddStructural(data);
      const res = await fetchStructural();
      setDesigns(res.data);
    } catch (e) {
      alert("Failed to add design. Please ensure you are logged in.");
      return;
    }
    setForm({ title: "", desc: "", image: null });
  };

  const handleDelete = async (id) => {
    try {
      await adminDeleteStructural(id);
      setDesigns(designs.filter((d) => d._id !== id));
    } catch (e) {
      alert("Failed to delete design. Please ensure you are logged in.");
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-10 pt-24 w-full bg-blue-50 min-h-screen">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">Manage Structural Designs</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 mb-10 space-y-4">
          <input
            type="text"
            placeholder="Title"
            className="w-full p-3 border rounded-lg"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            className="w-full p-3 border rounded-lg"
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
          />
          <input type="file" onChange={(e) => setForm({ ...form, image: e.target.files[0] })} />
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold">
            Add Design
          </button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {designs.map((d) => (
            <div key={d._id} className="bg-white rounded-xl shadow-md overflow-hidden">
              <img src={d.image} alt={d.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-blue-700">{d.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{d.desc}</p>
                <button
                  onClick={() => handleDelete(d._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
