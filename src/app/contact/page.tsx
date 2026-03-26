import ContactSection from "@/components/sections/Contact";

export default function ContactPage() {
  return (
    <div className="bg-navy flex flex-col">
      <div className="bg-navy py-16 lg:py-24 text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold opacity-10 blur-[80px] rounded-full mix-blend-screen"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">Contact <span className="text-gold">Us</span></h1>
          <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto font-medium">Ready to start your child's success journey? Reach out today.</p>
        </div>
      </div>
      {/* We utilize ContactSection natively, which has the gold bg */}
      <div className="flex-1">
        <ContactSection />
      </div>
    </div>
  );
}
