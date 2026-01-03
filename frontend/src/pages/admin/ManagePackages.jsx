import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import { fetchPackages, adminAddPackage, adminUpdatePackage, adminDeletePackage } from "../../api/api";

export default function ManagePackages() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState({ title: "", category: "", leadTime: "", bullets: "", featured: false, description: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const res = await fetchPackages();
    setPackages(res.data || []);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...form };
      if (typeof payload.bullets === 'string') payload.bullets = payload.bullets;
      // editing vs creating
      if (editingId) {
        await adminUpdatePackage(editingId, payload);
      } else {
        await adminAddPackage(payload);
      }
      await load();
      setForm({ title: "", category: "", leadTime: "", bullets: "", featured: false, description: "" });
      setEditingId(null);
    } catch (err) {
      alert('Failed to save package');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this package?')) return;
    await adminDeletePackage(id);
    await load();
  };

  const handleToggleFeatured = async (p) => {
    await adminUpdatePackage(p._id, { featured: !p.featured });
    await load();
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-10 pt-24 w-full bg-blue-50 min-h-screen">
        <h1 className="text-3xl font-bold text-blue-700 mb-6">Manage Packages</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-md p-6 mb-10 space-y-4">
          <input className="w-full p-3 border rounded-lg" placeholder="Title" value={form.title} onChange={(e)=>setForm({...form,title:e.target.value})} required />
          <select className="w-full p-3 border rounded-lg" value={form.category} onChange={(e)=>setForm({...form,category:e.target.value})}>
            <option value="">Select Category</option>
            <option value="Structural Design">Structural Design</option>
            <option value="Architectural Design">Architectural Design</option>
            <option value="Quantity Surveying">Quantity Surveying</option>
            <option value="Value Packages">Value Packages</option>
          </select>
          <div className="grid grid-cols-3 gap-3">
            <input className="p-3 border rounded-lg" placeholder="Lead time (e.g. 7 working days)" value={form.leadTime} onChange={(e)=>setForm({...form,leadTime:e.target.value})} />
            <label className="flex items-center gap-2 col-span-2"><input type="checkbox" checked={form.featured} onChange={(e)=>setForm({...form,featured:e.target.checked})} /> Featured</label>
          </div>
          <textarea className="w-full p-3 border rounded-lg" placeholder="Bullets (separate by || or newline)" value={form.bullets} onChange={(e)=>setForm({...form,bullets:e.target.value})} />
          <textarea className="w-full p-3 border rounded-lg" placeholder="Description" value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} />
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold">{editingId ? 'Save Changes' : 'Add Package'}</button>
        </form>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((p)=> (
            <div key={p._id} className="bg-white rounded-xl shadow-md p-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <div className="text-sm text-slate-600">{p.leadTime}</div>
                </div>
                <div className="text-right">
                  <button onClick={()=>handleToggleFeatured(p)} className={`px-2 py-1 rounded text-sm ${p.featured ? 'bg-amber-400 text-white' : 'bg-slate-100'}`}>{p.featured ? 'Featured' : 'Make Featured'}</button>
                </div>
              </div>
              {p.bullets && p.bullets.length>0 && (
                <ul className="mt-3 text-sm text-slate-700 space-y-1">{p.bullets.map((b,i)=>(<li key={i}>• {b}</li>))}</ul>
              )}
              <div className="mt-4 flex gap-2">
                <button onClick={()=>handleDelete(p._id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                <button onClick={()=>{ setEditingId(p._id); setForm({ title: p.title || '', category: p.category || '', leadTime: p.leadTime || '', bullets: Array.isArray(p.bullets) ? p.bullets.join('||') : (p.bullets || ''), featured: !!p.featured, description: p.description || '' }); window.scrollTo({top:0, behavior:'smooth'}); }} className="bg-slate-100 px-3 py-1 rounded">Edit</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
