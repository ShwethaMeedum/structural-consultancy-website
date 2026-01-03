import { Link, useLocation } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/admin/dashboard" },
  { name: "Projects", path: "/admin/manage/projects" },
  { name: "Structural Designs", path: "/admin/manage/structural" },
  { name: "Architectural Works", path: "/admin/manage/architecture" },
  { name: "Team", path: "/admin/manage/team" },
];

export default function Sidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="w-64 bg-blue-600 text-white fixed left-0 top-16 bottom-0 p-6 shadow-lg overflow-y-auto">
      <h2 className="text-2xl font-bold mb-10">StruDesign</h2>
      <nav className="space-y-4">
        {menu.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`block py-2 px-4 rounded-lg ${
              pathname === item.path ? "bg-white text-blue-600" : "hover:bg-blue-500"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
