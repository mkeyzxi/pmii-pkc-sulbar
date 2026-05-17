
import { motion } from 'framer-motion';
import { Phone, Mail, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import Logo from '../assets/logo.png';

export default function Header() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('kopripkcpmiisulawesibarat@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Kembali ke icon awal setelah 2 detik
  };

  return (
    <motion.header
      // Menggunakan efek glassmorphism (transparan + blur) dan border bawah yang halus
      className="fixed top-0 right-0 left-0 z-50 bg-primary/90 backdrop-blur-md border-b border-white/10 text-white shadow-xl"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="section-container py-3 sm:py-4 flex items-center justify-between">

        {/* Bagian Kiri: Logo & Title */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white/10 backdrop-blur-sm p-1.5 rounded-xl border border-white/20 shadow-inner w-12 h-12 sm:w-16 sm:h-16 flex items-center justify-center overflow-hidden"
          >
            <img src={Logo} alt="Logo Kopri" className="w-full h-full object-contain drop-shadow-md" />
          </motion.div>
          <div>
            <h1 className="text-base sm:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent drop-shadow-sm">
              KOPRI PKC Sulawesi Barat
            </h1>
            <p className="text-[10px] sm:text-sm font-semibold text-yellow-400 tracking-wider uppercase mt-0.5">
              Ruang Aman Perempuan
            </p>
          </div>
        </div>

        {/* Bagian Kanan: Actions */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/6282287781528"
            className="hidden sm:flex items-center space-x-2 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-full text-sm font-medium transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Phone size={16} className="text-green-400" />
            <span>Hotline</span>
          </motion.a>

          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopyEmail}
            className={`flex items-center px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all shadow-lg ${copied
              ? 'bg-green-500 text-white shadow-green-500/30'
              : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary hover:shadow-yellow-500/40'
              }`}
            aria-label="Copy email"
          >
            {copied ? (
              <>
                <CheckCircle2 size={16} className="mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Mail size={16} className="mr-2" />
                Email
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}