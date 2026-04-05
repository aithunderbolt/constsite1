import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaTrophy,
  FaUsers,
  FaClock,
  FaGem,
  FaArrowRight,
} from "react-icons/fa";
import ScrollReveal from "../components/ScrollReveal";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import services from "../data/services";
import projects from "../data/projects";
import heroImg from "../assets/images/hero.png";

const stats = [
  { icon: FaTrophy, value: "20+", label: "Years Experience" },
  { icon: FaUsers, value: "150+", label: "Professional Team" },
  { icon: FaClock, value: "500+", label: "Projects Completed" },
  { icon: FaGem, value: "100%", label: "Quality Materials" },
];

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* BG image */}
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="Construction site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-900/75 to-dark-900/50" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 py-32">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary-500/15 border border-primary-500/25 text-primary-400 text-sm font-medium px-4 py-2 rounded-full mb-8"
            >
              <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
              Trusted Construction Partner
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.08] mb-6"
            >
              Building the Future
              <br />
              with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Precision
              </span>{" "}
              &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Excellence
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-dark-300 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl"
            >
              Trusted construction partner delivering high-quality residential,
              commercial, and industrial projects.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 active:scale-95"
              >
                View Projects
                <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold px-8 py-4 rounded-xl border border-white/15 transition-all duration-300 active:scale-95"
              >
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-primary-400 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ── Services ── */}
      <section className="py-24 bg-dark-50">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <ScrollReveal className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-widest uppercase">
              What We Do
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-dark-900 mt-3">
              Our Services
            </h2>
            <p className="text-dark-500 max-w-2xl mx-auto mt-4 text-lg">
              Comprehensive construction solutions tailored to meet the unique
              demands of every project.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <ScrollReveal className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-widest uppercase">
              Our Strengths
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-dark-900 mt-3">
              Why Choose Us
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="group text-center p-10 rounded-3xl bg-dark-50 hover:bg-gradient-to-br hover:from-primary-500 hover:to-primary-700 transition-all duration-500 cursor-default"
              >
                <div className="w-16 h-16 mx-auto bg-primary-100 group-hover:bg-white/20 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-500">
                  <stat.icon className="text-2xl text-primary-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <div className="font-display text-4xl font-black text-dark-900 group-hover:text-white mb-2 transition-colors duration-500">
                  {stat.value}
                </div>
                <div className="text-dark-500 group-hover:text-white/80 font-medium text-sm transition-colors duration-500">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ── */}
      <section className="py-24 bg-dark-50">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <ScrollReveal className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-widest uppercase">
              Portfolio
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-dark-900 mt-3">
              Featured Projects
            </h2>
            <p className="text-dark-500 max-w-2xl mx-auto mt-4 text-lg">
              A showcase of our finest work across commercial, residential, and
              industrial sectors.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>

          <ScrollReveal className="text-center mt-12">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 bg-dark-900 hover:bg-dark-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-xl active:scale-95"
            >
              View All Projects
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 bg-gradient-to-br from-dark-900 via-dark-950 to-dark-900 overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary-500/8 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-4xl mx-auto px-8 lg:px-16 text-center">
          <ScrollReveal>
            <span className="text-primary-400 font-semibold text-sm tracking-widest uppercase">
              Start Your Project
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-6 leading-tight">
              Let&apos;s Build Something{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">
                Great Together
              </span>
            </h2>
            <p className="text-dark-400 text-lg max-w-2xl mx-auto mb-10">
              Ready to start your next construction project? Our team is here to
              turn your vision into reality.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/30 active:scale-95"
            >
              Contact Us
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
