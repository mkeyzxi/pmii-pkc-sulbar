import { motion, type Variants } from 'framer-motion';
import { Award, Star } from 'lucide-react';

export default function Leadership() {
  // Data Pimpinan
  const leaders = [
    {
      id: 1,
      name: 'Asrul Alqausar A',
      position: 'Ketua PKC PMII',
      region: 'Sulawesi Barat',
      image: '/image/ketua-pmii.jpeg', // Ganti dengan nama file foto asli
      accent: 'from-blue-600 to-primary' // Warna aksen untuk PMII
    },
    {
      id: 2,
      name: 'Nirmalasari',
      position: 'Ketua KOPRI PKC PMII',
      region: 'Sulawesi Barat',
      image: '/image/ketua-kopri.jpeg', // Ganti dengan nama file foto asli
      accent: 'from-yellow-400 to-yellow-500' // Warna aksen untuk KOPRI
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Dekorasi Latar Belakang */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[100px]"></div>
        <div className="absolute bottom-[20%] right-[5%] w-[40%] h-[40%] rounded-full bg-yellow-400/10 blur-[120px]"></div>
      </div>

      <div className="section-container relative z-10">
        
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4 bg-yellow-50 border border-yellow-100 px-4 py-2 rounded-full">
            <Award size={16} className="text-yellow-600" />
            <p className="text-[10px] sm:text-xs font-bold text-yellow-600 tracking-[0.2em] uppercase">
              Struktur Kepemimpinan
            </p>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4 tracking-tight">
            PIMPINAN PKC PMII
          </h2>
          <p className="text-gray-500 text-lg md:text-xl font-medium tracking-wide uppercase">
            SULAWESI BARAT
          </p>
          <div className="mt-4 inline-block bg-primary text-white text-xs sm:text-sm font-bold px-6 py-1.5 rounded-full shadow-md">
            Periode 2025 - 2027
          </div>
        </motion.div>

        {/* Leadership Grid (Hanya 2 Kartu Besar) */}
        <motion.div
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {leaders.map((leader) => (
            <motion.div
              key={leader.id}
              variants={itemVariants}
              className="group relative bg-white rounded-[2.5rem] p-4 sm:p-5 border border-gray-100 shadow-lg hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 flex flex-col"
            >
              {/* Image Container */}
              <div className="relative w-full h-[350px] sm:h-[450px] rounded-[2rem] overflow-hidden bg-gray-100">
                <img
                  src={leader.image}
                  alt={leader.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient Shadow di dalam gambar agar terkesan premium */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>

                {/* Bintang Ornamen di Pojok Kanan Atas */}
                <div className="absolute top-5 right-5 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white">
                  <Star size={18} fill="currentColor" className="text-yellow-400" />
                </div>

                {/* Floating Info di atas Gambar */}
                <div className="absolute bottom-6 left-6 right-6">
                  {/* Badge Posisi */}
                  <span className={`inline-block bg-gradient-to-r ${leader.accent} text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg mb-3 tracking-wider`}>
                    {leader.position}
                  </span>
                  
                  {/* Nama Leader di dalam gambar (Khusus Mobile agar hemat tempat, tapi kita letakkan di bawah untuk Desktop) */}
                </div>
              </div>

              {/* Bottom Info Section */}
              <div className="pt-8 pb-6 px-4 text-center flex-grow flex flex-col justify-center relative">
                {/* Garis Aksen Halus */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gray-200 rounded-full mt-4"></div>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2 tracking-tight group-hover:text-primary transition-colors duration-300">
                  {leader.name}
                </h3>
                <p className="text-gray-500 text-sm font-semibold uppercase tracking-widest">
                  {leader.region}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}