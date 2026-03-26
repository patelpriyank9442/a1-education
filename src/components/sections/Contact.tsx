"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gold relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-5/12 bg-navy p-12 lg:p-16 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h3 className="text-4xl font-extrabold mb-6 leading-tight">Begin Your <br/>Success Story.</h3>
              <p className="text-gray-300 font-medium mb-8 leading-relaxed text-lg">Reach out to us today. Fill out the quick form below, and our academic counselors will get back to you within 24 hours to schedule a detailed consultation.</p>
            </div>
            <div className="relative z-10 bg-white/10 p-6 rounded-2xl backdrop-blur-sm border border-white/10">
               <div className="text-sm font-bold tracking-widest uppercase text-gold mb-2">Call Us Directly</div>
               <a href="tel:+917069218511" className="text-2xl lg:text-3xl font-black block hover:text-gold transition-colors">+91 70692 18511</a>
            </div>
          </div>
          
          <div className="md:w-7/12 p-12 lg:p-16 bg-gray-50">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
                <input type="text" className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all font-medium text-lg shadow-sm" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Phone Number</label>
                <input type="tel" className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all font-medium text-lg shadow-sm" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Interested Program</label>
                <select className="w-full px-5 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy/20 focus:border-navy transition-all font-medium text-gray-600 text-lg shadow-sm">
                  <option>Primary Program (Grade 1-8)</option>
                  <option>Secondary Program (Grade 9-10)</option>
                  <option>Higher Secondary (Grade 11-12)</option>
                  <option>JEE / NEET / GUJCET Preparation</option>
                </select>
              </div>
              <button type="submit" className="w-full bg-navy text-white font-extrabold tracking-wide text-xl py-5 rounded-xl hover:bg-navy/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 mt-4">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
