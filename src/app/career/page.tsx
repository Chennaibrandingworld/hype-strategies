

// "use client";
// import React, { useEffect, useState } from "react";
// import Link from "next/link";

// const CareerPage = () => {
//   const [careers, setCareers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchCareers = async () => {
//       try {
//         const res = await fetch("https://www.hypestrategies.net/api/api/careers/");
//         const data = await res.json();
//         setCareers(data);
//       } catch (error) {
//         console.error("Error fetching careers:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCareers();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-50 text-gray-800">
//       {/* Banner */}
//       <div className="relative w-full h-[60vh] bg-gray-900">
//         <img
//           src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1600&q=80"
//           alt="Career Banner"
//           className="w-full h-full object-cover opacity-70"
//         />
//         <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center">
//           <h1 className="text-4xl md:text-5xl font-bold mb-3">Join Our Team</h1>
//           <p className="text-lg md:text-xl max-w-2xl">
//             Explore exciting opportunities and grow your career with us.
//           </p>
//         </div>
//       </div>

//       {/* Career List */}
//       <div className="max-w-6xl mx-auto px-6 py-12">
//         <h2 className="text-3xl font-semibold mb-6 text-center">Current Openings</h2>

//        {loading ? (
//   <p className="text-center text-gray-500">Loading job openings...</p>
// ) : careers.length === 0 ? (
//   <p className="text-center text-gray-500 text-lg py-12">
//     🚫 No vacancies currently available. Please check back later.
//   </p>
// ) : (
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {careers.map((job) => (
//               <div
//                 key={job.id}
//                 className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border border-gray-100"
//               >
//                 <h3 className="text-xl font-bold mb-2 text-blue-700">{job.role}</h3>
//                 <p className="text-gray-600 mb-2">
//                   <strong>Vacancy:</strong> {job.vacancy}
//                 </p>
//                 <div
//                   className="text-gray-700 text-sm mb-4"
//                   dangerouslySetInnerHTML={{ __html: job.job_description }}
//                 />
//                 <Link href={`/career/${job.id}`}>
//                   <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
//                     Apply Now
//                   </button>
//                 </Link>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default CareerPage;


"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// Define the structure of each career object
interface Career {
  id: number;
  role: string;
  vacancy: number;
  job_description: string;
}

const CareerPage: React.FC = () => {
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCareers = async () => {
      try {
        const res = await fetch("https://www.hypestrategies.net/api/api/careers/");
        if (!res.ok) throw new Error("Failed to fetch careers");
        const data: Career[] = await res.json();
        setCareers(data);
      } catch (error) {
        console.error("Error fetching careers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCareers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Banner */}
      <div className="relative w-full h-[60vh] ">
      <Image
  src="/assets/img/career.jpg"
  alt="Career Banner"
  fill
  priority
  className="object-cover opacity-70"
/>
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center">
          {/* <h1 className="text-4xl md:text-5xl font-bold mb-3">Join Our Team</h1>
          <p className="text-lg md:text-xl max-w-2xl">
            Explore exciting opportunities and grow your career with us.
          </p> */}
        </div>
      </div>

      {/* Career List */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold mb-6 text-center">Current Openings</h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading job openings...</p>
        ) : careers.length === 0 ? (
          <p className="text-center text-gray-500 text-lg py-12">
            🚫 No vacancies currently available. Please check back later.
          </p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {careers.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition border border-gray-100"
              >
                <h3 className="text-xl font-bold mb-2 text-blue-700">{job.role}</h3>
                <p className="text-gray-600 mb-2">
                  <strong>Vacancy:</strong> {job.vacancy}
                </p>
                <div
                  className="text-gray-700 text-sm mb-4"
                  dangerouslySetInnerHTML={{ __html: job.job_description }}
                />
                <Link href={`/career/${job.id}`}>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Apply Now
                  </button>
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CareerPage;
