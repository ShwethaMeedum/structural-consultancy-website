import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import { fetchTeam, adminAddTeam, adminDeleteTeam } from "../../api/api";

export default function ManageTeam() {
  const [team, setTeam] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", email: "", image: null });
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchTeam().then((res) => setTeam(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => v && data.append(k, v));
    try {
      await adminAddTeam(data);
      const res = await fetchTeam();
      setTeam(res.data);
    } catch (e) {
      alert("Failed to add member. Please ensure you are logged in.");
      return;
    }
  setForm({ name: "", role: "", email: "", image: null, department: 'General' });
  };

  const handleDelete = async (id) => {
    try {
      await adminDeleteTeam(id);
      setTeam(team.filter((m) => m._id !== id));
    } catch (e) {
      alert("Failed to delete member. Please ensure you are logged in.");
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-10 pt-24 w-full bg-blue-50 min-h-screen">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">Manage Team</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 mb-10 space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 border rounded-lg"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Role"
            className="w-full p-3 border rounded-lg"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <div>
            <label className="block text-sm font-medium mb-1">Department</label>
            <select
              value={form.department || 'General'}
              onChange={(e) => setForm({ ...form, department: e.target.value })}
              className="w-full p-3 border rounded-lg mb-3"
            >
              <option value="General">General</option>
              <option value="Structural">Structural</option>
              <option value="Architectural">Architectural</option>
            </select>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setForm({ ...form, image: e.target.files[0] })}
            />
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700">
            Add Member
          </button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m) => (
            <div key={m._id} className="bg-white rounded-xl shadow-md overflow-hidden">
              <img src={m.image} alt={m.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-blue-700">{m.name}</h3>
                  <span className="text-xs text-slate-500">{m.department || 'General'}</span>
                </div>
                <p className="text-gray-600 text-sm">{m.role}</p>
                <p className="text-gray-500 text-xs">{m.email}</p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => handleDelete(m._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
                  >
                    Delete
                  </button>
                  <button
                    onClick={async () => {
                      // quick toggle department for convenience: cycles General -> Structural -> Architectural
                      const cycle = { General: 'Structural', Structural: 'Architectural', Architectural: 'General' };
                      const newDept = cycle[m.department || 'General'];
                      try {
                        await fetch(`/api/team/${m._id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` }, body: JSON.stringify({ department: newDept }) });
                        const res = await fetchTeam();
                        setTeam(res.data);
                      } catch (e) {
                        alert('Failed to update department');
                      }
                    }}
                    className="bg-slate-100 text-slate-800 px-3 py-1 rounded text-sm"
                  >
                    Quick Toggle Dept
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
