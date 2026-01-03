import Sidebar from "./components/Sidebar";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import API, { fetchProjects, fetchStructural, fetchArchitecture, fetchTeam } from "../../api/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    structural: 0,
    architecture: 0,
    team: 0,
    inquiries: 0,
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const [pRes, sRes, aRes, tRes, iRes] = await Promise.all([
          fetchProjects(),
          fetchStructural(),
          fetchArchitecture(),
          fetchTeam(),
          API.get("/inquiries"),
        ]);

        const toCount = (res) => {
          if (!res || res.data == null) return 0;
          const d = res.data;
          if (Array.isArray(d)) return d.length;
          if (typeof d === "number") return d;
          if (typeof d === "object") {
            // if backend returns { count: N }
            if (typeof d.count === "number") return d.count;
            // if paginated { data: [...] }
            if (Array.isArray(d.data)) return d.data.length;
          }
          return 0;
        };

        setStats({
          projects: toCount(pRes),
          structural: toCount(sRes),
          architecture: toCount(aRes),
          team: toCount(tRes),
          inquiries: toCount(iRes),
        });
      } catch (err) {
        // keep zeros but don't crash; console for debugging
        console.error("Failed to load dashboard stats", err);
        setStats({ projects: 0, structural: 0, architecture: 0, team: 0, inquiries: 0 });
      }
    }
    fetchData();
  }, []);

  const data = [
    { name: "Projects", value: stats.projects },
    { name: "Structural", value: stats.structural },
    { name: "Architecture", value: stats.architecture },
    { name: "Team", value: stats.team },
    { name: "Inquiries", value: stats.inquiries },
  ];

  const COLORS = ["#2563EB", "#3B82F6", "#60A5FA", "#93C5FD", "#1E40AF"];

  return (
    <div className="flex">
      <Sidebar />
      <main className="ml-64 p-10 pt-24 w-full bg-blue-50 min-h-screen">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-blue-700 mb-10"
        >
          Dashboard Overview
        </motion.h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {Object.entries(stats).map(([key, val]) => (
            <motion.div
              key={key}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md rounded-2xl p-6 text-center"
            >
              <h3 className="text-xl font-semibold text-blue-700 capitalize">
                {key}
              </h3>
              <p className="text-3xl font-bold text-gray-800 mt-2">{val}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-md p-10">
          <h2 className="text-2xl font-bold text-blue-700 mb-6">Data Summary</h2>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </main>
    </div>
  );
}
