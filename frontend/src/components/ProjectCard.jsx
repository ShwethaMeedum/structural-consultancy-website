import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function ProjectCard({ title, img, href }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="group relative rounded-2xl overflow-hidden shadow-xl">
      <Link to={href || '/projects'} className="block">
        <img src={img} alt={title} className="h-56 w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-end p-4">
          <div className="glass rounded-xl p-3 w-full max-w-xs">
            <div className="text-sm text-white/90">Featured</div>
            <div className="text-lg font-semibold text-primary">{title}</div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
