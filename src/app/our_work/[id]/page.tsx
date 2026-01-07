"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Testimonials from "@/app/components/Testimonial";
import ContactForm from "@/app/components/ContactForm";

// Define TypeScript interfaces
interface WorkImage {
  id: number;
  image: string;
}

interface WorkDetail {
  id: number;
  title: string;
  banner_image: string;
  banner_title: string;
  banner_description: string;
  description1: string;
  description?: string;
  hint: string;
  tools: string;
  images: WorkImage[];
}

export default function OurWorkDetailPage() {
  const params = useParams();
  const id = params?.id;
  const [work, setWork] = useState<WorkDetail | null>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`https://www.hypestrategies.net/api/api/our-work/${id}/`)
      .then((res) => res.json())
      .then(setWork)
      .catch((err) => console.error("Error fetching work details:", err));
  }, [id]);

  if (!work) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 text-lg">Loading project details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Banner Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-12">
        <div
          className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${work.banner_image})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 grid lg:grid-cols-2 items-center min-h-[500px] py-12 px-6 lg:px-12">
            {/* Left Side - Title */}
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                {work.banner_title || work.title}
              </h1>
            </div>

            {/* Right Side - Description & Button */}
            <div className="text-white space-y-6">
              <p className="text-lg leading-relaxed max-w-md ml-auto">
                {work.banner_description}
              </p>
              
              {/* Learn More Button */}
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    document.getElementById('content-below')?.scrollIntoView({ 
                      behavior: 'smooth' 
                    });
                  }}
                  className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 Enhanced Content Section */}
      <section id="content-below" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Project Overview */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 lg:p-12 shadow-lg border border-gray-100">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-gradient-to-rfrom-[#8e2de2] to-[#4a00e0] rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Project Overview
                </h2>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {work.description1}
                </p>
                
                {work.description && (
                  <div className="text-gray-600 leading-relaxed whitespace-pre-line">
                    {work.description}
                  </div>
                )}
              </div>
            </div>

            {/* 🔹 Enhanced Gallery */}
            {work.images?.length > 0 && (
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 lg:p-12 shadow-lg border border-gray-100">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  rounded-2xl flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    Project Gallery
                  </h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {work.images.map((img, index) => (
                    <div
                      key={img.id}
                      className="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
                    >
                      <div className="aspect-video overflow-hidden">
                        <Image
                          src={img.image}
                          alt={`Project screenshot ${index + 1}`}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                      </div>
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500 flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                          <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                            <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 🔹 Sidebar - Project Details */}
          <div className="space-y-8">
            {/* Tools Card */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100">
              <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-3">
                {work.tools?.split(',').map((tool: string, index: number) => (
                  <span 
                    key={index}
                    className="px-4 py-2 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  text-blue-700 rounded-xl text-sm font-medium border border-blue-200 hover:from-blue-100 hover:to-purple-100 transition-all duration-300 hover:scale-105"
                  >
                    {tool.trim()}
                  </span>
                ))}
              </div>
            </div>

            {/* Key Insights Card */}
            {work.hint && (
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100">
                <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Key Insight
                </h4>
                <p className="text-gray-700 leading-relaxed bg-yellow-50 border-l-4 border-yellow-400 pl-4 py-2 rounded">
                  {work.hint}
                </p>
              </div>
            )}

            {/* Project Stats */}
            <div className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100">
              <h4 className="text-xl font-bold text-gray-900 mb-6">Project Highlights</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Status</span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">Completed</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-600">Category</span>
                  <span className="text-gray-900 font-medium">Web Development</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-600">Images</span>
                  <span className="text-gray-900 font-medium">{work.images?.length || 0}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Testimonials/>
      <ContactForm onSuccess={() => {
        // Handle successful form submission if needed
        console.log("Contact form submitted successfully");
      }} />
    </div>
  );
}