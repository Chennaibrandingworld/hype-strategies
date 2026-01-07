"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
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

interface ServiceDetail {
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

export default function ServiceDetailPage() {
  const params = useParams();
  const serviceId = params.id;
  
  const [serviceData, setServiceData] = useState<ServiceDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Parallax effect
  useEffect(() => {
    const handleParallax = () => {
      const scrolled = window.pageYOffset;
      const parallax = document.querySelector('.parallax-banner') as HTMLElement | null;
      if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };

    window.addEventListener('scroll', handleParallax);
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  // Fetch service detail data dynamically from API
  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const response = await fetch(
          `https://www.hypestrategies.net/api/api/service-detail/${serviceId}/`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setServiceData(data);
      } catch (error) {
        console.error("Error fetching service detail:", error);
        setError("Failed to load service details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    
    if (serviceId) {
      fetchServiceData();
    }
  }, [serviceId]);

  const toggleFaq = (id: number) => {
    setActiveFaq(activeFaq === id ? null : id);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#8e2de2] to-[#4a00e0] ">
        <div className="text-center">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto absolute top-0 left-1/2 transform -translate-x-1/2 -rotate-45"></div>
          </div>
          <p className="mt-6 text-gray-600 text-lg font-medium">Loading amazing content...</p>
        </div>
      </div>
    );
  }

  if (error || !serviceData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 bg-gradient-to-br from-[#8e2de2] to-[#4a00e0]  rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Service Not Found</h2>
          <p className="text-gray-600 mb-8 text-lg">{error || "The requested service could not be loaded."}</p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Try Again
            </button>
            <Link 
              href="/services"
              className="border-2 border-gray-300 hover:border-blue-500 text-gray-700 hover:text-blue-600 px-8 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:-translate-y-1"
            >
              Back to Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-500"></div>
      </div>

      {/* Enhanced Breadcrumb */}
      <nav className="relative z-40 pt-5 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 text-sm">
            <Link href="/" className="flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors group">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Home</span>
            </Link>
            <span className="text-gray-300">›</span>
            <Link href="/services" className="text-gray-500 hover:text-blue-600 transition-colors">
              Services
            </Link>
            <span className="text-gray-300">›</span>
            <span className="text-gray-900 font-semibold bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  bg-clip-text text-transparent">
              {serviceData.service_name}
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src={serviceData.banner_image || "/api/placeholder/1920/1080"}
            alt={serviceData.banner_title || serviceData.service_name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          {/* Premium Service Available */}
          <div className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm mb-8">
            <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
            Premium Service Available
          </div>
          
          {/* Title */}
          <h1 className="text-5xl lg:text-7xl font-bold mb-6">
            {serviceData.banner_title || serviceData.service_name}
          </h1>
          
          {/* Description */}
          <p className="text-xl lg:text-2xl text-white/90 mb-8 max-w-4xl mx-auto">
            {serviceData.banner_description || serviceData.service_description}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Service Description with Stats */}
        <section className="mb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                  Transform Your Vision into <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Reality</span>
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {serviceData.service_description}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  bg-clip-text text-transparent mb-2">500+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  bg-clip-text text-transparent mb-2">98%</div>
                  <div className="text-gray-600">Client Satisfaction</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={serviceData.service_image || "/api/placeholder/600/400"}
                  alt={serviceData.service_name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
              
              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#8e2de2] to-[#4a00e0] rounded-xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Fast Delivery</div>
                    <div className="text-sm text-gray-600">24-48 hours</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Enhanced What We Offer Section */}
        {serviceData.offers.length > 0 && (
          <section className="mb-32">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">
                What We <span className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  bg-clip-text text-transparent">Offer</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive solutions tailored to your specific needs and goals
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {serviceData.offers.map((offer) => (
                <div 
                  key={offer.id}
                  className="group relative bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                  
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={offer.image || "/api/placeholder/400/240"}
                      alt={offer.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                    <div className="absolute top-4 right-4">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white font-bold">
                        {serviceData.offers.indexOf(offer) + 1}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
                      {offer.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {offer.description}
                    </p>
                    
                    <button className="flex items-center space-x-2 text-blue-600 font-semibold group/link">
                      <span>Discover More</span>
                      <svg className="w-5 h-5 transform group-hover/link:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Interactive How It Works Section */}
        {serviceData.how_it_works.length > 0 && (
          <section className="mb-32">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">
                How It <span className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  bg-clip-text text-transparent">Works</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our streamlined process ensures quality and efficiency at every step
              </p>
            </div>

            <div className="relative">
              {/* Timeline */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#8e2de2] to-[#4a00e0]  hidden lg:block"></div>
              
              <div className="space-y-12 lg:space-y-24">
                {serviceData.how_it_works.map((step) => (
                  <div 
                    key={step.id}
                    className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                      serviceData.how_it_works.indexOf(step) % 2 === 0 ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Content */}
                    <div className="lg:w-1/2 space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#8e2de2] to-[#4a00e0]  rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                          {serviceData.how_it_works.indexOf(step) + 1}
                        </div>
                        <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    
                    {/* Image */}
                    <div className="lg:w-1/2 relative">
                      <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden shadow-2xl group">
                        <Image
                          src={step.image || "/api/placeholder/400/300"}
                          alt={step.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Enhanced Benefits Section */}
        {serviceData.benefits.length > 0 && (
          <section className="mb-32">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 lg:p-16 text-white relative overflow-hidden">
              {/* Background pattern */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-48 translate-y-48"></div>
              
              <div className="relative z-10 text-center mb-16">
                <h2 className="text-5xl font-bold mb-6">
                  Why Choose <span className="text-yellow-300">Us</span>?
                </h2>
                <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                  Discover the competitive advantages of our professional services
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                {serviceData.benefits.map((benefit) => (
                  <div 
                    key={benefit.id}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-white/20 group"
                  >
                    <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <div className="text-2xl">✨</div>
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white">
                      {benefit.title}
                    </h3>
                    <p className="text-blue-100 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Enhanced FAQ Section */}
        {serviceData.faqs.length > 0 && (
          <section className="mb-20">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">
                Frequently Asked <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Questions</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Everything you need to know about our {serviceData.service_name} service
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {serviceData.faqs.map((faq) => (
                <div 
                  key={faq.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group"
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="flex justify-between items-center w-full p-8 text-left hover:bg-gray-50 transition-colors duration-300 group"
                  >
                    <h3 className="text-xl font-semibold text-gray-900 pr-8 group-hover:text-blue-600 transition-colors">
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0">
                      <div className={`w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white transition-transform duration-300 ${
                        activeFaq === faq.id ? 'rotate-180' : ''
                      }`}>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ${
                    activeFaq === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-8 pb-8">
                      <div className="w-12 h-1 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  rounded-full mb-6"></div>
                      <p className="text-gray-600 leading-relaxed text-lg">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        <Testimonial/>
        <ContactForm onSuccess={() => {
          // Handle successful form submission if needed
          console.log("Contact form submitted successfully");
        }} />
      </div>

      {/* Add custom animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}