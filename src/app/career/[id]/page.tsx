// "use client";
// import React, { useEffect, useState } from "react";
// import { useParams } from "next/navigation";
// import Link from "next/link";

// const CareerDetailPage = () => {
//   const { id } = useParams();
//   const [career, setCareer] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({
//     career_role: "",
//     name: "",
//     email: "",
//     mobile: "",
//     resume: "",
//   });
//   const [success, setSuccess] = useState(false);
//   const [submitting, setSubmitting] = useState(false);

//   // Fetch individual career data
//   useEffect(() => {
//     const fetchCareer = async () => {
//       try {
//         const res = await fetch(
//           `https://www.hypestrategies.net/api/api/careers/${id}/`
//         );
//         const data = await res.json();
//         setCareer(data);
//         setFormData((prev) => ({ ...prev, career_role: data.role }));
//       } catch (error) {
//         console.error("Error fetching career:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) {
//       fetchCareer();
//     }
//   }, [id]);

//   // Handle form input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   // Handle form submission
//  // 🧾 Update handleSubmit function
// const handleSubmit = async (e) => {
//   e.preventDefault();
//   setSubmitting(true);

//   try {
//     const formDataToSend = new FormData();
//     formDataToSend.append("career", career.id); // <-- send career ID here
//     formDataToSend.append("name", formData.name);
//     formDataToSend.append("email", formData.email);
//     formDataToSend.append("mobile", formData.mobile);
//     formDataToSend.append("resume", formData.resume); // file upload

//     const res = await fetch(
//       "https://www.hypestrategies.net/api/api/applications/create/",
//       {
//         method: "POST",
//         body: formDataToSend,
//       }
//     );

//     if (res.ok) {
//       setSuccess(true);
//       setFormData({
//         career_role: career.role,
//         name: "",
//         email: "",
//         mobile: "",
//         resume: "",
//       });

//       setTimeout(() => {
//         setShowModal(false);
//         setSuccess(false);
//       }, 3000);
//     } else {
//       const err = await res.json();
//       console.error("Failed to submit form:", err);
//     }
//   } catch (error) {
//     console.error("Error submitting form:", error);
//   } finally {
//     setSubmitting(false);
//   }
// };



//   // Close modal
//   const closeModal = () => {
//     setShowModal(false);
//     setSuccess(false);
//     setFormData({
//       career_role: career?.role || "",
//       name: "",
//       email: "",
//       mobile: "",
//       resume: "",
//     });
//   };

//   if (loading) return <p className="text-center py-20">Loading...</p>;
//   if (!career) return <p className="text-center py-20">Job not found.</p>;

//   return (
//     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         {/* Back button */}
//         <Link 
//           href="/careers"
//           className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 transition-colors duration-200 font-medium"
//         >
//           <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
//           </svg>
//           Back to Careers
//         </Link>

//         {/* Job Details Card */}
//         <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
//           <div className="p-8">
//             <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
//               <div className="flex-1">
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="w-3 h-8 bg-blue-600 rounded-full"></div>
//                   <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">{career.role}</h1>
//                 </div>
                
//                 <div className="flex flex-wrap gap-4 mb-6">
//                   <div className="flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full">
//                     <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                     </svg>
//                     <span className="text-blue-800 font-medium">Vacancy: {career.vacancy}</span>
//                   </div>
//                 </div>

//                 <div className="prose prose-lg max-w-none text-gray-700">
//                   <div
//                     dangerouslySetInnerHTML={{ __html: career.job_description }}
//                     className="leading-relaxed"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Apply Button */}
//             <div className="mt-8 pt-8 border-t border-gray-200">
//               <button
//                 onClick={() => setShowModal(true)}
//                 className="w-full lg:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-8 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-lg"
//               >
//                 Apply for this Position
//                 <svg className="w-5 h-5 ml-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                 </svg>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Application Modal */}
//       {showModal && (
//         <div className="fixed inset-0 z-50 overflow-y-auto  bg-transparent">
//           <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
//             {/* Background overlay */}
//             <div 
//               className="fixed inset-0  bg-transparent bg-opacity-50 transition-opacity"
//               onClick={closeModal}
//             ></div>

//             {/* Modal panel */}
//             <div className="relative inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
//               {/* Header */}
//               <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-xl font-bold text-white">
//                     Apply for {career.role}
//                   </h3>
//                   <button
//                     onClick={closeModal}
//                     className="text-white hover:text-blue-200 transition-colors duration-200"
//                   >
//                     <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                     </svg>
//                   </button>
//                 </div>
//               </div>

//               {/* Form */}
//               <div className="bg-white px-6 py-6">
//                 {success ? (
//                   <div className="text-center py-8">
//                     <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//                       <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//                       </svg>
//                     </div>
//                     <h4 className="text-xl font-bold text-gray-900 mb-2">Application Submitted!</h4>
//                     <p className="text-gray-600">Thank you for applying. We'll get back to you soon.</p>
//                   </div>
//                 ) : (
//                   <form onSubmit={handleSubmit} className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">
//                         Full Name *
//                       </label>
//                       <input
//                         type="text"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
//                         placeholder="Enter your full name"
//                       />
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">
//                         Email Address *
//                       </label>
//                       <input
//                         type="email"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
//                         placeholder="Enter your email"
//                       />
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-2">
//                         Mobile Number *
//                       </label>
//                       <input
//                         type="tel"
//                         name="mobile"
//                         value={formData.mobile}
//                         onChange={handleChange}
//                         required
//                         className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
//                         placeholder="Enter your mobile number"
//                       />
//                     </div>

//                  <input
//   type="file"
//   name="resume"
//   accept=".pdf,.doc,.docx"
//   onChange={(e) => setFormData({ ...formData, resume: e.target.files[0] })}
//   required
//   className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
// />


//                     <div className="flex gap-3 pt-4">
//                       <button
//                         type="button"
//                         onClick={closeModal}
//                         className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors duration-200"
//                       >
//                         Cancel
//                       </button>
//                       <button
//                         type="submit"
//                         disabled={submitting}
//                         className="flex-1 px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
//                       >
//                         {submitting ? (
//                           <span className="flex items-center justify-center">
//                             <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
//                               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                             </svg>
//                             Submitting...
//                           </span>
//                         ) : (
//                           "Submit Application"
//                         )}
//                       </button>
//                     </div>
//                   </form>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CareerDetailPage;

"use client";
import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

interface Career {
  id: number;
  role: string;
  vacancy: number;
  job_description: string;
}

const CareerDetailPage: React.FC = () => {
  const params = useParams();
  const id = params?.id as string; // ✅ type-safe way
  const [career, setCareer] = useState<Career | null>(null);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    career_role: "",
    name: "",
    email: "",
    mobile: "",
    resume: null as File | null, // ✅ use File type
  });
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // ✅ Fetch career details
  useEffect(() => {
    const fetchCareer = async () => {
      try {
        const res = await fetch(
          `https://www.hypestrategies.net/api/api/careers/${id}/`
        );
        const data: Career = await res.json();
        setCareer(data);
        setFormData((prev) => ({ ...prev, career_role: data.role }));
      } catch (error) {
        console.error("Error fetching career:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchCareer();
  }, [id]);

  // ✅ Handle input changes
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle file upload
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, resume: file }));
  };

  // ✅ Handle form submit
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!career) return;

    setSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("career", String(career.id)); // API expects ID
      formDataToSend.append("name", formData.name);
      formDataToSend.append("email", formData.email);
      formDataToSend.append("mobile", formData.mobile);
      if (formData.resume) {
        formDataToSend.append("resume", formData.resume);
      }

      const res = await fetch(
        "https://www.hypestrategies.net/api/api/applications/create/",
        {
          method: "POST",
          body: formDataToSend,
        }
      );

      if (res.ok) {
        setSuccess(true);
        setFormData({
          career_role: career.role,
          name: "",
          email: "",
          mobile: "",
          resume: null,
        });

        setTimeout(() => {
          setShowModal(false);
          setSuccess(false);
        }, 3000);
      } else {
        const err = await res.json();
        console.error("Failed to submit form:", err);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSuccess(false);
  };

  if (loading) return <p className="text-center py-20">Loading...</p>;
  if (!career) return <p className="text-center py-20">Job not found.</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      {/* Back */}
      <div className="max-w-4xl mx-auto">
        <Link
          href="/careers"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 font-medium transition"
        >
          ← Back to Careers
        </Link>

        {/* Job Details */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {career.role}
          </h1>
          <p className="text-gray-700 mb-2 font-medium">
            Vacancy: {career.vacancy}
          </p>
          <div
            dangerouslySetInnerHTML={{ __html: career.job_description }}
            className="text-gray-600"
          />
          <button
            onClick={() => setShowModal(true)}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-xl font-semibold transition"
          >
            Apply Now
          </button>
        </div>
      </div>

      {/* Application Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-xl font-semibold text-gray-800">
                Apply for {career.role}
              </h3>
              <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                ✕
              </button>
            </div>

            {success ? (
              <div className="text-center py-10">
                <p className="text-green-600 font-semibold">
                  ✅ Application Submitted Successfully!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                  placeholder="Mobile Number"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="file"
                  name="resume"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  required
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 px-6 py-3 border rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerDetailPage;
