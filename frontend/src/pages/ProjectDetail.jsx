import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { fetchProject } from "../api/api";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetchProject(id)
      .then((res) => setProject(res.data))
      .catch(() => setError("Failed to load project."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="pt-24 px-6">Loading...</div>;
  if (error) return <div className="pt-24 px-6 text-red-600">{error}</div>;
  if (!project) return <div className="pt-24 px-6">Project not found.</div>;

  const badgeColor = project.category === "Architectural" ? "bg-yellow-500" : project.category === "Structural" ? "bg-blue-600" : "bg-gray-400";

  return (
    <div className="pt-24 px-6 max-w-6xl mx-auto">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">{project.title}</h1>
          <p className="text-sm text-gray-600 mt-2">{project.location || ""}</p>
        </div>
        <div className="text-right">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-white text-sm ${badgeColor}`}>{project.category || "Project"}</span>
          <div className="mt-2 text-sm">
            <Link to="/projects" className="text-blue-600 hover:underline">Back to projects</Link>
          </div>
        </div>
      </header>

      {project.image && (
        <img src={project.image} alt={project.title} className="w-full h-64 object-cover rounded-xl mb-6" />
      )}

      <div className="prose max-w-none text-gray-800">
        <p>{project.desc}</p>
        {project.description && <div dangerouslySetInnerHTML={{ __html: project.description }} />}
      </div>
    </div>
  );
}
