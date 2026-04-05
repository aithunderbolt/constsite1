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
} from "react-icons/fa";
import ScrollReveal from "../components/ScrollReveal";
import PageTransition from "../components/PageTransition";
import heroImg from "../assets/images/hero.png";

const contactInfo = [
  {
    icon: HiOutlineMail,
    label: "Email",
    value: "oaakaconstructions@gmail.com",
    href: "mailto:oaakaconstructions@gmail.com",
  },
  {
    icon: HiOutlinePhone,
    label: "Phone",
    value: "+966 55 841 4488",
    href: "tel:+966558414488",
  },
  {
    icon: HiOutlineLocationMarker,
    label: "Address",
    value: "Dammam, Saudi Arabia",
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
        <div className="max-w-3xl mx-auto px-8 lg:px-16">
          <ScrollReveal className="text-center">
            <span className="text-primary-500 font-semibold text-sm tracking-widest uppercase">
              Contact Information
            </span>
            <h2 className="font-display text-4xl font-black text-dark-900 mt-3 mb-10">
              Let&apos;s Start a Conversation
            </h2>

            <div className="bg-white rounded-3xl shadow-xl p-8 sm:p-12 text-left mb-12 space-y-8">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center shrink-0 border border-primary-100">
                    <item.icon className="text-2xl text-primary-500" />
                  </div>
                  <div>
                    <p className="text-dark-400 text-sm mb-1 font-medium">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-dark-900 font-bold text-lg hover:text-primary-500 transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-dark-900 font-bold text-lg break-all">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            {/* <div className="flex flex-col items-center">
              <p className="text-dark-500 text-sm font-semibold tracking-wider uppercase mb-5">
                Follow Us
              </p>
              <div className="flex gap-4">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-12 h-12 bg-white shadow-md hover:bg-primary-500 rounded-2xl flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/30 group"
                  >
                    <s.icon className="text-dark-400 group-hover:text-white transition-colors" />
                  </a>
                ))}
              </div>
            </div> */}
          </ScrollReveal>
        </div>
      </section>

      {/* ── Map Placeholder ── */}
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-8 lg:px-16 py-16">
          <ScrollReveal>
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-dark-100 h-96 flex items-center justify-center relative">
              <iframe
                title="Oaaka Services Arabia Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d114421.37894985223!2d50.046399432616465!3d26.332304901614264!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e49e64e5aaaf20d%3A0xeab5342a34651336!2xDammam%20Saudi%20Arabia!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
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
