
import { motion, type Variants } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToNext = () => {
    const nextSection = document.getElementById('about');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants: Variants  = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.2,
        duration: 0.8,
        ease: 'easeOut',
        staggerChildren: 0.15,
      },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(29, 55, 106, 0.5), rgba(29, 55, 106, 0.5)), url('/image/hero.jpeg')`,
        }}
      ></div>

      {/* Base Overlay Gradasi Warna agar teks tetap terbaca */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/50 to-yellow-400/10 opacity-90"></div>

      {/* 
        EFEK BLUR DIUPDATE: Tinggi dikurangi menjadi h-[45%] 
        dan fade-in masknya digeser ke 60% agar blurnya mulai jauh lebih ke bawah.
      */}
      <div
        className="absolute inset-x-0 bottom-0 h-[45%] backdrop-blur-xl pointer-events-none"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 60%, black 100%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 60%, black 100%)'
        }}
      ></div>

      {/* Gradient warna di area paling bawah juga disesuaikan ukurannya (h-[40%]) */}
      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-b from-transparent via-primary/20 to-primary/95 pointer-events-none"></div>

      {/* Konten Utama */}
      <motion.div
        className="relative z-10 section-container text-center text-white px-4 py-12 md:py-16 mt-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={childVariants}
          className="text-[10px] sm:text-xs font-bold text-yellow-400 tracking-[0.2em] uppercase mb-4 drop-shadow"
        >
          KOPRI PKC PMII Sulawesi Barat
        </motion.p>

        <motion.h1
          variants={childVariants}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight tracking-tight drop-shadow-lg"
        >
          LAWAN
          <br />
          <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(250,204,21,0.4)]">
            SUARAKAN
          </span>
          <br />
          PULIHKAN
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-sm sm:text-base md:text-lg mb-8 max-w-xl mx-auto text-white/90 font-medium leading-relaxed drop-shadow-md"
        >
          Ruang Aman Untuk Perjuangan Perempuan Dan Anak
        </motion.p>

        <motion.button
          variants={childVariants}
          onClick={scrollToNext}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="px-6 py-2.5 sm:px-8 sm:py-3 rounded-full font-bold text-sm sm:text-base transition-all shadow-lg bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary hover:shadow-yellow-500/50 ring-2 ring-yellow-400/30"
        >
          Pelajari Lebih Lanjut
        </motion.button>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center group cursor-pointer text-white/60 hover:text-white transition-colors z-20"
        aria-label="Scroll to next section"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full border border-white/20 hover:border-white/50 transition-colors backdrop-blur-sm bg-white/5"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="sm:w-6 sm:h-6 drop-shadow-md" />
        </motion.div>
      </motion.button>
    </section>
  );
}