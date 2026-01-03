import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
 import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Team from "./pages/Team";
import Contact from "./pages/Contact";
 import Services from "./pages/Services";
 import Structural from "./pages/Structural";
 import Architecture from "./pages/Architecture";
 import StructuralDesign from "./pages/StructuralDesign";
 import ArchitecturalDesign from "./pages/ArchitecturalDesign";
import ProjectDetail from "./pages/ProjectDetail";
 import AdminLogin from "./pages/admin/AdminLogin";
 import AdminRegister from "./pages/admin/AdminRegister";
 import AdminDashboard from "./pages/admin/AdminDashboard";
 import ManageProjects from "./pages/admin/ManageProjects";
 import ManageTeam from "./pages/admin/ManageTeam";
 import ManageStructural from "./pages/admin/ManageStructural";
 import ManageArchitecture from "./pages/admin/ManageArchitecture";

 // 404 page
 import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-blue-50 to-white text-gray-900">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/structural" element={<StructuralDesign />} />
          <Route path="/services/architectural" element={<ArchitecturalDesign />} />
          <Route path="/structural" element={<Structural />} />
          <Route path="/architecture" element={<Architecture />} />

          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/register" element={<AdminRegister />} />
          {/* Legacy admin paths -> redirects */}
          <Route path="/admin/projects" element={<Navigate to="/admin/manage/projects" replace />} />
          <Route path="/admin/structural" element={<Navigate to="/admin/manage/structural" replace />} />
          <Route path="/admin/architecture" element={<Navigate to="/admin/manage/architecture" replace />} />
          <Route path="/admin/team" element={<Navigate to="/admin/manage/team" replace />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage/projects"
            element={
              <ProtectedRoute>
                <ManageProjects />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage/team"
            element={
              <ProtectedRoute>
                <ManageTeam />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage/structural"
            element={
              <ProtectedRoute>
                <ManageStructural />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage/architecture"
            element={
              <ProtectedRoute>
                <ManageArchitecture />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
