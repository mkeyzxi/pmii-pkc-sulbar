
import { motion, type Variants } from 'framer-motion';
import { Heart, Shield, Users, BookOpen, Sparkles, Handshake, Quote } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Shield,
      title: 'Pendampingan Hukum & Psikologis',
      description: 'Kami bekerja sama dengan Lembaga Bantuan Hukum (LBH), Unit PPA, serta berbagai pihak terkait dalam memberikan pendampingan hukum, perlindungan, dan pemulihan bagi korban secara aman, rahasia, dan berkeadilan.'
    },
    {
      icon: Heart,
      title: 'Ruang Aman Bercerita',
      description: 'Menyediakan lingkungan yang suportif dan terpercaya untuk berbagi pengalaman tanpa takut dihakimi.'
    },
    {
      icon: Handshake,
      title: 'Koneksi Lembaga Layanan',
      description: 'Terhubung dengan jaringan luas lembaga resmi untuk memastikan akses ke berbagai bentuk layanan krusial.'
    },
    {
      icon: BookOpen,
      title: 'Edukasi & Advokasi',
      description: 'Mendorong sosialisasi berkelanjutan tentang hak-hak dasar dan sistem perlindungan perempuan di masyarakat.'
    },
    {
      icon: Users,
      title: 'Solidaritas Perempuan',
      description: 'Membangun komunitas kader yang tangguh dan saling mendukung dalam setiap langkah perjuangan bersama.'
    },
    {
      icon: Sparkles,
      title: 'Pemulihan Holistik',
      description: 'Menerapkan pendekatan menyeluruh yang mencakup kesehatan fisik, mental, hingga reintegrasi sosial.'
    }
  ];

  const containerVariants: Variants = {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="about" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Dekorasi Latar Belakang Halus */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[100px]"></div>
        <div className="absolute bottom-[10%] -right-[5%] w-[30%] h-[30%] rounded-full bg-yellow-400/5 blur-[80px]"></div>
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
          <p className="text-[10px] sm:text-xs font-bold text-yellow-500 tracking-[0.2em] uppercase mb-3">
            Tentang Kami
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-5 tracking-tight">
            SIAPA KAMI?
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            KOPRI PKC PMII Sulawesi Barat merupakan ruang perjuangan kader perempuan yang berkomitmen menghadirkan keberanian, kepedulian, dan perlindungan bagi perempuan serta anak. Berlandaskan nilai keadilan, kesetaraan, dan kemanusiaan, kami hadir untuk mendampingi, menguatkan, dan memastikan setiap korban mendapatkan haknya secara layak dan bermartabat.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group bg-white border border-gray-100 p-8 rounded-[2rem] hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Efek glow saat hover di pojok kartu */}
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-yellow-400 group-hover:to-yellow-500 transition-colors duration-300 shadow-sm">
                  <Icon className="text-primary group-hover:text-white transition-colors duration-300" size={26} strokeWidth={2} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 tracking-tight group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Visi Statement Banner */}
        <motion.div
          className="mt-20 relative bg-primary rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Overlay Pattern/Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 pointer-events-none"></div>

          {/* Aksen Blur di dalam banner */}
          <div className="absolute -left-20 -top-20 w-64 h-64 bg-yellow-400/20 rounded-full blur-[80px] pointer-events-none"></div>

          <div className="relative z-10 px-8 py-14 md:px-16 md:py-20 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">

            {/* Icon Visi */}
            <div className="flex-shrink-0 w-20 h-20 bg-white/10 backdrop-blur-md rounded-[1.5rem] flex items-center justify-center border border-white/10 shadow-inner">
              <Quote className="text-yellow-400" size={36} />
            </div>

            {/* Konten Visi */}
            <div className="text-center md:text-left flex-1">
              <h3 className="text-xl sm:text-2xl font-bold text-yellow-400 mb-4 tracking-wide uppercase text-sm">
                Visi Pergerakan
              </h3>
              <p className="text-xl md:text-2xl lg:text-3xl font-medium text-white leading-relaxed md:leading-snug">
                "Menjadi gerakan sosial yang mengubah narasi perempuan dari korban menjadi <span className="text-yellow-400 font-bold">agen perubahan</span>. Kami percaya bahwa setiap perempuan berhak atas keamanan, keadilan, dan kesempatan penuh dalam masyarakat."
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}