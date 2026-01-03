import { useState, useEffect } from "react";
import { fetchArchitecture, fetchProjects } from "../api/api";
import { motion } from "framer-motion";

export default function Architecture() {
  const [designs, setDesigns] = useState([]);

  useEffect(() => {
    // fetch architecture collection + projects tagged as Architectural
    Promise.all([fetchArchitecture(), fetchProjects()])
      .then(([archRes, projRes]) => {
        const arch = Array.isArray(archRes.data) ? archRes.data : [];
        const projects = Array.isArray(projRes.data) ? projRes.data : [];
        const archProjects = projects.filter((p) => (p.category || "").toLowerCase() === "architectural");

        // combine and dedupe by _id (if present) or title
        const combined = [...arch, ...archProjects];
        const seen = new Set();
        const deduped = combined.filter((item) => {
          const key = item._id || item.title;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });

        setDesigns(deduped);
      })
      .catch((err) => {
        // fallback: attempt to load architecture alone
        fetchArchitecture().then((res) => setDesigns(res.data || [])).catch(() => setDesigns([]));
      });
  }, []);

  return (
  <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto bg-linear-to-b from-white to-blue-50/40">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-10 text-center text-gray-900"
      >
        Architectural Design Excellence
      </motion.h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {designs.map((d) => (
          <motion.div
            key={d._id}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition-shadow"
          >
            <img src={d.image} alt={d.title} className="w-full h-48 object-cover" />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900 mb-1">{d.title}</h3>
              <p className="text-slate-600 text-sm">{d.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
