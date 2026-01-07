"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-12"> {/* Reduced from py-24 → py-16 */}
      {/* Hero Background Container with Curved Corners */}
      <div
        className="relative max-w-7xl mx-auto rounded-3xl overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/img/hype_ban.jpg')" }}
      >
        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center py-16 px-6 lg:px-12"> {/* Reduced py-20 → py-16, gap-12 → gap-8 */}
          {/* Text Content */}
          <div className="space-y-4 max-w-xl"> {/* space-y-6 → space-y-4 */}
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-gradient-to-r from-pink-100 to-blue-100 border border-pink-200">
              <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
              <span className="text-sm font-medium text-gray-700">Leading Digital Agency</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-snug">
              We Build{" "}
              <span className="bg-gradient-to-r from-pink-500 to-blue-500 bg-clip-text text-transparent">
                Future-Ready
              </span>{" "}
              Digital Experiences
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-white/90 leading-relaxed">
              Designing, developing and growing brands with smart technology & creativity.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-3"> {/* mt-4 → mt-3 */}
              <Link
                href="/contact"
                className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 text-center transition-all duration-200"
              >
                Get a Free Quote
              </Link>
              <Link
                href="/contact"
                className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold shadow-md hover:shadow-lg hover:scale-105 text-center transition-all duration-200"
              >
                Let’s Talk
              </Link>
              <Link
                href="/contact"
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:border-pink-300 hover:bg-white hover:text-gray-900 text-center transition-all duration-200"
              >
                Start a Project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
