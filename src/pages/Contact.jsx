import { useState } from "react";
import { motion } from "framer-motion";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
} from "react-icons/hi";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPaperPlane,
} from "react-icons/fa";
import ScrollReveal from "../components/ScrollReveal";
import PageTransition from "../components/PageTransition";
import heroImg from "../assets/images/hero.png";

const contactInfo = [
  {
    icon: HiOutlineMail,
    label: "Email",
    value: "info@buildcraft.com",
    href: "mailto:info@buildcraft.com",
  },
  {
    icon: HiOutlinePhone,
    label: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
  },
  {
    icon: HiOutlineLocationMarker,
    label: "Address",
    value: "123 Construction Avenue, Business City",
    href: null,
  },
];

const socials = [
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace with real submit logic
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <PageTransition>
      {/* ── Page Header ── */}
      <section className="relative pt-32 pb-20 bg-dark-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImg} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/80 to-dark-900" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary-400 font-semibold text-sm tracking-widest uppercase"
          >
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-black text-white mt-3"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* ── Contact Content ── */}
      <section className="py-24 bg-dark-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Info Column */}
            <ScrollReveal direction="left" className="lg:col-span-2">
              <span className="text-primary-500 font-semibold text-sm tracking-widest uppercase">
                Contact Information
              </span>
              <h2 className="font-display text-3xl font-black text-dark-900 mt-3 mb-8">
                Let&apos;s Start a Conversation
              </h2>

              <div className="space-y-6 mb-10">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="text-xl text-primary-500" />
                    </div>
                    <div>
                      <p className="text-dark-400 text-sm">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-dark-800 font-semibold hover:text-primary-500 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-dark-800 font-semibold">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <p className="text-dark-500 text-sm font-semibold mb-4">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-11 h-11 bg-dark-100 hover:bg-primary-500 rounded-xl flex items-center justify-center transition-all duration-300 group"
                    >
                      <s.icon className="text-dark-500 group-hover:text-white transition-colors text-sm" />
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Form Column */}
            <ScrollReveal direction="right" className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10">
                <h3 className="font-display text-2xl font-bold text-dark-900 mb-6">
                  Send Us a Message
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-dark-600 text-sm font-medium mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-dark-200 bg-dark-50 focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-300 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-dark-600 text-sm font-medium mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-dark-200 bg-dark-50 focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-300 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-dark-600 text-sm font-medium mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      className="w-full px-4 py-3 rounded-xl border border-dark-200 bg-dark-50 focus:bg-white focus:border-primary-400 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all duration-300 text-sm resize-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 flex items-center justify-center gap-2"
                  >
                    <FaPaperPlane className="text-sm" />
                    Send Message
                  </motion.button>

                  {submitted && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-green-600 font-medium text-sm"
                    >
                      ✓ Message sent successfully! We&apos;ll get back to you
                      soon.
                    </motion.p>
                  )}
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── Map Placeholder ── */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <ScrollReveal>
            <div className="rounded-2xl overflow-hidden shadow-xl bg-dark-100 h-80 flex items-center justify-center relative">
              <iframe
                title="BuildCraft Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.835434509374!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjgiVw!5e0!3m2!1sen!2sus!4v1234567890"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
