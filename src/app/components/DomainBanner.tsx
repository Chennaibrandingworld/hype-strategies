"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

interface Domain {
  id: number;
  Domain_name: string;
  Domain_description: string;
  banner_image: string;
  banner_title: string;
  banner_description: string;
}

interface DomainBannerProps {
  domainId: number;
}

export default function DomainBanner({ domainId }: DomainBannerProps) {
  const [domain, setDomain] = useState<Domain | null>(null);

  useEffect(() => {
    const fetchDomain = async () => {
      try {
        const res = await fetch("https://www.hypestrategies.net/api/api/domain-list/");
        const data: Domain[] = await res.json();

        // Find the matching domain by ID
        const matchedDomain = data.find((item) => item.id === domainId);
        setDomain(matchedDomain || null);
      } catch (error) {
        console.error("Error fetching domain data:", error);
      }
    };

    fetchDomain();
  }, [domainId]);

  if (!domain) {
    return (
      <div className="flex items-center justify-center py-20 text-gray-500">
        Loading domain banner...
      </div>
    );
  }

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-12">
      <div
        className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-cover bg-center bg-no-repeat shadow-2xl"
        style={{
          backgroundImage: `url(${domain.banner_image})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center py-16 px-6 lg:px-12">
          {/* Left Content */}
          <div className="space-y-6 max-w-xl">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Available Now
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
              {domain.banner_title || domain.Domain_name}
            </h1>

            <p className="text-lg text-white/90 leading-relaxed">
              {domain.banner_description || domain.Domain_description}
            </p>
          </div>

          {/* Right Image */}
          <div className="relative h-72 lg:h-80 rounded-2xl overflow-hidden shadow-xl hidden lg:block">
            <Image
              src={domain.banner_image}
              alt={domain.banner_title || domain.Domain_name}
              fill
              className="object-cover transform hover:scale-105 transition-transform duration-300"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
