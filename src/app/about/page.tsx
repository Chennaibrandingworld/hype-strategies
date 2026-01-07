"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Testimonials from "../components/Testimonial";
import ContactForm from "../components/ContactForm";

interface CoreValue {
  id: number;
  title: string;
  image: string;
}

interface SetsUsApart {
  id: number;
  title: string;
  image: string;
}

interface AboutData {
  banner_image: string;
  banner_title: string;
  banner_description: string;
  our_story_image: string;
  our_story_title: string;
  our_story_description: string;
  our_vision_description: string;
  our_mission_description: string;
  our_approach_image: string;
  our_approach_title: string;
  our_approach_description: string;
  core_values: CoreValue[];
  sets_us_apart: SetsUsApart[];
}

export default function AboutPage() {
  const [about, setAbout] = useState<AboutData | null>(null);

  useEffect(() => {
    fetch("https://www.hypestrategies.net/api/api/about-us/")
      .then((res) => res.json())
      .then(setAbout)
      .catch((err) => console.error("Error fetching about data:", err));
  }, []);

  if (!about) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800">
      {/* Banner Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-12">
        <div
          className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-cover bg-center"
          style={{ backgroundImage: `url(${about.banner_image})` }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 grid lg:grid-cols-2 items-center min-h-[500px] py-12 px-6 lg:px-12">
            {/* Left Side - Title */}
            <div className="text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8">
                {about.banner_title}
              </h1>
            </div>

            {/* Right Side - Description & Button */}
            <div className="text-white space-y-6">
              <p className="text-lg leading-relaxed max-w-md ml-auto">
                {about.banner_description}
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

      {/* Our Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-1/2 relative h-96">
            <Image
              src={about.our_story_image}
              alt="Our Story"
              fill
              className="rounded-2xl shadow-lg object-cover"
            />
          </div>
          <div className="lg:w-1/2 space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">
              {about.our_story_title}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              {about.our_story_description}
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12">
            Our Vision & Mission
          </h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-white/10 p-8 rounded-2xl border border-white/20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">🎯 Vision</h3>
              <p className="text-lg leading-relaxed">
                {about.our_vision_description}
              </p>
            </div>
            <div className="bg-white/10 p-8 rounded-2xl border border-white/20 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">🚀 Mission</h3>
              <p className="text-lg leading-relaxed">
                {about.our_mission_description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Approach Section
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 flex flex-col lg:flex-row items-center gap-10">
          <div className="lg:w-1/2 space-y-4">
            <h2 className="text-4xl font-bold text-gray-900">
              {about.our_approach_title}
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              {about.our_approach_description}
            </p>
          </div>
          <div className="lg:w-1/2 relative h-96">
            <Image
              src={about.our_approach_image}
              alt="Our Approach"
              fill
              className="rounded-2xl shadow-lg object-cover"
            />
          </div>
        </div>
      </section> */}

      {/* Core Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Core Values</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {about.core_values.map((value: CoreValue) => (
              <div
                key={value.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 p-6"
              >
                <div className="relative h-40 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={value.image}
                    alt={value.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {value.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">
            What Sets Us{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              Apart
            </span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {about.sets_us_apart.map((item: SetsUsApart) => (
              <div
                key={item.id}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 p-6"
              >
                <div className="relative h-40 mb-4 rounded-xl overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials/>
      <ContactForm onSuccess={function (): void {
        throw new Error("Function not implemented.");
      } }/>
    </div>
  );
}