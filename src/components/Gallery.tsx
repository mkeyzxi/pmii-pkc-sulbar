// import { motion, type Variants } from 'framer-motion';
// import { Camera, Image as ImageIcon } from 'lucide-react';

// export default function Gallery() {
//   // Data dummy galeri - Tinggal ubah bagian 'src' dengan path foto kamu (misal: '/image/foto1.jpg')
//   const galleryData = [
//     {
//       id: 1,
//       title: 'Aksi Turun Jalan',
//       src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=800&fit=crop',
//       // Class ini membuat gambar pertama memakan 2 kolom dan 2 baris (Besar)
//       gridClass: 'md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[500px]',
//     },
//     {
//       id: 2,
//       title: 'Diskusi Publik',
//       src: 'https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=600&h=400&fit=crop',
//       gridClass: 'md:col-span-1 md:row-span-1 min-h-[250px]',
//     },
//     {
//       id: 3,
//       title: 'Pendampingan Korban',
//       src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&h=400&fit=crop',
//       gridClass: 'md:col-span-1 md:row-span-1 min-h-[250px]',
//     },
//     {
//       id: 4,
//       title: 'Pelatihan Kader',
//       src: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop',
//       gridClass: 'md:col-span-1 md:row-span-1 min-h-[250px]',
//     },
//     {
//       id: 5,
//       title: 'Konsolidasi Akbar',
//       src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&h=400&fit=crop',
//       // Class ini membuat gambar memakan 2 kolom (Lebar)
//       gridClass: 'md:col-span-2 md:row-span-1 min-h-[250px]',
//     },
//   ];

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.2,
//       },
//     },
//   };

//   const itemVariants: Variants = {
//     hidden: { opacity: 0, scale: 0.95, y: 20 },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       y: 0,
//       transition: { duration: 0.6, ease: "easeOut" },
//     },
//   };

//   return (
//     <section className="py-20 md:py-28 bg-white relative overflow-hidden">
//       {/* Dekorasi Background Halus */}
//       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-[30%] -left-[10%] w-[40%] h-[40%] rounded-full bg-yellow-400/5 blur-[120px]"></div>
//         <div className="absolute bottom-[10%] right-[5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px]"></div>
//       </div>

//       <div className="section-container relative z-10">
        
//         {/* Header Section */}
//         <motion.div
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: -20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true, margin: "-50px" }}
//         >
//           <div className="flex items-center justify-center gap-2 mb-3">
//             <Camera size={16} className="text-yellow-500" />
//             <p className="text-[10px] sm:text-xs font-bold text-yellow-500 tracking-[0.2em] uppercase">
//               Momen Pergerakan
//             </p>
//           </div>
//           <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-5 tracking-tight">
//             GALERI KEGIATAN
//           </h2>
//           <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
//             Dokumentasi visual dari berbagai aksi, program kerja, dan kebersamaan KOPRI PKC PMII Sulawesi Barat dalam memperjuangkan ruang aman.
//           </p>
//         </motion.div>

//         {/* Bento Grid Gallery */}
//         <motion.div
//           className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-50px" }}
//         >
//           {galleryData.map((item) => (
//             <motion.div
//               key={item.id}
//               variants={itemVariants}
//               className={`group relative rounded-[2rem] overflow-hidden bg-gray-100 cursor-pointer ${item.gridClass} shadow-sm hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500`}
//             >
//               {/* Gambar Utama */}
//               <img
//                 src={item.src}
//                 alt={item.title}
//                 loading="lazy"
//                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
//               />

//               {/* Gradient Overlay & Content saat Hover */}
//               <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
                
//                 {/* Ikon muncul di tengah saat hover */}
//                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-50 group-hover:scale-100 delay-100">
//                   <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white">
//                     <ImageIcon size={24} />
//                   </div>
//                 </div>

//                 {/* Judul Foto di bagian bawah */}
//                 <div className="relative z-10 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
//                   <p className="text-yellow-400 text-xs font-bold uppercase tracking-wider mb-1">
//                     Dokumentasi
//                   </p>
//                   <h3 className="text-white text-lg md:text-xl font-bold tracking-tight">
//                     {item.title}
//                   </h3>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </motion.div>

//         {/* Tombol Lihat Selengkapnya */}
//         <motion.div
//           className="text-center mt-16"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true, margin: "-50px" }}
//         >
//           <button className="px-8 py-3.5 rounded-full font-bold text-sm transition-all text-primary bg-white border-2 border-gray-100 hover:border-yellow-400 hover:bg-yellow-50 hover:text-yellow-600 hover:scale-105 active:scale-95 shadow-sm">
//             Lihat Semua Album
//           </button>
//         </motion.div>

//       </div>
//     </section>
//   );
// }

import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Camera, ZoomIn, X } from 'lucide-react';
import { useState } from 'react';

export default function Gallery() {
  // State untuk menyimpan gambar yang sedang diklik (layar besar)
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Data 4 Foto dengan path lokal kamu
  const galleryData = [
    {
      id: 1,
      src: '/image/dokumentasi-1.jpeg',
      // Foto pertama dibuat besar: memakan 2 kolom & 2 baris di layar desktop
      gridClass: 'md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[500px]',
    },
    {
      id: 2,
      src: '/image/dokumentasi-2.jpeg',
      // Foto kedua: normal di kanan atas
      gridClass: 'md:col-span-1 md:row-span-1 min-h-[200px] md:min-h-[240px]',
    },
    {
      id: 3,
      src: '/image/dokumentasi-3.jpeg',
      // Foto ketiga: normal di kanan bawah
      gridClass: 'md:col-span-1 md:row-span-1 min-h-[200px] md:min-h-[240px]',
    },
    {
      id: 4,
      src: '/image/dokumentasi-4.jpeg',
      // Foto keempat: lebar memakan 3 kolom di bagian bawah
      gridClass: 'md:col-span-3 md:row-span-1 min-h-[250px] md:min-h-[350px]',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Dekorasi Background Halus */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[30%] -left-[10%] w-[40%] h-[40%] rounded-full bg-yellow-400/5 blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px]"></div>
      </div>

      <div className="section-container relative z-10">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-50px' }}
        >
          <div className="flex items-center justify-center gap-2 mb-3">
            <Camera size={16} className="text-yellow-500" />
            <p className="text-[10px] sm:text-xs font-bold text-yellow-500 tracking-[0.2em] uppercase">
              Momen Pergerakan
            </p>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-5 tracking-tight">
            GALERI KEGIATAN
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            Dokumentasi visual dari berbagai aksi, program kerja, dan kebersamaan KOPRI PKC PMII Sulawesi Barat.
          </p>
        </motion.div>

        {/* Bento Grid Gallery (Hanya 4 Foto) */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {galleryData.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              onClick={() => setSelectedImage(item.src)}
              className={`group relative rounded-[2rem] overflow-hidden bg-gray-100 cursor-pointer ${item.gridClass} shadow-sm hover:shadow-2xl hover:shadow-primary/20 transition-all duration-500`}
            >
              {/* Gambar Utama */}
              <img
                src={item.src}
                alt="Dokumentasi KOPRI"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
              />

              {/* Gradient Overlay & Hover State */}
              <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center backdrop-blur-[2px]">
                {/* Ikon Zoom In */}
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 text-white transform scale-50 group-hover:scale-100 transition-transform duration-500 delay-75 shadow-lg">
                  <ZoomIn size={24} />
                </div>
                
                {/* Teks Tunggal: Dokumentasi */}
                <p className="mt-4 text-white font-bold tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 drop-shadow-md">
                  Dokumentasi
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 
        Lightbox Modal (Pop-up Layar Besar) 
        AnimatePresence memungkinkan modal memiliki animasi keluar (exit) yang halus
      */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-primary/90 backdrop-blur-lg"
            onClick={() => setSelectedImage(null)} // Tutup saat backdrop diklik
          >
            {/* Tombol Close (X) */}
            <motion.button
              className="absolute top-6 right-6 sm:top-10 sm:right-10 w-12 h-12 bg-white/10 hover:bg-white/20 hover:text-yellow-400 text-white rounded-full flex items-center justify-center transition-colors backdrop-blur-md border border-white/20 z-[110]"
              onClick={() => setSelectedImage(null)}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            >
              <X size={24} />
            </motion.button>

            {/* Gambar dalam mode Layar Besar */}
            <motion.img
              src={selectedImage}
              alt="Dokumentasi Fullscreen"
              className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl shadow-black/50 border border-white/10"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()} // Mencegah klik pada gambar menutup modal
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}