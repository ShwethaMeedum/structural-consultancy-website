import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { fetchTeam } from "../api/api";

export default function StructuralDesign() {
  const [engineers, setEngineers] = useState([]);

  useEffect(() => {
    fetchTeam()
      .then((res) => {
        const all = Array.isArray(res.data) ? res.data : [];
        const structural = all.filter((m) => (m.department || "").toLowerCase() === "structural");
        setEngineers(structural);
      })
      .catch(() => {
        // fallback to defaults if fetch fails
        setEngineers([
          { name: "Eng. Nuwan Perera", role: "Chief Structural Engineer" },
          { name: "Eng. Kavindu Silva", role: "Senior Structural Consultant" },
          { name: "Eng. Dinesh Fernando", role: "Site Engineer" },
        ]);
      });
  }, []);

  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-4 text-gray-900 text-center"
      >
        Structural Design Excellence
      </motion.h1>
      <p className="text-center text-gray-600 mb-10">
        Our structural engineers specialize in creating safe, sustainable, and
        cost-effective designs for residential, commercial, and industrial
        projects.
      </p>

      {engineers.length === 0 ? (
        <p className="text-center text-gray-600">No structural team members found. Add Structural members via Admin &rarr; Manage Team.</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          {engineers.map((eng, i) => (
            <motion.div
              key={eng._id || i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md p-6 rounded-lg text-center"
            >
              <h3 className="text-xl font-semibold text-yellow-600 mb-2">{eng.name}</h3>
              <p className="text-gray-600">{eng.role}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
