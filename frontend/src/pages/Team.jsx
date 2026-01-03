import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchTeam } from "../api/api";

function filteredMembers(members, filter) {
  if (!members || !Array.isArray(members)) return [];
  if (!filter || filter === 'All') return members;
  return members.filter((m) => (m.department || 'General') === filter);
}

export default function Team() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchTeam()
      .then((res) => setMembers(res.data || []))
      .catch(() => setError("Failed to load team."))
      .finally(() => setLoading(false));
  }, []);

  return (
  <section className="pt-24 pb-20 px-6 text-center bg-linear-to-b from-white to-blue-50/40">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-10 text-blue-700"
      >
        Meet Our Team
      </motion.h1>

      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-end gap-4">
        <label className="text-sm text-gray-600">Filter:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="p-2 border rounded-lg">
          <option value="All">All</option>
          <option value="Structural">Structural</option>
          <option value="Architectural">Architectural</option>
          <option value="General">General</option>
        </select>
      </div>

      {loading && <p className="text-gray-600">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && filteredMembers(members, filter).length === 0 && (
        <p className="text-gray-600">No team members match the selected filter.</p>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
  {filteredMembers(members, filter).map((m) => (
          <motion.div
            key={m._id}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 p-6 text-left hover:shadow-lg transition-shadow"
          >
            {m.image && (
              <img
                src={m.image}
                alt={m.name}
                className="w-28 h-28 mx-auto rounded-full mb-4 object-cover ring-2 ring-blue-100"
              />
            )}
            <h3 className="text-lg font-semibold text-slate-900">{m.name}</h3>
            <p className="text-blue-600 text-sm">{m.role}</p>
            {m.email && <p className="text-slate-500 text-xs mt-1">{m.email}</p>}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
