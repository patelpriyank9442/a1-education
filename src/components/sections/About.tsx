"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Holistic educational approach",
    "Expert & experienced faculty",
    "Focus on character and personality",
    "Modern teaching methodologies"
  ];

  return (
    <section id="about" className="py-24 bg-gray-50/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border-2 border-navy/10 relative shadow-lg">
               <img src="/assets/groupImage.png" alt="A1 Education Group" className="w-full h-full object-cover" />
            </div>
            {/* Decorative block */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-gold rounded-full mix-blend-multiply opacity-20 blur-3xl"></div>
            
            <div className="absolute top-10 -left-10 bg-white p-6 rounded-2xl shadow-xl flex flex-col gap-2 max-w-[200px] border border-gray-100">
                <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-gold font-bold text-xl mb-2">A1</div>
                <div className="h-2 w-full bg-gray-100 rounded-full"></div>
                <div className="h-2 w-3/4 bg-gray-100 rounded-full"></div>
                <div className="h-2 w-1/2 bg-gray-100 rounded-full"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm bg-gold/10 inline-block px-4 py-1.5 rounded-full">About A1 Education</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-navy mb-8 leading-tight">
              Igniting Minds, <br />Shaping Characters.
            </h3>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed font-medium">
              A1 Education stands as a premier educational institution in Surat, dedicated to nurturing brilliant minds from their foundational years to successful careers. We provide meticulously structured programs ranging from primary education to vigorous advanced coaching for highly competitive exams like JEE and NEET.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed font-medium">
              Our distinguished faculties are not just teachers, but mentors who employ engaging, technology-driven teaching methodologies. We focus on continuous monitoring, conceptual clarity, and holistic character development—ensuring every student truly realizes they are God's greatest creation.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {points.map((point, index) => (
                <div key={index} className="flex items-start gap-4 p-3 rounded-xl hover:bg-white hover:shadow-md transition-all">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-navy font-bold">{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
