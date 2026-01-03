import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import { fetchArchitecture, adminAddArchitecture, adminDeleteArchitecture } from "../../api/api";

export default function ManageArchitecture() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", desc: "", image: null });

  useEffect(() => {
    fetchArchitecture().then((res) => setItems(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => v && data.append(k, v));
    try {
      await adminAddArchitecture(data);
      const res = await fetchArchitecture();
      setItems(res.data);
    } catch (e) {
      alert("Failed to add item. Please ensure you are logged in.");
      return;
    }
    setForm({ title: "", desc: "", image: null });
  };

  const handleDelete = async (id) => {
    try {
      await adminDeleteArchitecture(id);
      setItems(items.filter((x) => x._id !== id));
    } catch (e) {
      alert("Failed to delete item. Please ensure you are logged in.");
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-10 pt-24 w-full bg-blue-50 min-h-screen">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">Manage Architecture</h1>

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
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-semibold">Add Item</button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((it) => (
            <div key={it._id} className="bg-white rounded-xl shadow-md overflow-hidden">
              <img src={it.image} alt={it.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-blue-700">{it.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{it.desc}</p>
                <button
                  onClick={() => handleDelete(it._id)}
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
