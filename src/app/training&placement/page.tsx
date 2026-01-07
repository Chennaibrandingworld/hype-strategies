// import Link from "next/link";
// import {
//   CheckCircle,
//   Users,
//   Briefcase,
//   Clock,
//   BookOpen,
//   Award,
// } from "lucide-react";

// export default function TrainingPlacement() {
//   const courses = [
//     {
//       id: 1,
//       title: "Data Science (AI/ML using Python)",
//       fee: "₹55,000",
//       duration: "4 Months",
//       description:
//         "Learn end-to-end Data Science with Python, covering data handling, exploratory analysis, machine learning models, and real-time applications.",
//       technologies: [
//         "Python",
//         "ML",
//         "AI models",
//         "Data Wrangling",
//         "Visualization",
//         "Projects",
//       ],
//     },
//     {
//       id: 2,
//       title: "Full Stack Web Development",
//       fee: "₹65,000",
//       duration: "5 Months",
//       description:
//         "Master complete web application development using modern front-end and back-end technologies.",
//       technologies: [
//         "React",
//         "Angular",
//         "NodeJS",
//         "Database",
//         "Deployment",
//         "Live project",
//       ],
//     },
//     {
//       id: 3,
//       title: "Cloud Computing (AWS / Azure)",
//       fee: "₹40,000",
//       duration: "2 Months",
//       description:
//         "Become cloud-ready by learning compute, storage, networking, serverless, and DevOps services.",
//       technologies: ["EC2", "S3", "IAM", "VPC", "Azure Basics", "Deployment"],
//     },
//     {
//       id: 4,
//       title: "Cybersecurity",
//       fee: "₹55,000",
//       duration: "3 Months",
//       description:
//         "Gain practical knowledge of security fundamentals, network protection, and ethical hacking basics.",
//       technologies: [
//         "Ethical hacking",
//         "Network security",
//         "Tools",
//         "SOC essentials",
//       ],
//     },
//     {
//       id: 5,
//       title: "Generative AI",
//       fee: "₹60,000",
//       duration: "2 Months",
//       description:
//         "Explore advanced Generative AI technologies including LLMs, prompt engineering, and multimodal models.",
//       technologies: [
//         "LLMs",
//         "Fine-tuning",
//         "Prompt engineering",
//         "Automation workflows",
//       ],
//     },
//     {
//       id: 6,
//       title: "DevOps",
//       fee: "₹55,000",
//       duration: "3 Months",
//       description:
//         "Train in modern DevOps practices including CI/CD pipelines, Docker, Kubernetes, and Terraform.",
//       technologies: [
//         "Git",
//         "Docker",
//         "Jenkins",
//         "Kubernetes",
//         "CI/CD pipelines",
//       ],
//     },
//   ];

//   const features = [
//     {
//       icon: <BookOpen className="w-8 h-8" />,
//       title: "Expert-Led Training",
//       description: "Learn from industry experts with real-world experience",
//     },
//     {
//       icon: <Briefcase className="w-8 h-8" />,
//       title: "Real-Time Projects",
//       description: "Hands-on experience with industry-relevant projects",
//     },
//     {
//       icon: <Users className="w-8 h-8" />,
//       title: "Placement Support",
//       description: "Dedicated placement assistance till you get hired",
//     },
//     {
//       icon: <Award className="w-8 h-8" />,
//       title: "Certification",
//       description: "Industry-recognized certification upon completion",
//     },
//     {
//       icon: <Clock className="w-8 h-8" />,
//       title: "Flexible Scheduling",
//       description: "Batch scheduling with progress tracking",
//     },
//     {
//       icon: <CheckCircle className="w-8 h-8" />,
//       title: "100% Practical",
//       description: "Skill-based training with practical exposure",
//     },
//   ];

//   const placementServices = [
//     "Resume Building & Portfolio Preparation",
//     "Mock Interviews (HR + Technical)",
//     "Internship Guidance & Job Referrals",
//     "Soft Skills & Communication Training",
//     "Dedicated Placement Cell Support",
//     "Support Until You Get Placed",
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white py-20">
//         <div className="container mx-auto px-4 text-center">
//           <h1 className="text-5xl font-bold mb-6">
//             Welcome to Your Future of Learning & Career Growth
//           </h1>
//           <p className="text-xl mb-8 max-w-3xl mx-auto">
//             Your trusted Training & Placement Academy delivering industry-level
//             skills, real-time project exposure, and dedicated placement support.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link
//               href="#courses"
//               className="bg-white text-[#8e2de2] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
//             >
//               Explore Courses
//             </Link>
//             <Link
//               href="#contact"
//               className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#8e2de2] transition duration-300"
//             >
//               Contact Us
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-gray-800 mb-4">
//               Our Promise
//             </h2>
//             <p className="text-xl text-gray-600 max-w-2xl mx-auto">
//               We help students transform into job-ready professionals through
//               expert-led, practical training.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {features.map((feature, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-[#8e2de2] to-[#4a00e0] text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
//               >
//                 <div className="flex items-center mb-4">
//                   <div className="mr-4">{feature.icon}</div>
//                   <h3 className="text-xl font-semibold">{feature.title}</h3>
//                 </div>
//                 <p className="text-gray-100">{feature.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Courses Section */}
//       <section id="courses" className="py-16 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-gray-800 mb-4">
//               Our Courses
//             </h2>
//             <p className="text-xl text-gray-600">
//               Comprehensive training programs designed for career success
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {courses.map((course) => (
//               <div
//                 key={course.id}
//                 className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200"
//               >
//                 <div className="p-6">
//                   <div className="flex justify-between items-start mb-4">
//                     <h3 className="text-xl font-bold text-gray-800">
//                       {course.title}
//                     </h3>
//                     <span className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white px-3 py-1 rounded-full text-sm font-semibold">
//                       {course.fee}
//                     </span>
//                   </div>

//                   <p className="text-gray-600 mb-4">{course.description}</p>

//                   <div className="flex items-center justify-between mb-4">
//                     <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">
//                       Duration: {course.duration}
//                     </span>
//                   </div>

//                   <div className="mb-4">
//                     <h4 className="font-semibold text-gray-700 mb-2">
//                       Covers:
//                     </h4>
//                     <div className="flex flex-wrap gap-2">
//                       {course.technologies.map((tech, index) => (
//                         <span
//                           key={index}
//                           className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm"
//                         >
//                           {tech}
//                         </span>
//                       ))}
//                     </div>
//                   </div>

//                   <button className="w-full bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition duration-300">
//                     Enroll Now
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Additional Courses Notice */}
//           <div className="text-center mt-12">
//             <p className="text-gray-600 mb-4">
//               And many more courses including Automation Testing, Data
//               Analytics, Data Engineering, Digital Marketing, Networking, and
//               Mobile App Development
//             </p>
//             <Link
//               href="#contact"
//               className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition duration-300"
//             >
//               View All Courses
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Placement Support Section */}
//   <section className="py-16 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white">
//     <div className="container mx-auto px-4">
//       <div className="text-center mb-12">
//         <h2 className="text-4xl font-bold mb-4">Placement Support</h2>
//         <p className="text-xl max-w-2xl mx-auto">
//           Our Placement Cell ensures every student becomes industry-ready
//           with comprehensive career support.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
//         {placementServices.map((service, index) => (
//           <div
//             key={index}
//             className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20"
//           >
//             <div className="flex items-center">
//               <CheckCircle className="w-6 h-6 mr-3 text-green-400" />
//               <span className="font-semibold text-black">{service}</span>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="text-center mt-12">
//         <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8 max-w-4xl mx-auto">
//           <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-transparent bg-clip-text">
//             Why Choose Us?
//           </h3>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
//             <div className="flex items-center">
//               <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//               <span className="text-black">
//                 Trainer-led classes with real projects
//               </span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//               <span className="text-black">
//                 Modern lab setup & updated curriculums
//               </span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//               <span className="text-black">Easy EMI options available</span>
//             </div>
//             <div className="flex items-center">
//               <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//               <span className="text-black">
//                 Recordings + study materials provided
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-16 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-4xl font-bold text-gray-800 mb-4">
//               Contact Us
//             </h2>
//             <p className="text-xl text-gray-600">
//               Get in touch to start your career transformation
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
//             {/* Contact Info */}
//             <div className="bg-gradient-to-br from-[#8e2de2] to-[#4a00e0] text-white p-8 rounded-xl">
//               <h3 className="text-2xl font-bold mb-6">Get Started Today</h3>

//               <div className="space-y-4">
//                 <div>
//                   <h4 className="font-semibold mb-2">Phone</h4>
//                   <p className="text-lg">+91 6382 899 837</p>
//                 </div>

//                 <div>
//                   <h4 className="font-semibold mb-2">Address</h4>
//                   <p className="text-lg">
//                     2nd floor, Hayath Plaza,
//                     <br />
//                     3, Nambi St, near Bus Stand,
//                     <br />
//                     Sannadhi Street,
//                     <br />
//                     Poonamallee, Chennai, Tamil Nadu 600056
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-8">
//                 <h4 className="font-semibold mb-4">Training Features</h4>
//                 <ul className="space-y-2">
//                   <li className="flex items-center">
//                     <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//                     Classroom & Hands-On Training
//                   </li>
//                   <li className="flex items-center">
//                     <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//                     Course Materials, PPTs & Projects
//                   </li>
//                   <li className="flex items-center">
//                     <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//                     Assignment & Capstone Guidance
//                   </li>
//                   <li className="flex items-center">
//                     <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
//                     Placement Readiness Support
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* Contact Form */}
//             <div className="bg-gray-50 p-8 rounded-xl">
//               <form className="space-y-6">
//                 <div>
//                   <label className="block text-gray-700 mb-2" htmlFor="name">
//                     Full Name
//                   </label>
//                   <input
//                     type="text"
//                     id="name"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8e2de2]"
//                     placeholder="Enter your full name"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 mb-2" htmlFor="email">
//                     Email Address
//                   </label>
//                   <input
//                     type="email"
//                     id="email"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8e2de2]"
//                     placeholder="Enter your email"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 mb-2" htmlFor="phone">
//                     Phone Number
//                   </label>
//                   <input
//                     type="tel"
//                     id="phone"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8e2de2]"
//                     placeholder="Enter your phone number"
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 mb-2" htmlFor="course">
//                     Interested Course
//                   </label>
//                   <select
//                     id="course"
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8e2de2]"
//                   >
//                     <option value="">Select a course</option>
//                     {courses.map((course) => (
//                       <option key={course.id} value={course.id}>
//                         {course.title}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className="block text-gray-700 mb-2" htmlFor="message">
//                     Message
//                   </label>
//                   <textarea
//                     id="message"
//                     rows={4}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8e2de2]"
//                     placeholder="Tell us about your requirements..."
//                   ></textarea>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white py-4 rounded-lg font-semibold hover:opacity-90 transition duration-300"
//                 >
//                   Send Message
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white py-8">
//         <div className="container mx-auto px-4 text-center">
//           <p>
//             &copy; 2024 Your Training & Placement Academy. All rights reserved.
//           </p>
//           <p className="mt-2 text-gray-400">
//             Transforming students into job-ready professionals through
//             expert-led, practical training.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import {
  CheckCircle,
  Users,
  Briefcase,
  Clock,
  BookOpen,
  Award,
} from "lucide-react";
import { useState } from "react";
import ContactForm from "../components/ContactForm";

export default function TrainingPlacement() {
  const [showAllCourses, setShowAllCourses] = useState(false);

  const initialCourses = [
    {
      id: 1,
      title: "Data Science (AI/ML using Python)",
      fee: "₹55,000",
      duration: "4 Months",
      description:
        "Learn end-to-end Data Science with Python, covering data handling, exploratory analysis, machine learning models, and real-time applications.",
      technologies: [
        "Python",
        "ML",
        "AI models",
        "Data Wrangling",
        "Visualization",
        "Projects",
      ],
    },
    {
      id: 2,
      title: "Full Stack Web Development",
      fee: "₹65,000",
      duration: "5 Months",
      description:
        "Master complete web application development using modern front-end and back-end technologies.",
      technologies: [
        "React",
        "Angular",
        "NodeJS",
        "Database",
        "Deployment",
        "Live project",
      ],
    },
    {
      id: 3,
      title: "Cloud Computing (AWS / Azure)",
      fee: "₹40,000",
      duration: "2 Months",
      description:
        "Become cloud-ready by learning compute, storage, networking, serverless, and DevOps services.",
      technologies: ["EC2", "S3", "IAM", "VPC", "Azure Basics", "Deployment"],
    },
    {
      id: 4,
      title: "Cybersecurity",
      fee: "₹55,000",
      duration: "3 Months",
      description:
        "Gain practical knowledge of security fundamentals, network protection, and ethical hacking basics.",
      technologies: [
        "Ethical hacking",
        "Network security",
        "Tools",
        "SOC essentials",
      ],
    },
    {
      id: 5,
      title: "Generative AI",
      fee: "₹60,000",
      duration: "2 Months",
      description:
        "Explore advanced Generative AI technologies including LLMs, prompt engineering, and multimodal models.",
      technologies: [
        "LLMs",
        "Fine-tuning",
        "Prompt engineering",
        "Automation workflows",
      ],
    },
    {
      id: 6,
      title: "DevOps",
      fee: "₹55,000",
      duration: "3 Months",
      description:
        "Train in modern DevOps practices including CI/CD pipelines, Docker, Kubernetes, and Terraform.",
      technologies: [
        "Git",
        "Docker",
        "Jenkins",
        "Kubernetes",
        "CI/CD pipelines",
      ],
    },
  ];

  const additionalCourses = [
    {
      id: 7,
      title: "Automation Testing (Selenium – Python/Java)",
      fee: "₹35,000",
      duration: "2 Months",
      description:
        "Learn automated testing using Selenium WebDriver with Python or Java. Covers test frameworks and automation strategies.",
      technologies: ["Manual", "Automation", "Test Frameworks"],
    },
    {
      id: 8,
      title: "Data Analytics (Power BI, Tableau, R, Statistics)",
      fee: "₹45,000",
      duration: "3 Months",
      description:
        "Develop strong analytical and visualization skills with tools like Power BI, Tableau, and Excel.",
      technologies: [
        "Dashboards",
        "Reporting",
        "Analytics",
        "Real-time datasets",
      ],
    },
    {
      id: 9,
      title: "Data Engineering (AWS Glue, PySpark, ETL)",
      fee: "₹65,000",
      duration: "4 Months",
      description:
        "Specialized training in building data pipelines, handling big data, and performing ETL operations.",
      technologies: ["Big Data workflows", "pipelines", "cloud-based ETL"],
    },
    {
      id: 10,
      title: "Digital Marketing",
      fee: "₹25,000",
      duration: "2 Months",
      description:
        "A complete digital marketing curriculum covering SEO, SEM, social media marketing, and analytics.",
      technologies: ["SEO", "Ads", "Social Media", "Performance Marketing"],
    },
    {
      id: 11,
      title: "Networking (CCNA-level)",
      fee: "₹30,000",
      duration: "2 Months",
      description:
        "Learn core networking principles including routing, switching, IP addressing, and troubleshooting.",
      technologies: ["Routers", "switches", "TCP/IP", "Network configuration"],
    },
    {
      id: 12,
      title: "Mobile App Development (Android / iOS / Flutter)",
      fee: "₹60,000",
      duration: "4 Months",
      description:
        "Train in building modern mobile apps using native Android, iOS, and cross-platform Flutter.",
      technologies: [
        "App development",
        "UI/UX",
        "APIs",
        "Play Store deployment",
      ],
    },
  ];

  const allCourses = [...initialCourses, ...additionalCourses];
  const displayedCourses = showAllCourses ? allCourses : initialCourses;

  const features = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Expert-Led Training",
      description: "Learn from industry experts with real-world experience",
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Real-Time Projects",
      description: "Hands-on experience with industry-relevant projects",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Placement Support",
      description: "Dedicated placement assistance till you get hired",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Certification",
      description: "Industry-recognized certification upon completion",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Flexible Scheduling",
      description: "Batch scheduling with progress tracking",
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "100% Practical",
      description: "Skill-based training with practical exposure",
    },
  ];

  const placementServices = [
    "Resume Building & Portfolio Preparation",
    "Mock Interviews (HR + Technical)",
    "Internship Guidance & Job Referrals",
    "Soft Skills & Communication Training",
    "Dedicated Placement Cell Support",
    "Support Until You Get Placed",
  ];

  const handleViewAllCourses = () => {
    setShowAllCourses(true);
    // Scroll to courses section
    document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToCourses = () => {
    const section = document.getElementById("courses");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const scrollTocontact = () => {
    const section = document.getElementById("contact");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to Your Future of Learning & Career Growth
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Your trusted Training & Placement Academy delivering industry-level
            skills, real-time project exposure, and dedicated placement support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={scrollToCourses}
              className="bg-white text-[#8e2de2] px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
            >
              Explore Courses
            </button>
            <button
              onClick={scrollTocontact}
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#8e2de2] transition duration-300"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Our Promise
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We help students transform into job-ready professionals through
              expert-led, practical training.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#8e2de2] to-[#4a00e0] text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition duration-300"
              >
                <div className="flex items-center mb-4">
                  <div className="mr-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                </div>
                <p className="text-gray-100">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Our Courses
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive training programs designed for career success
            </p>
            {!showAllCourses && (
              <p className="text-lg text-gray-500 mt-2">
                Showing {initialCourses.length} of {allCourses.length} courses
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedCourses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">
                      {course.title}
                    </h3>
                    <span className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {course.fee}
                    </span>
                  </div>

                  <p className="text-gray-600 mb-4">{course.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded">
                      Duration: {course.duration}
                    </span>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-700 mb-2">
                      Covers:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {course.technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition duration-300">
                    Enroll Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* View All Courses Button */}
          {!showAllCourses && (
            <div className="text-center mt-12">
              <p className="text-gray-600 mb-4">
                And many more courses including Automation Testing, Data
                Analytics, Data Engineering, Digital Marketing, Networking, and
                Mobile App Development
              </p>
              <button
                onClick={handleViewAllCourses}
                className="bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition duration-300"
              >
                View All {allCourses.length} Courses
              </button>
            </div>
          )}

          {/* Show Less Button when all courses are shown */}
          {showAllCourses && (
            <div className="text-center mt-12">
              <button
                onClick={() => setShowAllCourses(false)}
                className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition duration-300"
              >
                Show Less Courses
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Placement Support Section */}
      <section className="py-16 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Placement Support</h2>
            <p className="text-xl max-w-2xl mx-auto">
              Our Placement Cell ensures every student becomes industry-ready
              with comprehensive career support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {placementServices.map((service, index) => (
              <div
                key={index}
                className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 border border-white border-opacity-20"
              >
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 mr-3 text-green-400" />
                  <span className="font-semibold text-black">{service}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#8e2de2] to-[#4a00e0] text-transparent bg-clip-text">
                Why Choose Us?
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                  <span className="text-black">
                    Trainer-led classes with real projects
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                  <span className="text-black">
                    Modern lab setup & updated curriculums
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                  <span className="text-black">Easy EMI options available</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                  <span className="text-black">
                    Recordings + study materials provided
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Contact Us
            </h2>
            <p className="text-xl text-gray-600">
              Get in touch to start your career transformation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="bg-gradient-to-br from-[#8e2de2] to-[#4a00e0] text-white p-8 rounded-3xl">
              <h3 className="text-2xl font-bold mb-6">Get Started Today</h3>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Phone</h4>
                  <p className="text-lg">+91 6382 899 837</p>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Address</h4>
                  <p className="text-lg">
                    2nd floor, Hayath Plaza,
                    <br />
                    3, Nambi St, near Bus Stand,
                    <br />
                    Sannadhi Street,
                    <br />
                    Poonamallee, Chennai, Tamil Nadu 600056
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h4 className="font-semibold mb-4">Training Features</h4>
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                    Classroom & Hands-On Training
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                    Course Materials, PPTs & Projects
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                    Assignment & Capstone Guidance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3 text-green-400" />
                    Placement Readiness Support
                  </li>
                </ul>
              </div>

              {/* Additional Info */}
              <div className="mt-8 pt-6 border-t border-white/20">
                <h4 className="font-semibold mb-4">Why Choose Us?</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    100% Skill-Based Training
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    Real-Time Projects & Industry Exposure
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    Resume + Interview Training
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
                    Placement Assistance till You Get Hired
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            {/* <div className="bg-gray-50 p-8 rounded-xl"> */}
            <ContactForm
              onSuccess={() => {
                // Success callback - you can add any additional logic here
                console.log("Form submitted successfully!");
              }}
            />
            {/* </div> */}
          </div>
        </div>
      </section>
    </div>
  );
}
