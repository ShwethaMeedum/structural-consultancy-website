import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchArchitecture, fetchProjects } from "../api/api";
import { Link } from "react-router-dom";

export default function ArchitecturalDesign() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchArchitecture(), fetchProjects()])
      .then(([archRes, projRes]) => {
        const arch = Array.isArray(archRes.data) ? archRes.data : [];
        const projects = Array.isArray(projRes.data) ? projRes.data : [];
        const archProjects = projects.filter((p) => (p.category || "").toLowerCase() === "architectural");

        const combined = [...arch, ...archProjects];
        const seen = new Set();
        const deduped = combined.filter((it) => {
          const key = it._id || it.title;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        setItems(deduped);
      })
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-6 text-gray-900 text-center"
      >
        Architectural Innovation
      </motion.h1>
      <p className="text-center text-gray-600 mb-12">
        Our architectural team crafts modern, aesthetic, and functional designs
        blending art and engineering for timeless structures.
      </p>

      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : items.length === 0 ? (
        <div className="text-center text-gray-600">No architectural projects found. Add projects in the Admin panel with Category = "Architectural".</div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {items.map((d) => (
            <motion.div
              key={d._id || d.title}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition-shadow"
            >
              <Link to={d._id ? `/projects/${d._id}` : "/projects"} className="block">
                {d.image && (
                  <img src={d.image} alt={d.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">{d.title}</h3>
                  <p className="text-slate-600 text-sm">{d.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

