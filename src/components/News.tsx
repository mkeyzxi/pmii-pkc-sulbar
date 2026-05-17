
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { useState } from 'react';

export default function News() {
  // Sample news data
  const newsData = [
    // {
    //   id: 1,
    //   title: 'Kopri PMII Mamuju Kutuk Pelaku Pelecehan Anak',
    //   excerpt:
    //     'Kopri PMII Cabang Mamuju mengutuk kasus pelecehan seksual terhadap anak dan mendesak aparat penegak hukum memberikan hukuman berat kepada pelaku serta memastikan pendampingan korban berjalan maksimal.',
    //   image: '/image/berita-inews.png',
    //   date: '12 Desember 2024',
    //   category: 'Advokasi',
    //   link: 'https://mamuju.inews.id/read/531512/kopri-pmii-mamuju-kutuk-pelaku-pelecehan-anak-desak-dihukum-berat'
    // },
    {
      id: 2,
      title: 'Kasus Kekerasan Seksual Anak di Sulbar Meningkat',
      excerpt:
        'KOPRI PKC PMII Sulawesi Barat menyoroti meningkatnya kasus kekerasan seksual terhadap anak dan menilai lemahnya sistem perlindungan sosial menjadi penyebab kasus terus berulang.',
      image: '/image/berita-tribunsulbar.png',
      date: '24 April 2026',
      category: 'Isu Perempuan',
      link: 'https://sulbar.tribunnews.com/mamuju/77851/kasus-kekerasan-seksual-anak-di-sulbar-meningkat-kopri-pkc-pmii-soroti-lemahnya-sistem-perlindungan'
    },
    {
      id: 3,
      title: 'Kasus Kekerasan Seksual terhadap Anak di Sulawesi Barat Dinilai Mengkhawatirkan',
      excerpt:
        'Ketua KOPRI PKC PMII Sulawesi Barat, Nirmalasari, menilai maraknya kasus kekerasan seksual terhadap anak di Sulbar sudah berada pada tahap mengkhawatirkan dan membutuhkan perhatian serius dari semua pihak.',
      image: '/image/berita-nuasa.jpeg',
      date: '23 April 2026',
      category: 'Perlindungan Anak',
      link: 'https://nuasainfo.com'
    }
  ];
  
  const [visibleNews, setVisibleNews] = useState(3);

  // const containerVariants = {
  //   hidden: { opacity: 0 },
  //   visible: {
  //     opacity: 1,
  //     transition: {
  //       staggerChildren: 0.15,
  //       delayChildren: 0.2,
  //     },
  //   },
  // };

  // const itemVariants = {
  //   hidden: { opacity: 0, y: 30 },
  //   visible: {
  //     opacity: 1,
  //     y: 0,
  //     transition: { duration: 0.5, ease: "easeOut" },
  //   },
  // };

  // Definisikan tipe Variants di sini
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

  // Definisikan tipe Variants di sini
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Dekorasi Background Halus */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[10%] right-[5%] w-[30%] h-[30%] rounded-full bg-yellow-400/5 blur-[100px]"></div>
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
            Kabar Terkini
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-5 tracking-tight">
            BERITA & KEGIATAN
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            Ikuti perkembangan terbaru, program advokasi, serta kegiatan aksi nyata yang dilakukan oleh KOPRI PKC PMII Sulawesi Barat.
          </p>
        </motion.div>

        {/* News Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {newsData.slice(0, visibleNews).map((item) => (
            <motion.a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              key={item.id}
              variants={itemVariants}
              className="group bg-white rounded-[2rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
            >
              {/* Image Container with Zoom & Overlay Effect */}
              <div className="relative h-56 bg-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient Shadow di bagian bawah gambar agar kontras dengan teks */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating Category Badge */}
                <div className="absolute top-5 left-5">
                  <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary px-4 py-1.5 rounded-full text-xs font-extrabold shadow-lg shadow-yellow-400/20 tracking-wide">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content Area */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Date with Icon */}
                <div className="flex items-center text-gray-400 text-xs font-medium mb-4">
                  <CalendarDays size={14} className="mr-1.5 text-yellow-500" />
                  {item.date}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-primary transition-colors tracking-tight">
                  {item.title}
                </h3>
                
                <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                  {item.excerpt}
                </p>

                {/* Read More Link (Interactive) */}
                <div className="flex items-center text-primary font-extrabold text-sm mt-auto group-hover:text-yellow-500 transition-colors">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Load More Button Modernized */}
        {visibleNews < newsData.length && (
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, margin: "-50px" }}
          >
            <button
              onClick={() => setVisibleNews(newsData.length)}
              className="px-8 py-3.5 rounded-full font-bold text-sm transition-all shadow-lg bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary hover:shadow-yellow-500/40 hover:scale-105 active:scale-95"
            >
              Tampilkan Lebih Banyak
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}