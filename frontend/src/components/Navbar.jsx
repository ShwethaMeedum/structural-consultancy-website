import { Link, NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useRef, useLayoutEffect, useState, useEffect } from 'react';

const navItems = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Team", path: "/team" },
  { name: "Contact", path: "/contact" },
];

const adminLink = { 
  name: "Admin", 
  path: "/admin/login",
  className: "ml-4 border-l border-gray-700 pl-4"
};

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const [hovering, setHovering] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active link indicator
  useLayoutEffect(() => {
    const root = navRef.current;
    if (!root) return;
    const active = root.querySelector('.nav-links .active');
    const target = active || root.querySelector('.nav-links a');
    if (target) {
      const r = target.getBoundingClientRect();
      const parentR = root.getBoundingClientRect();
      setIndicator({ 
        left: r.left - parentR.left + 8, 
        width: r.width - 16, 
        opacity: 1,
        backgroundColor: '#D4C19C' // Gold color from logo
      });
    } else {
      setIndicator((s) => ({ ...s, opacity: 0 }));
    }
  }, [location]);

  function handleEnter(e) {
    const root = navRef.current;
    if (!root) return;
    const r = e.currentTarget.getBoundingClientRect();
    const parentR = root.getBoundingClientRect();
    setHovering(true);
    setIndicator({ 
      left: r.left - parentR.left + 8, 
      width: r.width - 16, 
      opacity: 1,
      backgroundColor: '#D4C19C' // Gold color from logo
    });
  }

  function handleLeave() {
    setHovering(false);
    const root = navRef.current;
    if (!root) return;
    const active = root.querySelector('.nav-links .active');
    const target = active || root.querySelector('.nav-links a');
    if (target) {
      const r = target.getBoundingClientRect();
      const parentR = root.getBoundingClientRect();
      setIndicator({ 
        left: r.left - parentR.left + 8, 
        width: r.width - 16, 
        opacity: target.classList.contains('active') ? 1 : 0.5,
        backgroundColor: '#D4C19C' // Gold color from logo
      });
    }
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#1A2433]/95 backdrop-blur-md shadow-lg py-2' 
          : 'bg-[#1A2433] py-4'
      }`}
      ref={navRef}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        <Link to="/" className="flex items-center">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 400, damping: 10 }}
            className="flex flex-col"
          >
            <span className="text-xl font-bold text-white">VERTEX</span>
            <span className="text-xs text-amber-400 -mt-1">ENGINEERING</span>
          </motion.div>
        </Link>

        <div className="flex items-center gap-2 nav-links" onMouseLeave={handleLeave}>
          {[...navItems, adminLink].map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onMouseEnter={handleEnter}
              className={({ isActive }) =>
                `px-4 py-2.5 text-sm font-medium transition-colors relative ${
                  isActive
                    ? 'text-[#D4C19C] font-semibold'
                    : 'text-white/90 hover:text-[#D4C19C]'
                } ${item.className || ''}`
              }
            >
              {item.name}
            </NavLink>
          ))}

          <motion.span 
            className="absolute bottom-0 h-0.5 bg-[#D4C19C]"
            initial={false}
            animate={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.opacity,
              backgroundColor: indicator.backgroundColor
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          />
        </div>
      </div>
    </motion.nav>
  );
}
