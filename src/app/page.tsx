"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Testimonial from "./components/Testimonial";
import ContactForm from "./components/ContactForm";
import { HomeBanner } from "./components/HomeBanner";
import { Numbers } from "./components/Numbers";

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
      <HomeBanner/>
      <Numbers/>
     

      <section className="py-20 relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12">
          {/* Left Side: Scrollable Domains */}
          <div className="flex-1 lg:pr-8">
            {/* Center-Aligned Section Header */}
            <div className="mb-12 text-center">
              <h2 className="text-3xl lg:text-4xl  font-bold text-gray-900 mb-4">
                Our Service Domains
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our comprehensive range of digital services designed to transform your business and drive growth.
              </p>
            </div>

            {/* Domains List */}
            <div className="flex flex-col gap-8">
              {serviceData.domains.map((domain: Domain, index: number) => (
                <Link
                  key={domain.id}
                  href={`/domain/${domain.id}`}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden p-8 block"
                >
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Domain Header */}
                  <div className="relative z-10 flex items-start justify-between mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-rfrom-[#8e2de2] to-[#4a00e0]  rounded-xl flex items-center justify-center text-white font-bold text-lg">
                        {index + 1}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                        {domain.Domain_name}
                      </h3>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      <svg
                        className="w-6 h-6 text-blue-500"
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

                  {/* Domain Description */}
                  <div className="relative z-10">
                    <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                      {domain.Domain_description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="relative z-10 mt-6 flex flex-wrap gap-3">
                    <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold shadow-md transition">
                      Explore Services
                    </button>
                    <button className="border border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-6 py-2 rounded-lg font-semibold transition">
                      View Case Studies
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </div>

      {/* Right Side: Fixed Large Image */}
<div className="hidden lg:block lg:w-1/2">
  <div className="sticky top-28">
    <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
      <Image
        src={serviceData.banner_image || "/api/placeholder/800/600"}
        alt={serviceData.banner_title || "Services Banner"}
        fill
        className="object-cover"
        priority
      />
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