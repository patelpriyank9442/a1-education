import GallerySection from "@/components/sections/Gallery";

export default function GalleryPage() {
  return (
    <div className="bg-gray-50 flex flex-col">
      <div className="bg-navy pt-20 pb-24 text-center px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold opacity-10 blur-[80px] rounded-full mix-blend-screen"></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">Visual <span className="text-gold">Gallery</span></h1>
          <p className="text-gray-300 text-xl md:text-2xl max-w-3xl mx-auto font-medium">Experience the vibrant life, events, and learning environment at A1 Education.</p>
        </div>
      </div>
      <div className="relative z-20 bg-gray-50 flex-1">
         <GallerySection />
      </div>
    </div>
  );
}
