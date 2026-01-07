"use client";
import React, { useEffect, useRef } from 'react';

export const HomeBanner = () => {
  // Sample images - replace with your actual images
  const collageImages = [
    'https://www.elephantintheboardroom.com.au/themes/custom/eitb_main_theme/images/sliderimage07min.webp',
    'https://www.elephantintheboardroom.com.au/themes/custom/eitb_main_theme/images/sliderimage4min.webp',
    'https://cdn.mos.cms.futurecdn.net/gnG2Z6pK7CTBJmw4pRUy8i.jpg',
    'https://static.vecteezy.com/system/resources/previews/022/254/572/large_2x/robot-working-on-laptop-computer-artificial-intelligence-concept-3d-rendering-generative-ai-free-photo.jpg',
    'https://as2.ftcdn.net/v2/jpg/02/22/47/97/1000_F_222479791_SvBNxEf7UAxTKjAuG4fZYGJwRFyeIy0b.jpg',
    'https://wallpapers.com/images/featured/laptop-murjp1nk4lp1idlt.jpg',
    'https://wallpapers.com/images/file/computer-background-48xq54gufv457qzq.jpg',
    'https://assets.quizlet.com/static/i/share/share-set.1f4740293bbc750.png',
    'https://s3.amazonaws.com/cms.ipressroom.com/219/files/20230/63b453d8b3aed33c5b505dff_geforce-rtx-40-series-laptops/geforce-rtx-40-series-laptops_a83bb877-4841-4715-9517-277f8dfd57c2-prv.jpg',
    'http://babblingpanda.com/wp-content/uploads/2018/05/Email.jpeg'
  ];

  // Split images into two columns
  const column1Images = collageImages.slice(0, 5);
  const column2Images = collageImages.slice(5, 10);

  const column1Ref = useRef<HTMLDivElement>(null);
  const column2Ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (column1Ref.current && column2Ref.current && contentRef.current) {
        // When column1 scrolls down, column2 scrolls up
        const scrollTop = column1Ref.current.scrollTop;
        const maxScroll = column1Ref.current.scrollHeight - column1Ref.current.clientHeight;
        const column2Scroll = maxScroll - scrollTop;
        
        column2Ref.current.scrollTop = column2Scroll;

        // Move content based on scroll position
        const scrollPercentage = scrollTop / maxScroll;
        const contentMove = scrollPercentage * 100; // Move content by percentage
        
        contentRef.current.style.transform = `translateY(-${contentMove}px)`;
      }
    };

    const column1 = column1Ref.current;
    if (column1) {
      column1.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (column1) {
        column1.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-pink-200 relative overflow-hidden">
      <div className="container mx-auto px-6 h-screen flex items-center overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start w-full h-full">
          {/* Left Side - Content that scrolls with images */}
          <div className="h-full flex items-center justify-center">
            <div 
              ref={contentRef}
              className="text-gray-800 z-10 transition-transform duration-100 ease-linear"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] bg-clip-text text-transparent">
                  Welcome to Our Creative Space
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed HelveticaNeue">
                Discover amazing experiences and create unforgettable moments with our premium services. 
                We bring your vision to life with creativity and innovation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0]  text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-purple-700 hover:to-pink-600 transform hover:scale-105 transition-all duration-300 shadow-lg">
                  Get Started
                </button>
                <button className="border-2 border-purple-500 text-purple-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-purple-500 hover:text-white transform hover:scale-105 transition-all duration-300">
                  Learn More
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Dual Column Opposite Scroll with Larger Images */}
          <div className="relative h-[700px] lg:h-[900px] flex gap-6">
            {/* First Column - Scrolls Down (main scroll controller) */}
            <div 
              ref={column1Ref}
              className="flex-1 overflow-y-auto scrollbar-hide"
            >
              <div className="flex flex-col gap-6">
                {column1Images.map((image, index) => (
                  <div
                    key={index}
                    className="relative group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={`Collage ${index + 1}`}
                      width={500}
                      height={288}
                      className="w-full h-64 lg:h-72 object-cover rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-3xl transition-all duration-300"></div>
                  </div>
                ))}
                {/* Duplicate images for continuous scroll */}
                {column1Images.map((image, index) => (
                  <div
                    key={`dup-${index}`}
                    className="relative group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={`Collage ${index + 1}`}
                      width={500}
                      height={288}
                      className="w-full h-64 lg:h-72 object-cover rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-3xl transition-all duration-300"></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Second Column - Scrolls Up (controlled by first column) */}
            <div 
              ref={column2Ref}
              className="flex-1 overflow-y-auto scrollbar-hide"
            >
              <div className="flex flex-col gap-6">
                {column2Images.map((image, index) => (
                  <div
                    key={index}
                    className="relative group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={`Collage ${index + 6}`}
                      width={500}
                      height={288}
                      className="w-full h-64 lg:h-72 object-cover rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-3xl transition-all duration-300"></div>
                  </div>
                ))}
                {/* Duplicate images for continuous scroll */}
                {column2Images.map((image, index) => (
                  <div
                    key={`dup-${index}`}
                    className="relative group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image}
                      alt={`Collage ${index + 6}`}
                      width={500}
                      height={288}
                      className="w-full h-64 lg:h-72 object-cover rounded-3xl shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-3xl transition-all duration-300"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background decorative elements - lighter version */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-200/30 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-pink-300/20 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-100/40 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-4000"></div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
};