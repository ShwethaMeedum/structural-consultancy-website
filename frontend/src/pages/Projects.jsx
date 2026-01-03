import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { fetchProjects } from "../api/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProjects()
      .then((res) => setProjects(res.data || []))
      .catch(() => setError("Failed to load projects."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-10 text-center text-gray-900"
      >
        Our Projects
      </motion.h1>

      {loading && <p className="text-center text-gray-600">Loading...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}
      {!loading && !error && projects.length === 0 && (
        <p className="text-center text-gray-600">No projects yet. Please check back later.</p>
      )}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project._id}
            whileHover={{ y: -4 }}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition-shadow"
          >
            <Link to={`/projects/${project._id}`} className="block">
              {project.image && (
                <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              )}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-slate-900 mb-1">{project.title}</h3>
                <p className="text-slate-600 text-sm">{project.desc}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
