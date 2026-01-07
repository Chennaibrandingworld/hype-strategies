"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface Service {
  id: number;
  service_name: string;
}

interface Domain {
  id: number;
  Domain_name: string;
  services: Service[];
}

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [domains, setDomains] = useState<Domain[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Fetch domains dynamically from API
  useEffect(() => {
    const fetchDomains = async () => {
      try {
        const response = await fetch(
          "https://www.hypestrategies.net/api/api/domain&service-list/"
        );
        const data = await response.json();
        setDomains(data);
      } catch (error) {
        console.error("Error fetching domain list:", error);
      }
    };
    fetchDomains();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        mobileMenuOpen
      ) {
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [mobileMenuOpen]);

  // Close dropdown on escape key
  useEffect(() => {
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscapeKey);
    return () => document.removeEventListener("keydown", handleEscapeKey);
  }, []);

  // Handle link click to close menus
  const handleLinkClick = () => {
    setServicesOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  // Handle services link click
  const handleServicesLinkClick = () => {
    setServicesOpen(false);
  };

  // Toggle mobile services dropdown
  const toggleMobileServices = () => {
    setMobileServicesOpen(!mobileServicesOpen);
  };

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-4 sm:px-6 lg:px-12">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center hover:scale-105 transition-transform duration-200 z-60"
          onClick={() => setMobileMenuOpen(false)}
        >
          <Image
            src="/assets/img/logo.png"
            alt="Hype Strategies Logo"
            width={150}
            height={64}
            className="h-12 w-auto sm:h-16"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 xl:gap-10">
          <Link
            href="/"
            className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 relative group text-sm lg:text-base"
          >
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/about"
            className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 relative group text-sm lg:text-base"
          >
            About
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          {/* <Link
            href="/training&placement"
            className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 relative group text-sm lg:text-base"
          >
            Training&Placement
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </Link> */}

          {/* Dynamic Services Dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className="text-gray-700 hover:text-blue-500 font-medium transition-all duration-200 relative group flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:ring-opacity-50 rounded-lg px-2 py-1 text-sm lg:text-base"
              onClick={handleServicesLinkClick}
            >
              Services
              <svg
                className={`w-4 h-4 mt-[1px] transition-transform duration-200 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
              <span className="absolute -bottom-1 left-2 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-[calc(100%-16px)]"></span>
            </Link>

            {/* Dropdown List - Centered */}
            <div
              className={`absolute top-full left-1/2 transform -translate-x-1/2 mt-3 w-[90vw] max-w-[1000px] bg-white rounded-xl shadow-lg border border-gray-200 py-4 sm:py-6 z-50 transition-all duration-200 ${
                servicesOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-t border-l border-gray-200 rotate-45"></div>

              {domains.length === 0 ? (
                <p className="text-gray-500 text-center py-3 text-sm">
                  Loading...
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 px-3">
                  {domains.map((domain) => (
                    <div key={domain.id} className="space-y-2 sm:space-y-3">
                      <Link
                        href={`/domain/${domain.id}`}
                        className="block group"
                        onClick={handleLinkClick}
                      >
                        <h3 className="font-semibold text-gray-900 text-[14px] sm:text-[16px] mb-2 sm:mb-3 border-b border-gray-200 pb-1 sm:pb-2 group-hover:text-blue-600 transition-colors duration-200">
                          {domain.Domain_name}
                        </h3>
                      </Link>

                      <div className="space-y-1 sm:space-y-2">
                        {domain.services && domain.services.length > 0 ? (
                          domain.services.map((service: Service) => (
                            <Link
                              key={service.id}
                              href={`/service-details/${service.id}`}
                              className="block text-xs sm:text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 px-2 sm:px-3 py-1 sm:py-2 rounded-lg transition-all duration-200 group"
                              onClick={handleLinkClick}
                            >
                              <div className="flex items-center justify-between">
                                <span className="">{service.service_name}</span>
                                <svg
                                  className="w-3 h-3 opacity-0 group-hover:opacity-100 transform -translate-x-1 group-hover:translate-x-0 transition-all duration-200 flex-shrink-0 ml-1"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                  />
                                </svg>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <p className="text-gray-400 text-xs sm:text-sm">
                            No services available
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <Link
            href="/training&placement"
            className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 relative group text-sm lg:text-base"
          >
            Training&Placement
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          <Link
            href="/our_work"
            className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 relative group text-sm lg:text-base"
            onClick={handleLinkClick}
          >
            Our Works
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link
            href="/blog"
            className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 relative group text-sm lg:text-base"
            onClick={handleLinkClick}
          >
            Blog
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {/* <Link
            href="/contact"
            className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 relative group text-sm lg:text-base"
            onClick={handleLinkClick}
          >
            Contact
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-500 transition-all duration-300 group-hover:w-full"></span>
          </Link> */}

          <Link
            href="/contact"
            className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white px-4 py-2 sm:px-6 sm:py-2.5 rounded-lg font-semibold shadow-sm hover:shadow-lg hover:scale-105 transform transition-all duration-200 hover:from-[#7a1fd4] hover:to-[#3a00c8] focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-opacity-50 text-sm lg:text-base"
            onClick={handleLinkClick}
          >
            LET&apos;S TALK
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 z-60"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" />
        )}

        {/* Mobile Navigation Menu */}
        <div
          ref={mobileMenuRef}
          className={`fixed top-0 right-0 h-[800px] w-full max-w-full bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full pt-20 pb-6 px-6 overflow-y-auto">
            {/* Mobile Navigation Links */}
            <nav className="flex flex-col space-y-6">
              <Link
                href="/"
                className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 py-2 border-b border-gray-100"
                onClick={handleLinkClick}
              >
                Home
              </Link>

              <Link
                href="/about"
                className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 py-2 border-b border-gray-100"
                onClick={handleLinkClick}
              >
                About
              </Link>

              {/* Mobile Services Dropdown */}
              <div className="border-b border-gray-100">
                <button
                  onClick={toggleMobileServices}
                  className="flex items-center justify-between w-full text-gray-700 hover:text-blue-500 font-medium transition-all duration-200 py-2"
                >
                  <span>Services</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {/* Mobile Services Content */}
                <div
                  className={`transition-all duration-300 ${
                    mobileServicesOpen
                      ? "max-h-96 opacity-100 overflow-y-auto"
                      : "max-h-0 opacity-0 overflow-hidden"
                  }`}
                >
                  <div className="py-3 pl-4 space-y-4 bg-gray-50 rounded-lg mt-2">
                    {domains.length === 0 ? (
                      <p className="text-gray-500 text-sm">Loading...</p>
                    ) : (
                      domains.map((domain) => (
                        <div key={domain.id} className="space-y-2">
                          <Link
                            href={`/domain/${domain.id}`}
                            className="block font-semibold text-gray-900 text-sm hover:text-blue-600 transition-colors"
                            onClick={handleLinkClick}
                          >
                            {domain.Domain_name}
                          </Link>
                          <div className="space-y-1 pl-2">
                            {domain.services && domain.services.length > 0 ? (
                              domain.services.map((service: Service) => (
                                <Link
                                  key={service.id}
                                  href={`/service-details/${service.id}`}
                                  className="block text-xs text-gray-600 hover:text-blue-600 hover:bg-blue-50 px-3 py-2 rounded transition-all duration-200"
                                  onClick={handleLinkClick}
                                >
                                  {service.service_name}
                                </Link>
                              ))
                            ) : (
                              <p className="text-gray-400 text-xs">
                                No services available
                              </p>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
              <Link
                href="/training&placement"
                className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 py-2 border-b border-gray-100"
                onClick={handleLinkClick}
              >
                Training&Placement
              </Link>
              <Link
                href="/our_work"
                className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 py-2 border-b border-gray-100"
                onClick={handleLinkClick}
              >
                Our Works
              </Link>

              <Link
                href="/blog"
                className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 py-2 border-b border-gray-100"
                onClick={handleLinkClick}
              >
                Blog
              </Link>

              <Link
                href="/contact"
                className="text-gray-700 hover:text-pink-500 font-medium transition-all duration-200 py-2 border-b border-gray-100"
                onClick={handleLinkClick}
              >
                Contact
              </Link>

              <Link
                href="/contact"
                className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white text-center py-3 rounded-lg font-semibold shadow-sm hover:shadow-lg transform transition-all duration-200 hover:from-[#7a1fd4] hover:to-[#3a00c8] mt-4"
                onClick={handleLinkClick}
              >
                LET&apos;S TALK
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
