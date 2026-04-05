import { motion } from "framer-motion";
import { FaBullseye, FaEye, FaHeart } from "react-icons/fa";
import ScrollReveal from "../components/ScrollReveal";
import PageTransition from "../components/PageTransition";
import aboutTeam from "../assets/images/about-team.png";
import aboutAerial from "../assets/images/about-aerial.png";
import heroImg from "../assets/images/hero.png";

const values = [
  {
    icon: FaBullseye,
    title: "Our Mission",
    text: "To deliver construction projects of the highest quality, on time and within budget, while maintaining the highest standards of safety, integrity, and client satisfaction.",
  },
  {
    icon: FaEye,
    title: "Our Vision",
    text: "To be the most trusted and innovative construction company, setting new benchmarks in sustainable building practices and engineering excellence.",
  },
  {
    icon: FaHeart,
    title: "Our Values",
    text: "Integrity, safety, quality, innovation, and teamwork are the cornerstones of everything we do. We treat every project as if we were building it for ourselves.",
  },
];

export default function About() {
  return (
    <PageTransition>
      {/* ── Page Header ── */}
      <section className="relative pt-32 pb-20 bg-dark-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={heroImg}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 to-dark-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary-400 font-semibold text-sm tracking-widest uppercase"
          >
            Who We Are
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-black text-white mt-3"
          >
            About Our Company
          </motion.h1>
        </div>
      </section>

      {/* ── Story ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Images */}
            <ScrollReveal direction="left" className="relative">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    src={aboutTeam}
                    alt="Our team reviewing blueprints"
                    className="w-full h-80 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute -bottom-8 -right-8 w-52 h-52 rounded-2xl overflow-hidden shadow-2xl border-4 border-white hidden sm:block"
                >
                  <img
                    src={aboutAerial}
                    alt="Aerial construction view"
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>
              </div>
            </ScrollReveal>

            {/* Text */}
            <ScrollReveal direction="right">
              <span className="text-primary-500 font-semibold text-sm tracking-widest uppercase">
                Our Story
              </span>
              <h2 className="font-display text-4xl font-black text-dark-900 mt-3 mb-6">
                Two Decades of Building Excellence
              </h2>
              <div className="space-y-4 text-dark-500 leading-relaxed">
                <p>
                  Founded with a vision to redefine construction standards, our
                  company specializes in delivering high-quality residential,
                  commercial, and infrastructure projects. Our team of
                  experienced engineers, architects, and project managers
                  ensures every project is completed with precision, safety, and
                  excellence.
                </p>
                <p>
                  We focus on innovation, sustainability, and client
                  satisfaction. From planning to execution, we deliver reliable
                  construction solutions tailored to meet client needs.
                </p>
              </div>

              {/* Mini stats */}
              <div className="mt-8 grid grid-cols-3 gap-6">
                {[
                  { val: "20+", label: "Years" },
                  { val: "500+", label: "Projects" },
                  { val: "150+", label: "Experts" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="font-display text-3xl font-black text-primary-500">
                      {s.val}
                    </div>
                    <div className="text-dark-400 text-sm mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Third image row ── */}
      <section className="bg-dark-50">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 py-16">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src={heroImg}
                alt="Construction panorama"
                className="w-full h-72 object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── Mission / Vision / Values ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <ScrollReveal className="text-center mb-16">
            <span className="text-primary-500 font-semibold text-sm tracking-widest uppercase">
              Our Foundation
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-dark-900 mt-3">
              What Drives Us
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group text-center p-10 rounded-3xl bg-dark-50 hover:bg-dark-900 transition-all duration-500"
              >
                <div className="w-16 h-16 mx-auto bg-primary-100 group-hover:bg-primary-500 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-500">
                  <v.icon className="text-2xl text-primary-500 group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="font-display text-xl font-bold text-dark-900 group-hover:text-white mb-3 transition-colors duration-500">
                  {v.title}
                </h3>
                <p className="text-dark-500 group-hover:text-dark-300 text-sm leading-relaxed transition-colors duration-500">
                  {v.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
