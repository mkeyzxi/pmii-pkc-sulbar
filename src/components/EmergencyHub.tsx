// import { motion, type Variants } from 'framer-motion';
// import { Phone, Mail, MapPin, AlertCircle, Heart, GraduationCap, ArrowRight, ShieldCheck } from 'lucide-react';

// export default function EmergencyHub() {
//   const services = [
//     {
//       icon: ShieldCheck,
//       title: 'Pengaduan Aman',
//       description: 'Laporkan kasus dengan aman dan terjamin kerahasiaannya bersama tim kami.',
//       iconBg: 'bg-red-50',
//       iconColor: 'text-red-500',
//       glowColor: 'group-hover:shadow-red-500/10'
//     },
//     {
//       icon: Heart,
//       title: 'Pendampingan Holistik',
//       description: 'Layanan terpadu pendampingan hukum, psikologis, dan shelter perlindungan.',
//       iconBg: 'bg-pink-50',
//       iconColor: 'text-pink-500',
//       glowColor: 'group-hover:shadow-pink-500/10'
//     },
//     {
//       icon: GraduationCap,
//       title: 'Edukasi Berkelanjutan',
//       description: 'Sosialisasi proaktif dan pelatihan mendalam tentang hak-hak perempuan.',
//       iconBg: 'bg-blue-50',
//       iconColor: 'text-blue-500',
//       glowColor: 'group-hover:shadow-blue-500/10'
//     }
//   ];

//   const contactMethods = [
//     {
//       icon: Phone,
//       title: 'Hotline Darurat',
//       value: "+62 822-8778-1528, +62 812-4435-2562",
//       action: 'https://wa.me/6282287781528',
//       type: 'whatsapp',
//       description: 'Respons cepat via WhatsApp / Telepon'
//     },
//     {
//       icon: Mail,
//       title: 'Email Pengaduan',
//       value: 'kopripkcpmiisulawesibarat@gmail.com',
//       action: 'mailto:kopripkcpmiisulawesibarat@gmail.com',
//       type: 'email',
//       description: 'Kirim laporan tertulis atau pertanyaan'
//     },
//     {
//       icon: MapPin,
//       title: 'Sekretariat Utama',
//       value: 'Jl. RE Martadinata, Kelurahan Simboro, KEC Simboro dan Kepulauan, KAB Mamuju, Sulawesi Barat',
//       action: 'https://maps.app.goo.gl/FCoqUF2bcwffpgQe6',
//       type: 'location',
//       description: 'Kunjungan tatap muka dan konsultasi'
//     }
//   ];

//   const containerVariants: Variants = {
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
//     hidden: { opacity: 0, y: 30 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.5, ease: "easeOut" },
//     },
//   };

//   return (
//     <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
//       {/* Dekorasi Background Halus */}
//       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
//         <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-red-400/5 blur-[100px]"></div>
//         <div className="absolute bottom-[10%] -left-[5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[80px]"></div>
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
//           <p className="text-[10px] sm:text-xs font-bold text-yellow-500 tracking-[0.2em] uppercase mb-3">
//             Layanan & Bantuan
//           </p>
//           <h2 className="text-2xl md:text-4xl font-extrabold text-primary mb-4 tracking-tight">
//             APA YANG KAMI TAWARKAN?
//           </h2>
//           <p className="text-gray-500 text-xs md:text-sm max-w-2xl mx-auto font-medium leading-relaxed">
//             Akses cepat ke layanan perlindungan komprehensif untuk mendukung perempuan dan anak yang membutuhkan ruang aman dan bantuan nyata.
//           </p>
//         </motion.div>

//         {/* Main Services Grid */}
//         <motion.div
//           className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-50px" }}
//         >
//           {services.map((service, index) => {
//             const Icon = service.icon;
//             return (
//               <motion.div
//                 key={index}
//                 variants={itemVariants}
//                 className={`group bg-white p-8 rounded-[2rem] border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${service.glowColor}`}
//               >
//                 <div className={`${service.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
//                   <Icon className={service.iconColor} size={26} strokeWidth={2} />
//                 </div>
//                 <h3 className="text-lg font-bold text-gray-900 mb-2 tracking-tight group-hover:text-primary transition-colors">
//                   {service.title}
//                 </h3>
//                 <p className="text-gray-500 text-xs leading-relaxed">
//                   {service.description}
//                 </p>
//               </motion.div>
//             );
//           })}
//         </motion.div>

//         {/* Emergency Hub Highlight Banner (Modern Alert) */}
//         <motion.div
//           className="relative bg-red-50/80 backdrop-blur-sm border border-red-100 rounded-[2rem] p-6 sm:p-8 mb-16 overflow-hidden"
//           initial={{ opacity: 0, scale: 0.95 }}
//           whileInView={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.6 }}
//           viewport={{ once: true, margin: "-50px" }}
//         >
//           {/* Aksen visual alert merah di latar */}
//           <div className="absolute -right-20 -top-20 w-48 h-48 bg-red-200/50 rounded-full blur-[60px] pointer-events-none"></div>

//           <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
//             <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 animate-pulse">
//               <AlertCircle size={28} strokeWidth={2.5} />
//             </div>
//             <div>
//               <h3 className="text-base sm:text-lg font-extrabold text-red-700 mb-1.5 tracking-tight">
//                 Kerahasiaan Anda Sepenuhnya Terjamin
//               </h3>
//               <p className="text-red-900/70 text-xs sm:text-sm font-medium leading-relaxed max-w-4xl">
//                 Semua informasi, identitas, dan cerita yang Anda sampaikan akan dijaga kerahasiaannya dengan sangat ketat. Tim kami dilatih secara khusus untuk memberikan dukungan dengan prinsip sensitivitas, empati, dan profesionalisme.
//               </p>
//             </div>
//           </div>
//         </motion.div>

//         {/* Contact Methods Action Cards */}
//         <motion.div
//           className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
//           variants={containerVariants}
//           initial="hidden"
//           whileInView="visible"
//           viewport={{ once: true, margin: "-50px" }}
//         >
//           {contactMethods.map((method, index) => {
//             const Icon = method.icon;
//             return (
//               <motion.a
//                 key={index}
//                 href={method.action}
//                 target={method.type === 'whatsapp' || method.type === 'location' ? '_blank' : undefined}
//                 rel={method.type === 'whatsapp' || method.type === 'location' ? 'noopener noreferrer' : undefined}
//                 variants={itemVariants}
//                 className="group relative bg-primary rounded-[2rem] p-8 overflow-hidden hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full border border-white/5"
//               >
//                 {/* Efek Glow Kuning saat Hover */}
//                 <div className="absolute -right-10 -bottom-10 w-32 h-32  bg-yellow-400/20 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

//                 <div className="flex justify-between items-start mb-12 relative z-10 ">
//                   <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-yellow-400 group-hover:bg-yellow-400 group-hover:text-primary transition-all duration-300">
//                     <Icon size={24} />
//                   </div>

//                   {/* Panah interaktif */}
//                   <div className="text-white/30 group-hover:text-yellow-400 transform group-hover:translate-x-1 transition-all duration-300">
//                     <ArrowRight size={20} />
//                   </div>
//                 </div>

//                 <div className="relative z-10 mt-auto">
//                   <p className="text-[10px] font-semibold text-yellow-400 uppercase tracking-wider mb-2">
//                     {method.title}
//                   </p>
//                   <h4 className={"text-base md:text-lg font-bold text-white mb-2 tracking-tight " + (method.type === 'email' ? '!text-sm' : '')}>
//                     {method.value}
//                   </h4>
//                   <p className="text-white/60 text-xs font-medium">
//                     {method.description}
//                   </p>
//                 </div>
//               </motion.a>
//             );
//           })}
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import {motion, type Variants} from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  AlertCircle,
  Heart,
  GraduationCap,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

export default function EmergencyHub() {
  const services = [
    {
      icon: ShieldCheck,
      title: 'Pengaduan Aman',
      description: 'Laporkan kasus dengan aman dan terjamin kerahasiaannya bersama tim kami.',
      iconBg: 'bg-red-50',
      iconColor: 'text-red-500',
      glowColor: 'group-hover:shadow-red-500/10',
    },
    {
      icon: Heart,
      title: 'Pendampingan Holistik',
      description: 'Layanan terpadu pendampingan hukum, psikologis, dan shelter perlindungan.',
      iconBg: 'bg-pink-50',
      iconColor: 'text-pink-500',
      glowColor: 'group-hover:shadow-pink-500/10',
    },
    {
      icon: GraduationCap,
      title: 'Edukasi Berkelanjutan',
      description: 'Sosialisasi proaktif dan pelatihan mendalam tentang hak-hak perempuan.',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
      glowColor: 'group-hover:shadow-blue-500/10',
    },
  ]

  const hotlineContacts = [
    {name: 'Rosmini', number: '+62 822-8778-1528', link: 'https://wa.me/6282287781528'},
    {name: 'Nurmayanti M.', number: '+62 812-4435-2562', link: 'https://wa.me/6281244352562'},
    {name: 'Nurul Fadila S', number: '+62 823-4539-7669', link: 'https://wa.me/6282345397669'},
  ]

  const secondaryContacts = [
    {
      icon: Mail,
      title: 'Email Pengaduan',
      value: 'kopripkcpmiisulawesibarat@gmail.com',
      action: 'mailto:kopripkcpmiisulawesibarat@gmail.com',
      type: 'email',
      description: 'Kirim laporan tertulis atau pertanyaan',
    },
    {
      icon: MapPin,
      title: 'Sekretariat Utama',
      value:
        'Jl. RE Martadinata, Kelurahan Simboro, KEC Simboro dan Kepulauan, KAB Mamuju, Sulawesi Barat',
      action: 'https://maps.app.goo.gl/FCoqUF2bcwffpgQe6',
      type: 'location',
      description: 'Kunjungan tatap muka dan konsultasi',
    },
  ]

  const containerVariants: Variants = {
    hidden: {opacity: 0},
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: {opacity: 0, y: 30},
    visible: {
      opacity: 1,
      y: 0,
      transition: {duration: 0.5, ease: 'easeOut'},
    },
  }

  return (
    <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      {/* Dekorasi Background Halus */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[40%] rounded-full bg-red-400/5 blur-[100px]"></div>
        <div className="absolute bottom-[10%] -left-[5%] w-[30%] h-[30%] rounded-full bg-primary/5 blur-[80px]"></div>
      </div>

      <div className="section-container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          className="text-center mb-16"
          initial={{opacity: 0, y: -20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          viewport={{once: true, margin: '-50px'}}
        >
          <p className="text-[10px] sm:text-xs font-bold text-yellow-500 tracking-[0.2em] uppercase mb-3">
            Layanan & Bantuan
          </p>
          <h2 className="text-2xl md:text-4xl font-extrabold text-primary mb-4 tracking-tight">
            APA YANG KAMI TAWARKAN?
          </h2>
          <p className="text-gray-500 text-xs md:text-sm max-w-2xl mx-auto font-medium leading-relaxed">
            Akses cepat ke layanan perlindungan komprehensif untuk mendukung perempuan dan anak yang
            membutuhkan ruang aman dan bantuan nyata.
          </p>
        </motion.div>

        {/* Main Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, margin: '-50px'}}
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group bg-white p-8 rounded-[2rem] border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${service.glowColor}`}
              >
                <div
                  className={`${service.iconBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}
                >
                  <Icon className={service.iconColor} size={26} strokeWidth={2} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 tracking-tight group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">{service.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Emergency Hub Highlight Banner (Modern Alert) */}
        <motion.div
          className="relative bg-red-50/80 backdrop-blur-sm border border-red-100 rounded-[2rem] p-6 sm:p-8 mb-12 overflow-hidden"
          initial={{opacity: 0, scale: 0.95}}
          whileInView={{opacity: 1, scale: 1}}
          transition={{duration: 0.6}}
          viewport={{once: true, margin: '-50px'}}
        >
          <div className="absolute -right-20 -top-20 w-48 h-48 bg-red-200/50 rounded-full blur-[60px] pointer-events-none"></div>

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
            <div className="w-14 h-14 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 animate-pulse">
              <AlertCircle size={28} strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-red-700 mb-1.5 tracking-tight">
                Kerahasiaan Anda Sepenuhnya Terjamin
              </h3>
              <p className="text-red-900/70 text-xs sm:text-sm font-medium leading-relaxed max-w-4xl">
                Semua informasi, identitas, dan cerita yang Anda sampaikan akan dijaga
                kerahasiaannya dengan sangat ketat. Tim kami dilatih secara khusus untuk memberikan
                dukungan dengan prinsip sensitivitas, empati, dan profesionalisme.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Contact Methods Area */}
        <motion.div
          className="flex flex-col gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{once: true, margin: '-50px'}}
        >
          {/* 1. Hotline Darurat Khusus (Desain Menyeluruh dengan bg-primary) */}
          <motion.div
            variants={itemVariants}
            className="relative bg-primary rounded-[2rem] p-6 sm:p-8 overflow-hidden shadow-2xl shadow-primary/20 border border-white/5"
          >
            {/* Dekorasi Visual Background */}
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/5 rounded-full blur-[60px] pointer-events-none"></div>
            <div className="absolute top-0 left-10 w-40 h-40 bg-yellow-400/10 rounded-full blur-[50px] pointer-events-none"></div>

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-yellow-400 border border-white/5">
                  <Phone size={28} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    Hotline Darurat 24/7
                  </h3>
                  <p className="text-white/60 text-sm font-medium mt-1">
                    Respons cepat via WhatsApp / Telepon
                  </p>
                </div>
              </div>
            </div>

            {/* Grid 3 Nomor Telepon */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {hotlineContacts.map((contact, index) => (
                <a
                  key={index}
                  href={contact.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-sm rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[11px] font-bold text-yellow-400 uppercase tracking-wider">
                      {contact.name}
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-white/30 group-hover:text-yellow-400 transform group-hover:translate-x-1 transition-all duration-300"
                    />
                  </div>
                  <span className="text-lg md:text-xl font-bold text-white tracking-tight">
                    {contact.number}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* 2. Secondary Contacts Grid (Email & Lokasi) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {secondaryContacts.map((method, index) => {
              const Icon = method.icon
              return (
                <motion.a
                  key={index}
                  href={method.action}
                  target={method.type === 'location' ? '_blank' : undefined}
                  rel={method.type === 'location' ? 'noopener noreferrer' : undefined}
                  variants={itemVariants}
                  className="group relative bg-primary rounded-[2rem] p-8 overflow-hidden hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 flex flex-col h-full border border-white/5"
                >
                  {/* Efek Glow Kuning saat Hover */}
                  <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  <div className="flex justify-between items-start mb-12 relative z-10 ">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-yellow-400 group-hover:bg-yellow-400 group-hover:text-primary transition-all duration-300">
                      <Icon size={24} />
                    </div>

                    <div className="text-white/30 group-hover:text-yellow-400 transform group-hover:translate-x-1 transition-all duration-300">
                      <ArrowRight size={20} />
                    </div>
                  </div>

                  <div className="relative z-10 mt-auto">
                    <p className="text-[10px] font-semibold text-yellow-400 uppercase tracking-wider mb-2">
                      {method.title}
                    </p>
                    {/* <h4 className={`text-base md:text-lg font-bold text-white mb-2 tracking-tight ${method.type === 'email' ? '!text-md md:!text-base' : ''}`}>
                      {method.value}
                    </h4> */}
                    <h4
                      className={`text-base md:text-lg font-bold text-white mb-2 tracking-tight ${method.type === 'email' ? '!text-base md:!text-xl break-all pr-2' : ''}`}
                    >
                      {method.value}
                    </h4>
                    <p className="text-white/60 text-xs font-medium">{method.description}</p>
                  </div>
                </motion.a>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
