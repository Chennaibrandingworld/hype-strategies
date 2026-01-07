"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Testimonial from "@/app/components/Testimonial";
import ContactForm from "@/app/components/ContactForm";

interface Offer {
  id: number;
  title: string;
  image: string;
  description: string;
  service: number;
}

interface HowItWorks {
  id: number;
  title: string;
  image: string;
  description: string;
  service: number;
}

interface Benefit {
  id: number;
  title: string;
  description: string;
  service: number;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

interface Service {
  id: number;
  domain_name: string;
  offers: Offer[];
  how_it_works: HowItWorks[];
  benefits: Benefit[];
  faqs: FAQ[];
  service_name: string;
  service_image: string | null;
  banner_image: string;
  banner_title: string;
  banner_description: string;
  service_description: string;
  domain: number;
}

interface DomainData {
  id: number;
  services: Service[];
  Domain_name: string;
  Domain_description: string;
  banner_image: string;
  banner_title: string;
  banner_description: string;
}

// Define the props interface with Promise
interface DomainPageProps {
  params: Promise<{ id: string }>;
}

export default function DomainPage({ params }: DomainPageProps) {
  const [domainData, setDomainData] = useState<DomainData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [resolvedParams, setResolvedParams] = useState<{ id: string } | null>(null);

  // Resolve the params promise
  useEffect(() => {
    const resolveParams = async () => {
      const resolved = await params;
      setResolvedParams(resolved);
    };
    
    resolveParams();
  }, [params]);

  // Fetch domain data dynamically from API
  useEffect(() => {
    const fetchDomainData = async () => {
      if (!resolvedParams) return;
      
      try {
        const response = await fetch(
          `https://www.hypestrategies.net/api/api/domain/${resolvedParams.id}/`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setDomainData(data);
      } catch (error) {
        console.error("Error fetching domain data:", error);
        setError("Failed to load domain data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    fetchDomainData();
  }, [resolvedParams]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">Loading domain information...</p>
        </div>
      </div>
    );
  }

  if (error || !domainData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="text-center max-w-md mx-6">
          <div className="text-red-500 text-6xl mb-6">⚠️</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Oops! Something went wrong</h2>
          <p className="text-gray-600 text-lg mb-8">{error || "Domain not found"}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => window.location.reload()}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Try Again
            </button>
            <Link 
              href="/services"
              className="border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Back to Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600 transition-colors duration-200 font-medium">Home</Link>
            <span className="text-gray-400">/</span>
            <Link href="/services" className="hover:text-blue-600 transition-colors duration-200 font-medium">Services</Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-900 font-semibold">{domainData.Domain_name}</span>
          </div>
        </div>
      </nav>

      {/* Domain Banner */}
      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src={domainData.banner_image || "/api/placeholder/1920/1080"}
            alt={domainData.banner_title || domainData.Domain_name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl lg:text-7xl font-bold mb-8 leading-tight">
            {domainData.banner_title || domainData.Domain_name}
          </h1>
          <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed font-light">
            {domainData.banner_description || domainData.Domain_description}
          </p>
        </div>
      </section>

      {/* Services Navigation */}
      <section className="bg-white border-b border-gray-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto space-x-3 py-6 scrollbar-hide">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-shrink-0 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                activeTab === "overview"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl shadow-blue-500/25"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-lg"
              }`}
            >
              Domain Overview
            </button>
            {domainData.services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveTab(`service-${service.id}`)}
                className={`flex-shrink-0 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                  activeTab === `service-${service.id}`
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-2xl shadow-blue-500/25"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-lg"
                }`}
              >
                {service.service_name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Domain Overview */}
        {activeTab === "overview" && (
          <div className="space-y-20">
            {/* Domain Description */}
            <section className="max-w-5xl mx-auto text-center">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">About {domainData.Domain_name}</h2>
              <div className="text-xl text-gray-600 leading-relaxed whitespace-pre-line font-light max-w-4xl mx-auto">
                {domainData.Domain_description}
              </div>
            </section>

            {/* Services Grid */}
            <section className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Discover our comprehensive range of services tailored to meet your needs
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {domainData.services.map((service) => (
                  <div 
                    key={service.id}
                    className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden group cursor-pointer transform hover:-translate-y-2"
                    onClick={() => setActiveTab(`service-${service.id}`)}
                  >
                    <div className="p-8">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <span className="text-white font-bold text-lg">→</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                        {service.service_name}
                      </h3>
                      <p className="text-gray-600 leading-relaxed line-clamp-3 mb-6">
                        {service.service_description}
                      </p>
                      <div className="flex items-center text-blue-600 font-semibold text-lg">
                        <span>Explore Service</span>
                        <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Individual Service Details */}
        {domainData.services.map((service) => (
          activeTab === `service-${service.id}` && (
            <div key={service.id} className="space-y-20">
              {/* Service Header */}
              <section className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">{service.service_name}</h2>
                <p className="text-xl lg:text-2xl text-gray-600 leading-relaxed font-light">
                  {service.service_description}
                </p>
              </section>

              {/* What We Offer */}
              {service.offers.length > 0 && (
                <section className="max-w-7xl mx-auto">
                  <div className="text-center mb-16">
                    <h3 className="text-4xl font-bold text-gray-900 mb-4">What We Offer</h3>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      Comprehensive solutions tailored to your specific needs
                    </p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {service.offers.map((offer) => (
                      <div key={offer.id} className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden group">
                        <div className="relative h-64 overflow-hidden">
                          <Image
                            src={offer.image || "/api/placeholder/600/400"}
                            alt={offer.title}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>
                        <div className="p-8">
                          <h4 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                            {offer.title}
                          </h4>
                          <p className="text-gray-600 leading-relaxed text-lg">{offer.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* How It Works */}
              {service.how_it_works.length > 0 && (
                <section className="max-w-7xl mx-auto">
                  <div className="text-center mb-16">
                    <h3 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h3>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      Simple, streamlined process for maximum efficiency
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {service.how_it_works.map((step, index) => (
                      <div key={step.id} className="text-center group">
                        <div className="relative mb-6">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                            {index + 1}
                          </div>
                          <div className="relative h-48 rounded-2xl overflow-hidden shadow-lg">
                            <Image
                              src={step.image || "/api/placeholder/400/300"}
                              alt={step.title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Benefits */}
              {service.benefits.length > 0 && (
                <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 rounded-3xl p-12 lg:p-16">
                  <div className="text-center mb-16">
                    <h3 className="text-4xl font-bold text-gray-900 mb-4">Key Benefits</h3>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      Experience the advantages of our professional approach
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {service.benefits.map((benefit) => (
                      <div key={benefit.id} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                          <span className="text-white font-bold text-lg">✓</span>
                        </div>
                        <h4 className="text-xl font-bold text-gray-900 mb-4">{benefit.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* FAQs */}
              {service.faqs.length > 0 && (
                <section className="max-w-5xl mx-auto">
                  <div className="text-center mb-16">
                    <h3 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h3>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                      Find answers to common questions about our services
                    </p>
                  </div>
                  <div className="space-y-6">
                    {service.faqs.map((faq) => (
                      <div key={faq.id} className="bg-white border border-gray-200 rounded-2xl hover:shadow-xl transition-all duration-300 overflow-hidden">
                        <details className="group">
                          <summary className="flex justify-between items-center cursor-pointer p-8 hover:bg-gray-50 transition-colors duration-200">
                            <h4 className="text-xl font-semibold text-gray-900 pr-8">{faq.question}</h4>
                            <svg className="w-6 h-6 text-gray-500 group-open:rotate-180 transition-transform duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                          </summary>
                          <div className="px-8 pb-8">
                            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mb-6"></div>
                            <p className="text-gray-600 leading-relaxed text-lg">{faq.answer}</p>
                          </div>
                        </details>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          )
        ))}
        <Testimonial/>
        <ContactForm onSuccess={function (): void {
          throw new Error("Function not implemented.");
        } }/>
      </div>
    </div>
  );
}