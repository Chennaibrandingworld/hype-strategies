"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Testimonials from "../components/Testimonial";
import ContactForm from "../components/ContactForm";

// Define TypeScript interfaces
interface BannerData {
  id: number;
  banner_image: string;
  banner_title: string;
  banner_description: string;
}

interface WorkItem {
  id: number;
  image: string;
  title: string;
  hint: string;
  description?: string;
  created_at?: string;
}

export default function OurWorkPage() {
  const [banner, setBanner] = useState<BannerData | null>(null);
  const [works, setWorks] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const bannerRes = await fetch(
          "https://www.hypestrategies.net/api/api/our-work/banner/"
        );
        const bannerData = await bannerRes.json();
        setBanner(bannerData);

        const worksRes = await fetch(
          "https://www.hypestrategies.net/api/api/our-work/"
        );
        const worksData = await worksRes.json();
        setWorks(worksData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gradient-to-r from-[#8e2de2] to-[#4a00e0] "></div>
      </div>
    );
  }

  if (!banner) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600 text-lg font-medium">
        No banner found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8e2de2] to-[#4a00e0]  text-gray-800">
   
      {/* 🔹 Our Work Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Section Header */}
        <div className="text-center mb-16">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-blue-100 border border-pink-200 mb-6">
            <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
            <span className="text-sm font-medium text-gray-700">Our Projects</span>
          </div>
          
        
        </div>

        {/* Works Grid */}
        {works.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No works found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {works.map((work) => (
              <Link key={work.id} href={`/our_work/${work.id}`}>
                <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 bg-white cursor-pointer transform hover:-translate-y-2 h-full flex flex-col">
                  
                  {/* Image */}
                  <div className="relative overflow-hidden flex-1">
                    <Image
                      src={work.image}
                      alt={work.title}
                      width={600}
                      height={256}
                      className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content - Only Title and Hint */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-pink-500 group-hover:to-blue-500 group-hover:bg-clip-text transition-all duration-300">
                      {work.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {work.hint}
                    </p>
                  </div>

                  {/* Gradient Border Bottom */}
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
      <Testimonials/>
      <ContactForm onSuccess={() => {
        // Handle successful form submission if needed
        console.log("Contact form submitted successfully");
      }} />
    </div>
  );
}