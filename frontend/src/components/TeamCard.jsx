
import { motion } from "framer-motion";

// TeamCard: renders a compact card for team members. Use darker text for
// readability on the Home page which has a light background.
export default function TeamCard({ name, role, avatar, variant = 'light' }) {
  const base = "rounded-2xl p-4 flex items-center gap-4 transition-shadow";
  const lightStyles = "bg-white shadow-sm ring-1 ring-slate-200 hover:shadow-lg";
  const darkStyles = "bg-white/6 backdrop-blur-md ring-1 ring-white/10 text-white hover:shadow-lg";

  const containerStyle = variant === 'dark' ? { backgroundColor: 'rgba(59,130,246,0.04)', borderRadius: '12px' } : {};
  const avatarStyle = variant === 'dark' ? { boxShadow: '0 0 0 3px rgba(59,130,246,0.12)' } : {};

  return (
    <motion.div whileHover={{ y: -6 }} className={`${base} ${variant === 'dark' ? darkStyles : lightStyles}`} style={containerStyle}>
      <img src={avatar} alt={name} className={`h-16 w-16 rounded-full object-cover ${variant === 'dark' ? 'ring-2 ring-white/20' : 'border-2 border-slate-100'}`} style={avatarStyle} />
      <div>
        <div className={`font-semibold ${variant === 'dark' ? 'text-white' : 'text-dark'}`}>{name}</div>
        <div className={`text-sm ${variant === 'dark' ? 'text-slate-200/90' : 'text-muted'}`}>{role}</div>
      </div>
    </motion.div>
  );
}

