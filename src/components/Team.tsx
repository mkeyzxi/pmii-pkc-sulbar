

import { motion, type Variants } from 'framer-motion';
import { Mail, Phone, Users } from 'lucide-react';

export default function Team() {
  // Sample team data - dapat diubah dengan data real
  const teamMembers = [
    {
      id: 1,
      name: 'Siti Nurhaliza',
      position: 'Ketua KOPRI',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      email: 'siti@kopri.com',
      phone: '+62-XXX-XXXX'
    },
    {
      id: 2,
      name: 'Dewi Lestari',
      position: 'Wakil Ketua',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      email: 'dewi@kopri.com',
      phone: '+62-XXX-XXXX'
    },
    {
      id: 3,
      name: 'Rina Wijaya',
      position: 'Bendahara',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      email: 'rina@kopri.com',
      phone: '+62-XXX-XXXX'
    },
    {
      id: 4,
      name: 'Putri Handayani',
      position: 'Sekretaris',
      image: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=400&h=400&fit=crop',
      email: 'putri@kopri.com',
      phone: '+62-XXX-XXXX'
    },
    {
      id: 5,
      name: 'Ayu Rachmawati',
      position: 'Koordinator Program',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      email: 'ayu@kopri.com',
      phone: '+62-XXX-XXXX'
    },
    {
      id: 6,
      name: 'Mira Susanti',
      position: 'Tim Legal',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
      email: 'mira@kopri.com',
      phone: '+62-XXX-XXXX'
    },
    {
      id: 7,
      name: 'Linda Kusuma',
      position: 'Tim Psikolog',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
      email: 'linda@kopri.com',
      phone: '+62-XXX-XXXX'
    },
    {
      id: 8,
      name: 'Maya Puspita',
      position: 'Anggota Aktif',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      email: 'maya@kopri.com',
      phone: '+62-XXX-XXXX'
    }
  ];

  // const containerVariants = {
  //   hidden: { opacity: 0 },
  //   visible: {
  //     opacity: 1,
  //     transition: { staggerChildren: 0.1, delayChildren: 0.2 },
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
    <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      {/* Dekorasi Background Tambahan */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] rounded-full bg-yellow-400/10 blur-[100px]"></div>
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
            Di Balik Pergerakan
          </p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4 tracking-tight">
            STRUKTUR ANGGOTA
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-2xl mx-auto font-medium leading-relaxed">
            Tim profesional yang berdedikasi penuh untuk melayani, mendampingi, dan melindungi hak-hak perempuan serta anak.
          </p>
        </motion.div>

        {/* Team Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {teamMembers.map((member) => (
            <motion.div
              key={member.id}
              variants={itemVariants}
              className="group relative bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 border border-gray-100/50"
            >
              {/* Image Container */}
              <div className="relative h-64 bg-gray-100 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out"
                />

                {/* Gradient Overlay for Text Visibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60"></div>

                {/* Hover Action Glassmorphism */}
                <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={`mailto:${member.email}`}
                    className="bg-white/20 hover:bg-yellow-400 text-white hover:text-primary p-3 rounded-full transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
                    aria-label="Send email"
                  >
                    <Mail size={20} />
                  </a>
                  <a
                    href={`tel:${member.phone}`}
                    className="bg-white/20 hover:bg-yellow-400 text-white hover:text-primary p-3 rounded-full transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 delay-75"
                    aria-label="Call"
                  >
                    <Phone size={20} />
                  </a>
                </div>
              </div>

              {/* Info Container */}
              <div className="relative pt-8 pb-6 px-4 text-center bg-white">
                {/* Floating Role Badge */}
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-max">
                  <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary px-5 py-1.5 rounded-full text-xs font-bold shadow-lg shadow-yellow-400/20">
                    {member.position}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-gray-900 mb-1 tracking-tight">
                  {member.name}
                </h3>
                <p className="text-gray-400 text-xs font-medium">
                  {member.email}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner Modern */}
        <motion.div
          className="mt-24 relative rounded-[2.5rem] overflow-hidden bg-primary px-6 py-12 md:py-16 text-center shadow-2xl shadow-primary/20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Background Pattern/Gradient di dalam CTA */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-yellow-400 mb-6 border border-white/10">
              <Users size={32} />
            </div>
            <h3 className="text-2xl md:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Mari Bergabung Bersama Kami
            </h3>
            <p className="text-white/80 text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Jadilah bagian dari gerakan nyata dalam menciptakan ruang aman dan memperjuangkan hak-hak perempuan dan anak di Mamuju.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a
                href="https://wa.me/6285276500000"
                className="px-8 py-3.5 rounded-full font-bold text-sm transition-all shadow-lg bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary hover:shadow-yellow-500/40 hover:scale-105 active:scale-95"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hubungi via WhatsApp
              </a>
              <a
                href="mailto:kopripmiiberjaya@gmail.com"
                className="px-8 py-3.5 rounded-full font-bold text-sm transition-all text-white bg-white/10 border border-white/20 hover:bg-white/20 hover:scale-105 active:scale-95 backdrop-blur-sm"
              >
                Kirim Email
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}