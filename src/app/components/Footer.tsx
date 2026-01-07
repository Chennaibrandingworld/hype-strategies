"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
interface ContactInfo {
  address: string;
  city: string;
  pincode: string;
  mobile1: string;
  mobile2: string;
  email: string;
}
export const Footer = () => {
  const [contact, setContact] = useState<ContactInfo | null>(null);

  useEffect(() => {
    fetch("https://www.hypestrategies.net/api/api/contact-us/")
      .then((res) => res.json())
      .then((data: ContactInfo) => {
        setContact(data);
      })
      .catch((err) => console.error("Error fetching contact data:", err));
  }, []);

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 grid md:grid-cols-4 gap-10 border-b border-gray-700">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            Hype <span className="text-pink-500">Strategies</span>
          </h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Empowering your digital growth with innovative tech, creative
            design, and strategic marketing.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-400">
            <li>
              <Link href="/" className="hover:text-pink-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-pink-400 transition">
                Services
              </Link>
            </li>
            <li>
              <Link
                href="/training&placement"
                className="hover:text-pink-400 transition"
              >
                Training&Placement
              </Link>
            </li>
            <li>
              <Link href="/projects" className="hover:text-pink-400 transition">
                Projects
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-pink-400 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-pink-400 transition">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/career" className="hover:text-pink-400 transition">
                Career
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Services</h3>
          <ul className="space-y-3 text-gray-400">
            <li>
              <Link
                href="/services/web-development"
                className="hover:text-pink-400 transition"
              >
                Web Development
              </Link>
            </li>
            <li>
              <Link
                href="/services/mobile-apps"
                className="hover:text-pink-400 transition"
              >
                Mobile Apps
              </Link>
            </li>
            <li>
              <Link
                href="/services/ui-ux-design"
                className="hover:text-pink-400 transition"
              >
                UI/UX Design
              </Link>
            </li>
            <li>
              <Link
                href="/services/digital-marketing"
                className="hover:text-pink-400 transition"
              >
                Digital Marketing
              </Link>
            </li>
          </ul>
        </div>

        {/* Address + Social Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Connect With Us
          </h3>

          {/* Office Address */}
          {contact ? (
            <p className="text-gray-300 text-sm leading-6 mb-4">
              {contact.address}
              <br />
              {contact.city} - {contact.pincode}
              <br />
              📞 {contact.mobile1} | {contact.mobile2}
              <br />
              ✉️ {contact.email}
            </p>
          ) : (
            <p className="text-gray-500 text-sm">Loading contact info...</p>
          )}

          {/* Social Media */}
          <div className="flex gap-4 mb-4">
            <Link
              href="https://www.facebook.com/profile.php?id=61582338749552"
              className="w-10 h-10 rounded-full bg-pink-500 hover:bg-pink-600 flex items-center justify-center text-white transition"
            >
              <FaFacebookF />
            </Link>
            <Link
              href="https://www.linkedin.com/in/hype-strategies-42241a269"
              className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center text-white transition"
            >
              <FaLinkedinIn />
            </Link>
            <Link
              href="https://www.instagram.com/hype.strategies"
              className="w-10 h-10 rounded-full bg-pink-600 hover:bg-pink-700 flex items-center justify-center text-white transition"
            >
              <FaInstagram />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center py-4 text-sm text-gray-500 bg-gray-900 border-t border-gray-700">
        Designed with ❤️ by{" "}
        <span className="text-pink-400 font-semibold">Hype Strategies</span>
      </div>
    </footer>
  );
};

export default Footer;
