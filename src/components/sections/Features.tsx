"use client";

import { motion } from "framer-motion";
import { Brain, Users, FileText, Trophy } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "AI-Powered Learning",
      description: "Surat's first academy to use AI tools for personalized support, adaptive learning pathways, and real-time feedback.",
      icon: <Brain className="w-10 h-10 text-gold" />,
    },
    {
      title: "Expert Faculty",
      description: "Highly experienced and qualified faculty members create engaging learning experiences tailored to each student.",
      icon: <Users className="w-10 h-10 text-gold" />,
    },
    {
      title: "Comprehensive Curriculum",
      description: "From foundational concepts to advanced topics, our curriculum emphasizes critical thinking and practical application.",
      icon: <FileText className="w-10 h-10 text-gold" />,
    },
    {
      title: "Proven Success Stories",
      description: "Our track record speaks for itself, showcasing our commitment to fostering academic excellence.",
      icon: <Trophy className="w-10 h-10 text-gold" />,
    },
  ];

  return (
    <section className="py-24 bg-navy relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-navy font-bold tracking-widest uppercase mb-4 text-sm bg-gold inline-block px-4 py-1.5 rounded-full">What Sets Us Apart</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Why Choose A1 Education?
          </h3>
          <div className="mt-8 w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-md rounded-[2rem] p-8 lg:p-10 border border-white/10 hover:border-gold/50 transition-all duration-300 group flex flex-col sm:flex-row gap-6 items-start shadow-xl"
            >
              <div className="bg-white/10 rounded-2xl p-5 shrink-0 group-hover:scale-110 group-hover:bg-gold/20 transition-all duration-500 shadow-inner">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-2xl font-extrabold text-white mb-3 group-hover:text-gold transition-colors duration-300">
                  {feature.title}
                </h4>
                <p className="text-gray-300 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
