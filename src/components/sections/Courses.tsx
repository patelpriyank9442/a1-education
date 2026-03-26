"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, TrendingUp, Microscope } from "lucide-react";

export default function Courses() {
  const courses = [
    {
      title: "Primary Program",
      grades: "Grade 1 to 8",
      description: "Building strong academic and moral foundations through interactive, engaging classes and continuous personal attention.",
      icon: <BookOpen className="w-8 h-8 text-white" />,
      color: "bg-blue-600",
      shadow: "shadow-blue-200",
    },
    {
      title: "Secondary Program",
      grades: "Grade 9 to 10",
      description: "Mastering core subjects with deep conceptual clarity to ensure outstanding board exam performance and build true confidence.",
      icon: <GraduationCap className="w-8 h-8 text-white" />,
      color: "bg-purple-600",
      shadow: "shadow-purple-200",
    },
    {
      title: "Higher Secondary",
      grades: "Grade 11 & 12 (Sci/Com)",
      description: "Comprehensive coaching focused on board excellence alongside professional career preparation and holistic development.",
      icon: <TrendingUp className="w-8 h-8 text-white" />,
      color: "bg-emerald-600",
      shadow: "shadow-emerald-200",
    },
    {
      title: "Competitive Exams",
      grades: "JEE / NEET / GUJCET",
      description: "Accelerate your success journey with top-tier faculty, rigorous test series, and structured pathways for competitive dominance.",
      icon: <Microscope className="w-8 h-8 text-white" />,
      color: "bg-rose-600",
      shadow: "shadow-rose-200",
    },
  ];

  return (
    <section id="courses" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm bg-gold/10 inline-block px-4 py-1.5 rounded-full">Our Programs</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
            Comprehensive Learning Paths
          </h3>
          <div className="mt-8 w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl ${course.shadow} hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 relative overflow-hidden`}
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${course.color} opacity-5 rounded-bl-[100px] -z-0 transition-transform duration-500 group-hover:scale-125`}></div>
              
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-lg ${course.color} relative z-10 transform group-hover:-rotate-6 transition-transform duration-300`}>
                {course.icon}
              </div>
              
              <div className="relative z-10">
                <span className="inline-block py-1.5 px-4 rounded-full bg-gray-50 border border-gray-100 text-xs font-black tracking-wider uppercase text-gray-500 mb-6">
                  {course.grades}
                </span>
                <h4 className="text-2xl font-extrabold text-navy mb-4 group-hover:text-gold transition-colors duration-300">
                  {course.title}
                </h4>
                <p className="text-gray-600 leading-relaxed font-medium">
                  {course.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
