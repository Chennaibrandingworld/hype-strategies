"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import ContactForm from "../components/ContactForm";

interface ContactData {
  id: number;
  banner_image: string;
  banner_title: string;
  banner_description: string;
  address: string;
  city: string;
  pincode: string;
  mobile1: string;
  mobile2: string;
  email: string;
  additional_email: string;
}

export default function ContactUsPage() {
  const [contact, setContact] = useState<ContactData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://www.hypestrategies.net/api/api/contact-us/")
      .then((res) => {
        setContact(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching contact data:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="text-center mt-20 text-gray-600">Loading...</p>;
  }

  // Google Maps URL
  const mapSrc = contact
    ? `https://www.google.com/maps?q=${encodeURIComponent(
        `${contact.address}, ${contact.city}, ${contact.pincode}`
      )}&output=embed`
    : "";

  return (
    <div className="bg-white">
      {/* Hero / Banner Section */}
      {contact && (
        <section className="relative py-20 px-4 sm:px-6 lg:px-12">
          <div
            className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${contact.banner_image})` }}
          >
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/40"></div>

            {/* Hero content */}
            <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center py-16 px-6 lg:px-12">
              {/* Left: Text content */}
              <div className="space-y-4 max-w-xl">
                {/* Badge */}
                <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-blue-100 border border-pink-200">
                  <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                  <span className="text-sm font-medium text-gray-700">Contact Us</span>
                </div>

                {/* Headline */}
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-snug">
                  <span className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] bg-clip-text text-transparent">
                    {contact.banner_title}
                  </span>
                </h1>

                {/* Sub-headline */}
                <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                  {contact.banner_description}
                </p>

                {/* CTA Button */}
                <div className="flex flex-col sm:flex-row gap-3 mt-4">
                  <a
                    href="#contact-form"
                    className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 text-center transition-all duration-200"
                  >
                    Send Us a Message
                  </a>
                </div>
              </div>

              {/* Right: Contact Details with Icons */}
              <div className="bg-transparent p-6 rounded-2xl">
                <div className="space-y-6 text-white">
                  <h3 className="text-2xl font-bold mb-6">Our Contact Details</h3>
                  
                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className="text-white/90">{contact.address}, {contact.city}, {contact.pincode}</p>
                    </div>
                  </div>

                  {/* Mobile 1 */}
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Mobile 1</p>
                      <p className="text-white/90">{contact.mobile1}</p>
                    </div>
                  </div>

                  {/* Mobile 2 */}
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Mobile 2</p>
                      <p className="text-white/90">{contact.mobile2}</p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-white/90">{contact.email}</p>
                    </div>
                  </div>

                  {/* Additional Email */}
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 flex-shrink-0 mt-1">
                      <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Additional Email</p>
                      <p className="text-white/90">{contact.additional_email}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Form Section */}
      <section id="contact-form" className="max-w-7xl mx-auto px-6 md:px-20 py-16">
        <ContactForm onSuccess={() => {
          // Handle successful form submission if needed
          console.log("Form submitted successfully");
        }} />
      </section>

      {/* Map Section */}
      {contact && (
        <section className="w-full py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-6 md:px-20">
            <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">Find Us on Map</h2>
            <div className="w-full h-96 rounded-xl overflow-hidden shadow-md">
              <iframe
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}