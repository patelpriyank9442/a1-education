"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Achievements() {
  const highlights = [
    // TOP ROW: 3 Vertical Result Posters (Cropping left/right black margins)
    { 
      aspect: "aspect-[4/5]", 
      span: "col-span-1 md:col-span-2",
      src: "https://instagram.famd5-1.fna.fbcdn.net/v/t51.82787-15/626053159_18344970628239420_8024058327902282246_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=109&ig_cache_key=MzExNTM3NjkxMjUyNzAxNzA0NA%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTc5OS5zZHIuQzMifQ%3D%3D&_nc_ohc=d8RwfmGpL6cQ7kNvwFd2lmJ&_nc_oc=AdroLdiHd7PlgFCcJAKr7otM2c1NCq8pMT7N-Mm7Y_yrT6X-5QdO08QgFrhWEHrk8PIiNqKhHyoomInucxft3Byp&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.famd5-1.fna&_nc_gid=AYvIZ1JgKuwWFjI_PX5hAg&_nc_ss=7a32e&oh=00_AfwWXerbLPkokdFNEhvM02JGPvpnqEwMPp62Qx_9fH0iiA&oe=69CAAE34"
    },
    { 
      aspect: "aspect-[4/5]", 
      span: "col-span-1 md:col-span-2",
      src: "https://instagram.famd5-3.fna.fbcdn.net/v/t51.82787-15/623090340_18065623832257494_6194088863776404481_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=103&ig_cache_key=MzExMTA0MzQ2MjE4MTUzMDQ2Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=amLt3kQ7CyoQ7kNvwFTCrBI&_nc_oc=Adp--uSYkzVXPiEbilidYXWz65F3g3MaR2gu5qONO1LfGzwJfnP4Z9wF_Y05dJLtlolhzJeYijTRAztRsbHQlB8Y&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.famd5-3.fna&_nc_gid=AYvIZ1JgKuwWFjI_PX5hAg&_nc_ss=7a32e&oh=00_AfyBY8EfbYGLei-IW67CHuzJSIBtGA_XTLVi2AmK5Bq4sw&oe=69CA8D48"
    },
    { 
      aspect: "aspect-[4/5]",
      span: "col-span-1 md:col-span-2", 
      src: "https://instagram.famd5-1.fna.fbcdn.net/v/t51.82787-15/623649618_18073152491529039_4542897523347561598_n.jpg?stp=dst-jpg_e35_p1080x1080_tt6&_nc_cat=108&ig_cache_key=MzExNTM3NzQ0MTg0ODI1Mzk1OQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTgwMC5zZHIuQzMifQ%3D%3D&_nc_ohc=Xsi1_y1hkC8Q7kNvwEjGFh7&_nc_oc=AdpBt7hQvipr1zHTAFY2SbSkyWrfn5tGwrvishV_gjlrPhdu69kE7Ar2NshoHh-TZp9ivImY9fuQItugaicugfJB&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.famd5-1.fna&_nc_gid=AYvIZ1JgKuwWFjI_PX5hAg&_nc_ss=7a32e&oh=00_AfxzPxI51aQXgaE3kyayC3X2_nIN4qiewASPbCAfra_ANQ&oe=69CA9FD1"
    },
    // BOTTOM ROW: 2 Horizontal Event Photos (Cropping top/bottom black margins)
    { 
      aspect: "aspect-[3/2]", 
      span: "col-span-1 md:col-span-3",
      src: "https://instagram.famd5-2.fna.fbcdn.net/v/t51.82787-15/623784495_18100618429853767_6579876947504795338_n.webp?_nc_cat=104&ig_cache_key=MzA3MjE5MjM5NDE1MjY0NzI2Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4OTYwLnNkci5DMyJ9&_nc_ohc=ryYfG4QBd0UQ7kNvwGTAxoj&_nc_oc=Adoqom_XEHRSMXLSLd-R9LA5l1gr9sfKykW1eiFLkPoEVlQ1tNsfZo4z_g8xGNEJhT4mlzY3HdPpm9mQuIv5bRv1&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.famd5-2.fna&_nc_gid=bF1-zFdOzXsLLZ4VltTfuA&_nc_ss=7a32e&oh=00_Afz-iAp1Knqtg4VTrBwZB4AKU_T7VKvvj1DE8i9GU7pjVg&oe=69CAA4D7"
    },
    { 
      aspect: "aspect-[3/2]", 
      span: "col-span-1 md:col-span-3",
      src: "https://instagram.famd5-4.fna.fbcdn.net/v/t51.82787-15/632260477_18386435602152222_2912982543185717023_n.webp?_nc_cat=110&ig_cache_key=MzA3MjE5ODMxOTMxMTg3ODA5Ng%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6InhwaWRzLjE0NDB4MTQ0MC5zZHIuQzMifQ%3D%3D&_nc_ohc=14Ih5iQjIKcQ7kNvwEpDPL7&_nc_oc=AdqkiTwANdZGciUY2DJEUuirZyFAQ1j0qyNUa4xNvFNClU1C6iKz3HwNcE1NYaJ-_8o02jWvrpqBhxCbkCJwGLAR&_nc_ad=z-m&_nc_cid=1174&_nc_zt=23&_nc_ht=instagram.famd5-4.fna&_nc_gid=YuLwDAmILLirTyzeKMLjuA&_nc_ss=7a32e&oh=00_Afzar4vxNBLZHOz11Ao__1JZ7p04XWYS79XpTJxSkvF1sQ&oe=69CA8F1B"
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background visual abstract */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-multiply"></div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold opacity-10 blur-[100px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-400 opacity-5 blur-[120px] rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-gold font-bold tracking-widest uppercase mb-4 text-sm bg-gold/10 inline-block px-4 py-1.5 rounded-full border border-gold/20 shadow-sm">Highlights & Achievements</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
            Our Proud Moments
          </h3>
          <div className="mt-8 w-24 h-1.5 bg-gold mx-auto rounded-full shadow-sm"></div>
        </div>

        {/* 6-Column Mosaic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${item.span} relative group rounded-[2.5rem] p-2 sm:p-3 bg-white border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:border-gold/30`}
            >
               <div className={`overflow-hidden rounded-[2rem] relative bg-gray-100 w-full ${item.aspect}`}>
                 <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none"></div>
                 <img 
                   src={item.src} 
                   alt={`A1 Education Highlight ${index + 1}`}
                   className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-[1s] group-hover:scale-105" 
                   loading="lazy"
                 />
                 
                 {/* Premium subtle inner flare line */}
                 <div className="absolute inset-0 rounded-[2rem] border border-white/40 pointer-events-none z-20"></div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
