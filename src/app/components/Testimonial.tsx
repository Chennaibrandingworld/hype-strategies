// "use client";
// import React, { useEffect, useState } from "react";
// import Image from "next/image";

// // ✅ Define type for a testimonial item
// interface Testimonial {
//   id: number;
//   image: string;
//   title: string;
//   role: string;
//   description: string;
//   created_at: string;
// }

// export default function Testimonials() {
//   const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [currentSlide, setCurrentSlide] = useState<number>(0);

//   useEffect(() => {
//     const fetchTestimonials = async () => {
//       try {
//         const response = await fetch(
//           "https://www.hypestrategies.net/api/api/testimonials/"
//         );
//         if (!response.ok) {
//           throw new Error("Failed to fetch testimonials");
//         }
//         const data: Testimonial[] = await response.json();
//         setTestimonials(data);
//       } catch (error) {
//         console.error("Error fetching testimonials:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchTestimonials();
//   }, []);

//   // Auto slide functionality
//   useEffect(() => {
//     if (testimonials.length === 0) return;

//     const interval = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % testimonials.length);
//     }, 5000); // Change slide every 5 seconds

//     return () => clearInterval(interval);
//   }, [testimonials.length]);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center py-20">
//         <p className="text-gray-500 text-lg font-medium">Loading testimonials...</p>
//       </div>
//     );
//   }

//   if (testimonials.length === 0) {
//     return (
//       <div className="flex justify-center items-center py-20">
//         <p className="text-gray-500 text-lg font-medium">No testimonials available.</p>
//       </div>
//     );
//   }

//   return (
//     <section className="py-16 bg-gray-50">
//       <div className="max-w-4xl mx-auto px-6">
//         {/* New Header Content Design */}
//         <div className="text-center mb-12">
//           {/* TESTIMONIALS Badge */}
//           <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-50 border border-red-200 mb-4">
//             <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
//             <span className="text-sm font-semibold text-red-600">TESTIMONIALS</span>
//           </div>
          
//           {/* Main Title */}
//           <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
//             Voices of Success
//           </h2>
          
//           {/* Subtitle */}
//           <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
//             Discover what our clients have to say about their journey with us
//           </p>
//         </div>

//         {/* Carousel Container */}
//         <div className="relative">
//           {/* Testimonial Slides - Only one visible at a time */}
//           <div className="overflow-hidden">
//             <div
//               className="flex transition-transform duration-500 ease-in-out"
//               style={{
//                 transform: `translateX(-${currentSlide * 100}%)`,
//               }}
//             >
//               {testimonials.map((item) => (
//                 <div
//                   key={item.id}
//                   className="w-full flex-shrink-0"
//                 >
//                   <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-8 flex gap-8 items-start">
//                     {/* Left: Square Image and Basic Info */}
//                     <div className="flex flex-col items-center text-center min-w-[140px]">
//                       <Image
//                         src={item.image}
//                         alt={item.title}
//                         width={112}
//                         height={112}
//                         className="w-28 h-28 object-cover mb-4 shadow-md"
//                       />
//                       <h3 className="text-xl font-semibold text-gray-800 mb-2">
//                         {item.title}
//                       </h3>
//                       <p className="text-sm text-red-600 font-medium">{item.role}</p>
//                     </div>

//                     {/* Right: Description */}
//                     <div className="flex-1">
//                       <p className="text-gray-600 text-lg leading-relaxed">
//                         &ldquo;{item.description}&rdquo;
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Navigation Dots - Simple indicator */}
//         <div className="flex justify-center space-x-2 mt-8">
//           {testimonials.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => setCurrentSlide(index)}
//               className={`w-3 h-3 rounded-full transition-all duration-300 ${
//                 index === currentSlide ? 'bg-red-600' : 'bg-gray-300'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

// ✅ Define type for a testimonial item
interface Testimonial {
  id: number;
  image: string;
  title: string;
  role: string;
  description: string;
  created_at: string;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await fetch(
          "https://www.hypestrategies.net/api/api/testimonials/"
        );
        if (!response.ok) {
          throw new Error("Failed to fetch testimonials");
        }
        const data: Testimonial[] = await response.json();
        setTestimonials(data);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  // Auto slide functionality
  useEffect(() => {
    if (testimonials.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-500 text-lg font-medium">Loading testimonials...</p>
      </div>
    );
  }

  if (testimonials.length === 0) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-500 text-lg font-medium">No testimonials available.</p>
      </div>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-red-50 border border-red-200 mb-4">
            <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
            <span className="text-sm font-semibold text-red-600">TESTIMONIALS</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Voices of Success
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover what our clients have to say about their journey with us
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {testimonials.map((item) => (
                <div key={item.id} className="w-full flex-shrink-0">
                  <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-8 flex gap-8 items-start">
                    {/* ✅ Left Section (image hidden if not uploaded) */}
                    <div
                      className={`flex flex-col items-center text-center ${
                        item.image ? "min-w-[140px]" : "hidden md:block md:w-0"
                      }`}
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={112}
                          height={112}
                          className="w-28 h-28 object-cover mb-4 shadow-md rounded-xl"
                        />
                      ) : null}

                      
                    </div>

                    {/* ✅ Right Section (description) */}
                    <div
                      className={`flex-1 ${
                        !item.image ? "text-center" : "text-left"
                      }`}
                    >
                      <p className="text-gray-600 text-lg leading-relaxed">
                        &ldquo;{item.description}&rdquo;
                      </p>
                      <div className="text-center">
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-red-600 font-medium">{item.role}</p>
                         </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-red-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
