import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import { fetchProjects, adminAddProject, adminDeleteProject } from "../../api/api";

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ title: "", desc: "", image: null, category: "General" });
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProjects().then((res) => setProjects(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", form.title);
    data.append("desc", form.desc);
  data.append("category", form.category);
    if (form.image) data.append("image", form.image);

    try {
      await adminAddProject(data);
      const res = await fetchProjects();
      setProjects(res.data);
    } catch (e) {
      alert("Failed to add project. Please ensure you are logged in and backend is running.");
      return;
    }
    setForm({ title: "", desc: "", image: null });
  };

  const handleDelete = async (id) => {
    try {
      await adminDeleteProject(id);
      setProjects(projects.filter((p) => p._id !== id));
    } catch (e) {
      alert("Failed to delete project. Please ensure you are logged in.");
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-10 pt-24 w-full bg-blue-50 min-h-screen">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">Manage Projects</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 mb-10 space-y-4">
          <input
            type="text"
            placeholder="Project title"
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
            required
          />
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full p-3 border rounded-lg"
            >
              <option value="General">General</option>
              <option value="Structural">Structural</option>
              <option value="Architectural">Architectural</option>
            </select>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
          />
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700">
            Add Project
          </button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => {
            const badge = p.category === 'Architectural' ? 'bg-yellow-500' : p.category === 'Structural' ? 'bg-blue-600' : 'bg-gray-400';
            return (
              <div key={p._id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-blue-700">{p.title}</h3>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-white text-xs ${badge}`}>{p.category || 'General'}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{p.desc}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDelete(p._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                    >
                      Delete
                    </button>
                    <button
                      onClick={async () => {
                        // quick edit: toggle category example (optional)
                        const newCat = p.category === 'General' ? 'Architectural' : p.category === 'Architectural' ? 'Structural' : 'General';
                        try {
                          await fetch(`/api/projects/${p._id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ category: newCat }) });
                          const res = await fetchProjects();
                          setProjects(res.data);
                        } catch (e) {
                          alert('Failed to update category');
                        }
                      }}
                      className="bg-slate-100 text-slate-800 px-3 py-1 rounded text-sm"
                    >
                      Quick Toggle Category
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
