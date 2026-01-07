"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import Testimonials from "../components/Testimonial";
import ContactForm from "../components/ContactForm";

interface Blog {
  id: number;
  category: string;
  blog_title: string;
  blog_image: string;
  blog_description: string;
  hint: string;
  time_date: string;
  author: string;
}

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://www.hypestrategies.net/api/api/blogs/")
      .then((res) => {
        setBlogs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (  
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 text-lg">Loading project details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-12 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">Our Blogs</h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto">
            Read expert insights, updates, and stories from our creative team.
          </p>
        </div>
      </section>
      
      {/* BLOG */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-6 py-12 max-w-7xl mx-auto">
        {/* LEFT SIDE */}
        <div>
          <h6 className="text-[#D4196E] font-urbanist text-[16px] md:text-[24px] font-bold leading-[14px] md:leading-[30px] tracking-[-0.32px] md:tracking-[-0.48px] uppercase m-0">
            Blog Style
          </h6>

          <h1 className="text-[#090909] font-urbanist text-[40px] md:text-[72px] font-black leading-[48px] md:leading-[78px] tracking-[-2.16px] mt-4">
            Discover Our Latest Posts
          </h1>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search blogs..."
              className="w-full border border-gray-300 rounded-xl py-3 pl-12 pr-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            {/* <Search className="absolute left-4 top-3.5 text-gray-500" size={22} /> */}
          </div>
          <p className="mt-4 text-gray-600 text-sm">
            Type to search and explore your favorite blog topics.
          </p>
        </div>
      </div>

      {/* Blog Cards */}
      <section className="max-w-7xl mx-auto px-6 md:px-20 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {blogs.map((blog) => (
          <Link key={blog.id} href={`/blog/${blog.id}`}>
            <div className="bg-gray-50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer">
              <div className="relative w-full h-56">
                <Image
                  src={blog.blog_image}
                  alt={blog.blog_title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold mb-2 text-gray-900 line-clamp-2">
                  {blog.blog_title}
                </h2>
                <div
                  className="text-gray-700 mb-4 line-clamp-3 prose prose-sm max-w-none"
                  dangerouslySetInnerHTML={{ __html: blog.blog_description }}
                />
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{new Date(blog.time_date).toLocaleDateString()}</span>
                  <span className="italic">by {blog.author}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center px-6 py-12 max-w-7xl mx-auto">
        {/* LEFT SIDE */}
        <div>
          <h6 className="text-[#D4196E] font-urbanist text-[16px] md:text-[24px] font-bold leading-[14px] md:leading-[30px] tracking-[-0.32px] md:tracking-[-0.48px] uppercase m-0">
            Blog Style
          </h6>

          <h1 className="text-[#090909] font-urbanist text-[40px] md:text-[72px] font-black leading-[48px] md:leading-[78px] tracking-[-2.16px] mt-4">
            Discover Our Latest Posts
          </h1>
        </div>

        {/* RIGHT SIDE */}
        <div>
      <p className="mt-4 text-gray-600 text-sm">
  We&apos;ve partnered with forward-thinking businesses across Australia to craft digital solutions that deliver. Here&apos;s how they&apos;ve described the Elephant experience.
</p>


          <div>
            <Link
              href="/reviews"
              className="flex h-12 w-fit items-center justify-center gap-1 bg-[#D4196E] px-[18px] pl-[22px] rounded-full text-white font-urbanist text-[16px] font-bold leading-[48px] tracking-[-0.32px] uppercase no-underline transition-all duration-[1200ms] ease-in-out mt-5"
            >
              SEE ALL REVIEWS
            </Link>
          </div>
        </div>
      </div>

      <Testimonials/>
      <ContactForm onSuccess={function (): void {
        throw new Error("Function not implemented.");
      } }/>
    </div>
  );
}