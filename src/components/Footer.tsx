import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1 flex flex-col">
            <Link href="/" className="inline-block mb-6 relative w-fit pb-1">
              <Image
                src="/assets/logo.jpeg"
                alt="A1 Education Logo"
                width={250}
                height={250}
                className="w-auto h-20 sm:h-24 object-contain mix-blend-screen grayscale invert brightness-200 contrast-200"
              />
            </Link>
            <p className="text-gray-300 text-lg leading-relaxed mb-6 font-medium italic">
              "તમે ઈશ્વરનું શ્રેષ્ઠ સર્જન છો..."
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/a1_education_/" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-gold hover:text-navy transition-all transform hover:-translate-y-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
              </a>
              <a href="https://www.youtube.com/@a1education-g1k" target="_blank" rel="noopener noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-gold hover:text-navy transition-all transform hover:-translate-y-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-gold uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-300 hover:text-gold transition-colors block font-medium">About Us</Link></li>
              <li><Link href="/courses" className="text-gray-300 hover:text-gold transition-colors block font-medium">Our Programs</Link></li>
              <li><Link href="/gallery" className="text-gray-300 hover:text-gold transition-colors block font-medium">Gallery & Events</Link></li>
              <li><Link href="/#testimonials" className="text-gray-300 hover:text-gold transition-colors block font-medium">Success Stories</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-gold uppercase tracking-wider">Our Setup</h3>
            <ul className="space-y-4">
              <li className="text-gray-300 font-medium flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold"></div>Primary Classes (1st to 8th)</li>
              <li className="text-gray-300 font-medium flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold"></div>Secondary (9th to 10th)</li>
              <li className="text-gray-300 font-medium flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold"></div>Higher Sec. (11th & 12th)</li>
              <li className="text-gray-300 font-medium flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gold"></div>JEE / NEET Prep</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-gold uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-5">
              <li className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                <a href="https://maps.google.com/?q=Bhaguraj+Nagar,+Simada+Naka,+Nana+Varachha,+Surat" target="_blank" rel="noopener noreferrer" className="text-gray-300 leading-relaxed hover:text-gold transition-colors block">
                  <span className="font-bold text-white block mb-1">શાખા:૧</span>
                  ૩૭,૩૮-પહેલો માળ, ભગુરાજ નગર, સીમાડા નાકા, નાના વરાછા, સુરત.
                </a>
              </li>
              <li className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                <a href="https://maps.google.com/?q=Krishna+Row-House,+Sarthana+Jakatnaka,+Surat" target="_blank" rel="noopener noreferrer" className="text-gray-300 leading-relaxed hover:text-gold transition-colors block">
                  <span className="font-bold text-white block mb-1">શાખા:૨</span>
                  ૧૪, ક્રિષ્ના રો-હાઉસ, શ્યામધામ મંદિરની પાછળનો રોડ, સરથાણા જકાતનાકા, સુરત.
                </a>
              </li>
              <li className="flex items-center space-x-4 pt-2">
                <Phone className="w-6 h-6 text-gold flex-shrink-0" />
                <a href="tel:+917069218511" className="text-gray-300 font-medium hover:text-gold transition-colors text-lg tracking-wide">+91 70692 18511</a>
              </li>
              <li className="flex items-center space-x-4">
                <Mail className="w-6 h-6 text-gold flex-shrink-0" />
                <a href="mailto:a1educationofficial.com" className="text-gray-300 font-medium hover:text-gold transition-colors">a1educationofficial@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 mt-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p className="font-medium">&copy; {new Date().getFullYear()} A1 Education. All rights reserved.</p>
          <p className="mt-4 md:mt-0 font-medium">Designed & Developed for A1 Education</p>
        </div>
      </div>
    </footer>
  );
}
