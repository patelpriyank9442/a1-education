import AboutSection from "@/components/sections/About";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-gray-50 flex flex-col">
      {/* Page Hero */}
      <div className="bg-navy py-20 text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold opacity-10 blur-[80px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 opacity-10 blur-[80px] rounded-full mix-blend-screen"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">About <span className="text-gold">A1 Education</span></h1>
          <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto italic border-l-4 border-gold pl-6 inline-block">"તમે ઈશ્વરનું શ્રેષ્ઠ સર્જન છો..."</p>
        </div>
      </div>
      
      <div className="bg-white">
        <AboutSection />
      </div>

      {/* Extended Guidelines Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm bg-gold/10 inline-block px-4 py-1.5 rounded-full">Our Core Values</h2>
             <h3 className="text-4xl font-extrabold text-navy">Educational Guidelines & Philosophy</h3>
             <div className="mt-8 w-24 h-1.5 bg-gold mx-auto rounded-full"></div>
           </div>
           
           <div className="space-y-8 text-gray-600 font-medium text-lg leading-relaxed bg-gray-50 p-10 md:p-16 rounded-[3rem] shadow-inner border border-gray-100">
             <div className="flex gap-5 items-start">
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mt-1">
                 <CheckCircle2 className="w-8 h-8 text-gold flex-shrink-0" />
               </div>
               <div>
                 <h4 className="text-2xl font-bold text-navy mb-2">Personalized Attention</h4>
                 <p>We absolutely believe every student learns differently. Our batch sizes are optimized and meticulously planned to ensure every child gets the personalized mentorship and academic support they truly deserve.</p>
               </div>
             </div>
             
             <div className="flex gap-5 items-start">
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mt-1">
                 <CheckCircle2 className="w-8 h-8 text-gold flex-shrink-0" />
               </div>
               <div>
                 <h4 className="text-2xl font-bold text-navy mb-2">Conceptual Mastery over Rote Learning</h4>
                 <p>We strongly discourage cramming. Our unique methodology focuses on deep conceptual clarity and practical understanding so students can tackle any complex, twisted problem confidently in exams like JEE and NEET.</p>
               </div>
             </div>

             <div className="flex gap-5 items-start">
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mt-1">
                 <CheckCircle2 className="w-8 h-8 text-gold flex-shrink-0" />
               </div>
               <div>
                 <h4 className="text-2xl font-bold text-navy mb-2">Advanced Monitoring System</h4>
                 <p>Utilizing state-of-the-art camera visuals and continuous assessment metrics, our teachers monitor the academic progress, discipline, and engagement of every student meticulously.</p>
               </div>
             </div>

             <div className="flex gap-5 items-start">
               <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mt-1">
                 <CheckCircle2 className="w-8 h-8 text-gold flex-shrink-0" />
               </div>
               <div>
                 <h4 className="text-2xl font-bold text-navy mb-2">Strong Moral Foundations</h4>
                 <p>Education spans far beyond textbooks. We actively incorporate cultural celebrations (Navaratri, Ganapati Mahotsav), Sports Days, and ethical teachings to shape exceptional, well-rounded human beings.</p>
               </div>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
}
