import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import logoUrl from "../assets/logo.jpg";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Contact Us", path: "/contact" },
];

const socialLinks = [
  { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaTwitter, href: "#", label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-dark-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center bg-white shadow-lg shadow-black/20 group-hover:shadow-primary-500/20 group-hover:scale-105 transition-all duration-300">
                <img src={logoUrl} alt="Oaaka Services Arabia Logo" className="max-w-full max-h-full object-contain" />
              </div>
              <span className="font-display font-bold text-xl text-white tracking-tight">
                Oaaka <span className="text-primary-500">Services Arabia</span>
              </span>
            </Link>
            <p className="text-dark-400 text-sm leading-relaxed mb-6">
              Trusted construction partner delivering high-quality residential,
              commercial, and industrial projects with precision and excellence.
            </p>
            {/* <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-dark-800 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/20 group"
                >
                  <social.icon className="text-dark-400 group-hover:text-white transition-colors text-sm" />
                </a>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 transition-colors duration-300 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-bold text-white mb-6">
              Our Services
            </h4>
            <ul className="space-y-3 text-sm text-dark-400">
              <li>Commercial Construction</li>
              <li>Residential Construction</li>
              <li>Infrastructure Development</li>
              <li>Project Management</li>
              <li>Renovation & Remodeling</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-white mb-6">
              Contact Info
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-4">
                <HiOutlineLocationMarker className="text-primary-500 text-lg mt-0.5 shrink-0" />
                <span className="text-dark-400">
                  Dammam, Saudi Arabia
                </span>
              </li>
              <li className="flex items-center gap-4">
                <HiOutlinePhone className="text-primary-500 text-lg shrink-0" />
                <a
                  href="tel:+966558414488"
                  className="text-dark-400 hover:text-primary-400 transition-colors"
                >
                  +966 55 841 4488
                </a>
              </li>
              <li className="flex items-center gap-4">
                <HiOutlineMail className="text-primary-500 text-lg shrink-0" />
                <a
                  href="mailto:oaakaconstructions@gmail.com"
                  className="text-dark-400 hover:text-primary-400 transition-colors"
                >
                  oaakaconstructions@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dark-500 text-sm">
            © {new Date().getFullYear()} Oaaka Services Arabia. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-dark-500">
            <a href="#" className="hover:text-primary-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
