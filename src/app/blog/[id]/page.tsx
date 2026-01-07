"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import DOMPurify from "dompurify";
import Link from "next/link";
import Image from "next/image";

interface Blog {
  id: number;
  category: string;
  blog_title: string;
  blog_image: string;
  blog_description: string;
  hint: string;
  time_date: string;
  author: string;
  related_blogs: Blog[];
}

export default function BlogDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchBlog = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          `https://www.hypestrategies.net/api/api/blogs/${id}/`
        );
        setBlog(response.data);
      } catch (err) {
        console.error("Error fetching blog details:", err);
        setError("Failed to load blog post. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  // Format date function for international standards
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Reading time estimation function
  const calculateReadingTime = (text: string) => {
    const wordsPerMinute = 200;
    const textContent = text.replace(/<[^>]*>/g, ""); // Remove HTML tags
    const wordCount = textContent.split(/\s+/).length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blog post...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {error || "Blog not found"}
          </h2>
          <p className="text-gray-600 mb-6">
            The blog post you&apos;re looking for couldn&apos;t be loaded.
          </p>
          <button
            onClick={() => router.push("/blogs")}
            className="bg-pink-600 text-white px-6 py-3 rounded-lg hover:bg-pink-700 transition-colors duration-200"
          >
            Back to Blogs
          </button>
        </div>
      </div>
    );
  }

  const readingTime = calculateReadingTime(blog.blog_description);

  return (
    <div className="min-h-screen bg-white">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Blog Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Blog Header */}
            <article className="bg-white rounded-xl">
              {/* Category and Meta */}
              <div className="mb-6">
                <span className="inline-block bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">
                  {blog.category}
                </span>
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <span>{formatDate(blog.time_date)}</span>
                  <span className="mx-2">•</span>
                  <span>{readingTime} min read</span>
                  <span className="mx-2">•</span>
                  <span>By {blog.author}</span>
                </div>
              </div>

              {/* Blog Title */}
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {blog.blog_title}
              </h1>

              {/* Featured Image */}
              <div className="mb-8 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={blog.blog_image}
                  alt={blog.blog_title}
                  width={800}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>

              {/* Blog Content */}
              <div className="prose prose-lg max-w-none">
                <div
                  className="text-gray-700 leading-relaxed text-lg"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(blog.blog_description || ""),
                  }}
                />
              </div>

              {/* Hint Box */}
              {blog.hint && (
                <div className="mt-8 p-6 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  border-l-4 border-pink-500 rounded-lg shadow-sm">
                  <h3 className="text-xl font-semibold mb-3 text-gray-900 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-pink-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    Key Insight
                  </h3>
                  <p className="text-gray-700 text-lg">{blog.hint}</p>
                </div>
              )}

              {/* Author Info */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                    <span className="text-pink-600 font-semibold text-lg">
                      {blog.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{blog.author}</h4>
                    <p className="text-gray-500 text-sm">
                      Published on {formatDate(blog.time_date)}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-8">
              {/* Related Posts */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">RELATED POSTS</h3>
                <div className="space-y-4">
                  {/* Dynamic Related Blogs from API */}
                  {blog.related_blogs && blog.related_blogs.length > 0 ? (
                    blog.related_blogs.map((relatedBlog) => (
                      <Link
                        key={relatedBlog.id}
                        href={`/blogs/${relatedBlog.id}`}
                        className="block border-b border-gray-200 pb-4 last:border-b-0 last:pb-0 hover:bg-gray-100 -mx-2 px-2 rounded-lg transition-colors duration-200 group"
                      >
                        <div className="flex items-start space-x-3">
                          {/* Related Blog Image */}
                          <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden relative">
                            <Image
                              src={relatedBlog.blog_image}
                              alt={relatedBlog.blog_title}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-200"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 mb-1 hover:text-pink-600 transition-colors duration-200 line-clamp-2 text-sm leading-tight">
                              {relatedBlog.blog_title}
                            </h4>
                            <p className="text-gray-500 text-xs">
                              {relatedBlog.time_date 
                                ? `${calculateReadingTime(relatedBlog.blog_description || "")} mins read • ${formatDate(relatedBlog.time_date)}`
                                : "Click to read more"
                              }
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))
                  ) : (
                    // Fallback static content when no related blogs are available
                    <p className="text-gray-500 text-sm">No related posts available.</p>
                  )}
                </div>
              </div>

              {/* Newsletter Subscription */}
              <div className="bg-gradient-to-br from-pink-500 to-blue-600 rounded-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">SUBSCRIBE TO OUR NEWSLETTER</h3>
                <p className="text-pink-100 mb-4 text-sm">
                  Grow your business with actionable digital marketing strategies. Subscribe now!
                </p>
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-4 py-3 rounded-lg bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder-pink-200 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="w-full bg-white text-pink-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                    SUBSCRIBE NOW →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}