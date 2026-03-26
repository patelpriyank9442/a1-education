import CoursesSection from "@/components/sections/Courses";

export default function CoursesPage() {
  return (
    <div className="bg-gray-50 flex flex-col">
      <div className="bg-navy pt-20 pb-24 text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold opacity-10 blur-[80px] rounded-full mix-blend-screen"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">Our <span className="text-gold">Programs</span></h1>
          <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto font-medium">Comprehensive coaching from foundational years to competitive dominance.</p>
        </div>
      </div>
      <div className="relative z-20 bg-gray-50 flex-1">
         <CoursesSection />
      </div>
    </div>
  );
}
