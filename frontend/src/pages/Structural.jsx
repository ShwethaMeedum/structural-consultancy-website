import { useState, useEffect } from "react";
import { fetchStructural } from "../api/api";
import { motion } from "framer-motion";

export default function Structural() {
  const [designs, setDesigns] = useState([]);

  useEffect(() => {
    fetchStructural().then((res) => setDesigns(res.data));
  }, []);

  return (
    <div className="pt-24 pb-20 px-6 max-w-6xl mx-auto bg-gradient-to-b from-white to-blue-50/40">
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-10 text-center text-gray-900"
      >
        Structural Design Excellence
      </motion.h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {designs.map((d) => (
          <motion.div
            key={d._id}
            whileHover={{ y: -4 }}
            className="bg-white rounded-2xl overflow-hidden shadow-sm ring-1 ring-slate-200 hover:shadow-lg transition-shadow"
          >
            <img
              src={d.image}
              alt={d.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-lg font-semibold text-slate-900 mb-1">
                {d.title}
              </h3>
              <p className="text-slate-600 text-sm">{d.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
