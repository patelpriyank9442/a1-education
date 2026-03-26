"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const videos = [
    "hXP_WXZEL6c", // Provided short
    "Y1FalYR4N78", // Guidelines
    "3sYgxRLF7A4", // Exam Prep
    "8Vzf6gCGQcI", // Sports
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % videos.length);
    }, 8000); // 8 seconds per video
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative bg-navy overflow-hidden min-h-[90vh] flex items-center pt-20">
      {/* Background Decorations */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 -left-40 w-96 h-96 bg-gold rounded-full mix-blend-multiply blur-3xl opacity-70"></div>
        <div className="absolute top-0 -right-40 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply blur-3xl opacity-70"></div>
        <div className="absolute -bottom-40 left-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply blur-3xl opacity-70"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8 mt-10 lg:mt-0">
              <Star className="w-5 h-5 text-gold fill-gold" />
              <span className="text-sm font-semibold tracking-wide uppercase">Surat's Premier Coaching Academy</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
              Shape Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-yellow-200">Future</span> With Us.
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 font-medium mb-10 italic leading-relaxed border-l-4 border-gold pl-6 ml-2 lg:ml-0 inline-block text-left">
              "તમે ઈશ્વરનું શ્રેષ્ઠ સર્જન છો..."
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <Link
                href="/courses"
                className="bg-gold text-navy px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2 group"
              >
                Explore Courses
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 text-white backdrop-blur-sm border-2 border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>

          {/* Hero Video Carousel */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-full aspect-[9/16] max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-gold/20 to-transparent rounded-[2rem] transform rotate-3 scale-105"></div>
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl border border-white/20 rounded-[2rem] transform -rotate-2 overflow-hidden shadow-2xl flex items-center justify-center translate-x-4">
                 <AnimatePresence mode="wait">
                   <motion.iframe 
                     key={currentVideo}
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     exit={{ opacity: 0 }}
                     transition={{ duration: 0.8 }}
                     src={`https://www.youtube.com/embed/${videos[currentVideo]}?autoplay=1&mute=1&loop=1&playlist=${videos[currentVideo]}&controls=0&rel=0`}
                     title="A1 Education Video" 
                     className="absolute w-full h-full object-cover rounded-[2rem]"
                     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                     allowFullScreen
                   />
                 </AnimatePresence>
              </div>
              
              {/* Floating badges */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="absolute -top-4 -right-10 z-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md border border-gray-100"
              >
                <div className="bg-green-100 p-2.5 rounded-full">
                  <Star className="w-6 h-6 text-green-600 fill-green-600" />
                </div>
                <div>
                  <div className="text-sm text-gray-500 font-medium tracking-wide">Top Rated</div>
                  <div className="text-navy font-bold text-lg leading-tight uppercase">Academy</div>
                </div>
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 -left-12 z-10 bg-white p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-gray-100"
              >
                <div className="text-5xl font-black text-navy">10<span className="text-gold">+</span></div>
                <div>
                  <div className="text-navy font-bold text-lg leading-tight uppercase tracking-wide">Years of</div>
                  <div className="text-gray-500 font-medium leading-tight">Excellence</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
