import { motion } from "framer-motion";

export default function ServiceCard({ service, index = 0 }) {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="group relative bg-white rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all duration-500 border border-dark-100 hover:border-primary-200 overflow-hidden"
    >
      {/* Accent bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-primary-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

      {/* Icon */}
      <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-500 transition-colors duration-500">
        <Icon className="text-2xl text-primary-500 group-hover:text-white transition-colors duration-500" />
      </div>

      {/* Content */}
      <h3 className="font-display text-xl font-bold text-dark-900 mb-3">
        {service.title}
      </h3>
      <p className="text-dark-500 leading-relaxed text-sm">
        {service.description}
      </p>
    </motion.div>
  );
}
