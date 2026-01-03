import { useLocation } from "react-router-dom";

export default function Footer() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <footer className="mt-20 border-t border-black/6">
      <div className="border-t border-black/8 bg-accent-30-90">
        <p className="text-center text-on-accent text-sm py-6">© {new Date().getFullYear()} StruDesign Consultancy. All rights reserved.</p>
      </div>
    </footer>
  );
}
