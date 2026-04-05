import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import PageTransition from "../components/PageTransition";
import projects from "../data/projects";
import heroImg from "../assets/images/hero.png";

export default function Projects() {
  return (
    <PageTransition>
      {/* ── Page Header ── */}
      <section className="relative pt-32 pb-20 bg-dark-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImg} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 to-dark-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary-400 font-semibold text-sm tracking-widest uppercase"
          >
            Our Portfolio
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-black text-white mt-3"
          >
            Our Projects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-dark-400 mt-4 max-w-xl mx-auto text-lg"
          >
            Explore our portfolio of completed projects spanning commercial,
            residential, and industrial construction.
          </motion.p>
        </div>
      </section>

      {/* ── Projects Grid ── */}
      <section className="py-24 bg-dark-50">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
