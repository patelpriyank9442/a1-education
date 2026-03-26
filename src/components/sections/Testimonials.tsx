"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Parent of 10th Grade Student",
      text: "A1 Education completely transformed my child's approach to learning. The expert faculty and personal attention are simply unmatched in Surat.",
      rating: 5,
    },
    {
      name: "Priya Patel",
      role: "JEE Aspirant",
      text: "The AI-powered tools and rigorous testing methodology helped me identify my weak points. I couldn't have asked for a better coaching academy.",
      rating: 5,
    },
    {
      name: "Amit Desai",
      role: "Parent of 8th Grade Student",
      text: "The 'Anandam' and 'Aadharam' concepts are brilliant. My son genuinely looks forward to attending his classes every day.",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm bg-gold/10 inline-block px-4 py-1.5 rounded-full">Success Stories</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
            What Parents & Students Say
          </h3>
          <div className="mt-8 w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-[2rem] p-10 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col h-full hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                ))}
              </div>
              <p className="text-gray-600 italic leading-relaxed mb-10 flex-1 font-medium text-lg">
                "{test.text}"
              </p>
              <div className="flex items-center gap-4 mt-auto border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-navy rounded-full flex items-center justify-center text-gold font-black text-xl uppercase shadow-inner">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h5 className="font-extrabold text-navy truncate text-lg tracking-tight">{test.name}</h5>
                  <p className="text-sm font-bold tracking-wide uppercase text-gray-400 truncate mt-0.5">{test.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
