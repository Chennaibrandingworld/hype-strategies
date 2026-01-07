"use client";
import React, { useState } from "react";
import axios from "axios";

interface ContactFormProps {
  onSuccess: () => void;
}

export default function ContactForm({ onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    best_time_to_talk: "",
    project_information: "",
  });
  const [submitStatus, setSubmitStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(
        "https://www.hypestrategies.net/api/api/contact-form/",
        formData
      );
      setSubmitStatus("Your message has been sent successfully!");
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        best_time_to_talk: "",
        project_information: "",
      });
      onSuccess();
    } catch (error) {
      setSubmitStatus("Failed to submit. Please try again.");
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      {/* Background decorative elements */}
      <div className="absolute -top-6 -left-6 w-24 h-24 bg-pink-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-purple-200/20 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
      
      <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-10 lg:p-12 shadow-2xl border border-white/20">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-pink-500/10 to-purple-500/10 rounded-full border border-pink-200/50 mb-4">
            <span className="w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full mr-2 animate-pulse"></span>
            <span className="text-sm font-semibold text-gray-600">GET IN TOUCH</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-4">
            Let&apos;s Start a Conversation
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Ready to bring your ideas to life? We&apos;d love to hear about your project and discuss how we can help you succeed.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Name Fields */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                First Name *
              </label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-300 text-gray-900 placeholder-gray-400 shadow-sm hover:shadow-md"
                placeholder="Enter your first name"
              />
            </div>
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Last Name *
              </label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-300 text-gray-900 placeholder-gray-400 shadow-sm hover:shadow-md"
                placeholder="Enter your last name"
              />
            </div>
          </div>

          {/* Email Field */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Email Address *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-300 text-gray-900 placeholder-gray-400 shadow-sm hover:shadow-md"
              placeholder="your.email@example.com"
            />
          </div>

          {/* Best Time to Talk */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Preferred Contact Time *
            </label>
            <select
              name="best_time_to_talk"
              value={formData.best_time_to_talk}
              onChange={handleChange}
              required
              className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-300 text-gray-900 shadow-sm hover:shadow-md appearance-none"
            >
              <option value="">Select your preferred time</option>
              <option value="Morning (9 AM - 12 PM)">🌅 Morning (9 AM - 12 PM)</option>
              <option value="Afternoon (12 PM - 3 PM)">☀️ Afternoon (12 PM - 3 PM)</option>
              <option value="Evening (3 PM - 6 PM)">🌇 Evening (3 PM - 6 PM)</option>
            </select>
          </div>

          {/* Project Information */}
          <div className="group">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Project Details *
            </label>
            <textarea
              name="project_information"
              value={formData.project_information}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-6 py-4 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-pink-500/20 focus:border-pink-500 transition-all duration-300 text-gray-900 placeholder-gray-400 shadow-sm hover:shadow-md resize-none"
              placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="group relative w-full bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  text-white py-5 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-[1.02] transition-all duration-300 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <span className="relative z-10 flex items-center justify-center">
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Sending Message...
                </>
              ) : (
                <>
                  Send Message
                  <svg className="w-5 h-5 ml-3 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </form>

        {/* Status Message */}
        {submitStatus && (
          <div className={`mt-8 p-4 rounded-2xl text-center transition-all duration-300 ${
            submitStatus.includes("successfully") 
              ? "bg-green-50 border border-green-200 text-green-700" 
              : "bg-red-50 border border-red-200 text-red-700"
          }`}>
            <div className="flex items-center justify-center space-x-2">
              {submitStatus.includes("successfully") ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              )}
              <span className="font-medium">{submitStatus}</span>
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            We typically respond within 24 hours during business days
          </p>
        </div>
      </div>
    </div>
  );
}