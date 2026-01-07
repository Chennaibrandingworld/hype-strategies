"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "../components/ContactForm";
import Testimonial from "../components/Testimonial";

interface Domain {
  id: number;
  Domain_name: string;
  Domain_description: string;
}

interface ServicePageData {
  id: number;
  domains: Domain[];
  banner_image: string;
  banner_title: string;
  banner_description: string;
  badge_text?: string;
  secondary_image?: string;
}

export default function ServicePage() {
  const [serviceData, setServiceData] = useState<ServicePageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch service page data dynamically from API
  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const response = await fetch(
          "https://www.hypestrategies.net/api/api/servicepage/"
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setServiceData(data);
      } catch (error) {
        console.error("Error fetching service page data:", error);
        setError("Failed to load service data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchServiceData();
  }, []);

  const handleContactFormSuccess = (): void => {
    // Handle successful form submission
    console.log("Contact form submitted successfully");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!serviceData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Data Found</h2>
          <p className="text-gray-600">Unable to load service information.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative py-16 px-4 sm:px-6 lg:px-12">
        {/* Background Container with Curved Corners */}
        <div
          className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-cover bg-center bg-no-repeat shadow-2xl"
          style={{
            backgroundImage: `url(${serviceData.banner_image || "/assets/img/hype_ban.jpg"})`,
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Content */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center py-16 px-6 lg:px-12">
            {/* Left Text Section */}
            <div className="space-y-5 max-w-xl">
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-blue-100 border border-pink-200">
                <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                <span className="text-sm font-medium text-gray-700">
                  {serviceData.badge_text || "services"}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-snug">
                {serviceData.banner_title ? (
                  <>
                    We Build{" "}
                    <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                      {serviceData.banner_title}
                    </span>
                  </>
                ) : (
                  <>
                    We Build{" "}
                    <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                      Future-Ready
                    </span>{" "}
                    Digital Experiences
                  </>
                )}
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                {serviceData.banner_description ||
                  "Designing, developing, and growing brands with smart technology & creativity."}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link
                  href="/contact"
                  className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 text-center transition-all duration-200"
                >
                  Get a Free Quote
                </Link>
                <Link
                  href="/contact"
                  className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 text-center transition-all duration-200"
                >
                  Let&apos;s Talk
                </Link>
              </div>
            </div>

           
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 relative bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20">
  {/* Background Decorative Elements */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
    <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-200/10 rounded-full blur-2xl"></div>
  </div>

  <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16 relative z-10">
    {/* Left Side: Enhanced Scrollable Domains */}
    <div className="flex-1 lg:pr-12">
      {/* Enhanced Center-Aligned Section Header */}
      <div className="mb-16 lg:mb-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center px-6 py-2.5 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-lg mb-6">
          <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-2 animate-pulse"></span>
          <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">
            Our Expertise
          </span>
        </div>
        
        {/* Title */}
        <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
          Service Domains
        </h2>
        
        {/* Description */}
        <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Explore our comprehensive range of digital services designed to transform your business and drive exponential growth.
        </p>
      </div>

      {/* Enhanced Domains List */}
      <div className="grid gap-10">
        {serviceData.domains.map((domain: Domain, index: number) => (
          <Link
            key={domain.id}
            href={`/domain/${domain.id}`}
            className="group relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl hover:shadow-4xl transition-all duration-500 overflow-hidden p-10 lg:p-12 block border border-gray-100 hover:border-blue-200/50 transform hover:scale-[1.02]"
          >
            {/* Animated Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-purple-50/40 to-pink-50/30 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
            
            {/* Floating Particles Effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
              <div className="absolute top-4 right-4 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
              <div className="absolute bottom-6 left-8 w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-300"></div>
            </div>

            {/* Domain Header */}
            <div className="relative z-10 flex items-start justify-between mb-8 lg:mb-10">
              <div className="flex items-center space-x-6 lg:space-x-8">
                {/* Enhanced Number Badge */}
                <div className="relative">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-[#8e2de2] to-[#4a00e0]  rounded-2xl flex items-center justify-center text-white font-bold text-xl lg:text-2xl shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    {index + 1}
                  </div>
                  <div className="absolute -inset-3 bg-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                
                {/* Enhanced Title */}
                <div className="space-y-3">
                  <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-500">
                    {domain.Domain_name}
                  </h3>
                  {/* Animated Underline */}
                  <div className="w-16 h-1.5 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  rounded-full transform origin-left group-hover:scale-x-150 transition-transform duration-700"></div>
                </div>
              </div>
              
              {/* Enhanced Arrow Icon */}
              <div className="opacity-0 group-hover:opacity-100 transform translate-x-6 group-hover:translate-x-0 transition-all duration-500">
                <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  rounded-2xl flex items-center justify-center text-white shadow-lg transform group-hover:rotate-12 transition-transform duration-300">
                  <svg
                    className="w-6 h-6 lg:w-7 lg:h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Enhanced Domain Description */}
            <div className="relative z-10 mb-8 lg:mb-10">
              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed lg:leading-loose whitespace-pre-line group-hover:text-gray-700 transition-colors duration-300">
                {domain.Domain_description}
              </p>
            </div>

            {/* Enhanced Action Buttons */}
            <div className="relative z-10 flex flex-wrap gap-4 lg:gap-6">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  window.location.href = `/domain/${domain.id}`;
                }}
                className="group/btn bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 lg:px-10 py-4 lg:py-5 rounded-2xl font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3"
              >
                <span>Explore Services</span>
                <svg 
                  className="w-5 h-5 lg:w-6 lg:h-6 group-hover/btn:translate-x-1 transition-transform duration-300" 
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
              </button>
              
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  // Add case studies functionality
                  console.log('View case studies for:', domain.Domain_name);
                }}
                className="group/btn2 border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-8 lg:px-10 py-4 lg:py-5 rounded-2xl font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-3"
              >
                <span>View Case Studies</span>
                <svg 
                  className="w-5 h-5 lg:w-6 lg:h-6 group-hover/btn2:scale-110 transition-transform duration-300" 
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
            </div>

            {/* Hover Glow Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </Link>
        ))}
      </div>
    </div>

    {/* Enhanced Right Side: Sticky Image Card */}
    <div className="hidden lg:block lg:w-2/5 xl:w-1/3">
      <div className="sticky top-32 space-y-8">
        {/* Main Image Card */}
        <div className="relative rounded-3xl overflow-hidden shadow-3xl group">
          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden">
            <Image
              src={serviceData.banner_image || "/api/placeholder/600/400"}
              alt={serviceData.banner_title || "Services Banner"}
              fill
              className="object-cover transform group-hover:scale-110 transition-transform duration-700"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
          </div>
          
          {/* Floating Info Card */}
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Transform?</h3>
            <p className="text-gray-600 mb-4">Let&apos;s discuss how we can help your business grow</p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors group/link"
            >
              <span>Start Project</span>
              <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      <Testimonial />
      <ContactForm onSuccess={handleContactFormSuccess} />
    </div>
  );
}