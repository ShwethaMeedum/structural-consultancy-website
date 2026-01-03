import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

// attach token if present
API.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// public endpoints
export const fetchProjects = () => API.get("/projects");
export const fetchProject = (id) => API.get(`/projects/${id}`);
export const fetchStructural = () => API.get("/structural");
export const fetchArchitecture = () => API.get("/architecture");
export const fetchTeam = () => API.get("/team");
export const fetchPackages = () => API.get("/packages");
export const adminAddPackage = (data) => API.post("/packages", data);
export const adminUpdatePackage = (id, data) => API.put(`/packages/${id}`, data);
export const adminDeletePackage = (id) => API.delete(`/packages/${id}`);

// admin login
export const adminLogin = (data) => API.post("/admin/login", data);
// admin register
export const adminRegister = (data) => API.post("/admin/register", data);

// admin: projects CRUD
export const adminAddProject = (formData) =>
  API.post("/projects", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const adminDeleteProject = (id) => API.delete(`/projects/${id}`);
export const adminUpdateProject = (id, data) => API.put(`/projects/${id}`, data);

// admin: structural CRUD
export const adminAddStructural = (formData) =>
  API.post("/structural", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const adminDeleteStructural = (id) => API.delete(`/structural/${id}`);
export const adminUpdateStructural = (id, data) => API.put(`/structural/${id}`, data);

// admin: architecture CRUD
export const adminAddArchitecture = (formData) =>
  API.post("/architecture", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const adminDeleteArchitecture = (id) => API.delete(`/architecture/${id}`);
export const adminUpdateArchitecture = (id, data) => API.put(`/architecture/${id}`, data);

// admin: team CRUD
export const adminAddTeam = (formData) =>
  API.post("/team", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
export const adminDeleteTeam = (id) => API.delete(`/team/${id}`);
export const adminUpdateTeam = (id, data) => API.put(`/team/${id}`, data);

// Contact form submission
export const sendInquiry = (data) => API.post("/inquiries", data);

export default API;
