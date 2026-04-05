import { motion } from "framer-motion";

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <span className="absolute top-4 left-4 bg-primary-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full tracking-wide uppercase">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="font-display text-xl font-bold text-dark-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-dark-500 leading-relaxed text-sm">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
}
