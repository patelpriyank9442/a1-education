import Hero from "@/components/sections/Hero";
import Achievements from "@/components/sections/Achievements";
import About from "@/components/sections/About";
import Courses from "@/components/sections/Courses";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Achievements />
      <About />
      <Courses />
      <Features />
      <Gallery />
      <Testimonials />
      <Contact />
    </div>
  );
}
