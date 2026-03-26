"use client";

import { motion } from "framer-motion";

export default function Gallery() {
  const videos = [
    { id: "Y1FalYR4N78", title: "12th Standard Guidelines" },
    { id: "3sYgxRLF7A4", title: "Exam Preparation Tips" },
    { id: "8Vzf6gCGQcI", title: "Sports Day Celebration" },
    { id: "OMRUOlI6uTQ", title: "Navaratri Celebration" },
    { id: "M0ECUieqtVo", title: "Classroom Lecture" },
    { id: "37UOsnRHzI4", title: "Smart Student Monitoring" },
    { id: "5Mw50cln1X8", title: "Ganapati Mahotsav" },
    { id: "A5BMa-4dlkM", title: "Teachers Day Celebration" }
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm bg-gold/10 inline-block px-4 py-1.5 rounded-full">Campus Life</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
            Gallery & Events
          </h3>
          <div className="mt-8 w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
           {videos.map((video, index) => (
             <motion.div 
               key={index}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true, margin: "-50px" }}
               transition={{ duration: 0.5, delay: index * 0.1 }}
               className="aspect-[9/16] bg-navy/5 rounded-3xl border border-gray-200 shadow-xl overflow-hidden group relative"
             >
               <iframe 
                 src={`https://www.youtube.com/embed/${video.id}?rel=0`} 
                 title={video.title} 
                 className="w-full h-full object-cover rounded-3xl"
                 allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                 allowFullScreen
               ></iframe>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
