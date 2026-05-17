import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import Logo from '../assets/logo.png';

// Inline SVG components for brand icons (removed from lucide-react v1.x)
function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TwitterIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const socialLinks = [
    {
      icon: FacebookIcon,
      href: 'https://facebook.com/kopripmiimamuju',
      label: 'Facebook'
    },
    {
      icon: InstagramIcon,
      href: 'https://www.instagram.com/kopri.pkc.sulawesibarat?igsh=eTIyaXcxZjMyZjVs',
      label: 'Instagram'
    },
    {
      icon: TwitterIcon,
      href: 'https://twitter.com/kopripmiimamuju',
      label: 'Twitter / X'
    }
  ];

  const quickLinks = [
    { label: 'Beranda', href: '#hero' },
    { label: 'Tentang Kami', href: '#about' },
    { label: 'Layanan', href: '#services' },
    { label: 'Berita', href: '#news' },
    { label: 'Tim', href: '#team' },
    { label: 'Hubungi Kami', href: '#contact' }
  ];

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="section-container py-16 md:py-24">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* About */}
          <motion.div variants={itemVariants}>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-secondary text-primary p-2 rounded font-bold w-12 h-12 flex items-center justify-center">
                <img src={Logo} alt="Logo KOPRI" />
              </div>
              <div>
                <h4 className="font-bold text-lg">KOPRI PKC PMII</h4>
                <p className="text-xs text-gray-300">Sulawesi Barat</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Ruang perjuangan kader perempuan untuk perlindungan dan pemberdayaan perempuan serta anak.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h5 className="text-lg font-bold mb-4 text-secondary">Menu Cepat</h5>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-300 hover:text-secondary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h5 className="text-lg font-bold mb-4 text-secondary">Hubungi Kami</h5>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <Phone size={18} className="text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Hotline</p>
                  <a
                    href="https://wa.me/6282287781528"
                    className="text-gray-300 hover:text-secondary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +62 822-8778-1528
                  </a>
                  <br />
                  <a
                    href="https://wa.me/6281244352562"
                    className="text-gray-300 hover:text-secondary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    +62 812-4435-2562
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={18} className="text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Email</p>
                  <a
                    href="mailto:kopripkcpmiisulawesibarat@gmail.com"
                    className="text-gray-300 hover:text-secondary transition-colors break-all"
                  >
                    kopripkcpmiisulawesibarat@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-secondary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold">Alamat</p>
                  <p className="text-gray-300">
                    Jl. RE Martadinata<br />
                    Mamuju, Sulawesi Barat
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div variants={itemVariants}>
            <h5 className="text-lg font-bold mb-4 text-secondary">Ikuti Kami</h5>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="bg-secondary text-primary p-3 rounded-full hover:bg-yellow-300 transition-colors"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
            
            {/* Newsletter CTA */}
            <div className="bg-primary-light p-4 rounded-lg">
              <p className="text-sm font-semibold mb-2">Dapatkan Update Terbaru</p>
              <p className="text-xs text-gray-300 mb-3">
                Subscribe untuk berita dan informasi penting
              </p>
              <a
                href="mailto:kopripmiiberjaya@gmail.com"
                className="inline-block btn-primary text-xs"
              >
                Subscribe
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="border-t border-primary-light"></div>

      {/* Bottom Footer */}
      <motion.div
        className="section-container py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-300">
          <p className="text-center md:text-left mb-4 md:mb-0">
            © {currentYear} KOPRI PKC Sulawesi Barat. Semua hak dilindungi.
          </p>
          <div className="flex items-center space-x-1">
            <span>Dibuat dengan</span>
            <Heart size={16} className="text-secondary fill-secondary" />
            <span>untuk perempuan dan anak</span>
          </div>
        </div>

        {/* Privacy & Terms */}
        <div className="mt-4 pt-4 border-t border-primary-light text-xs text-gray-400 text-center space-y-2">
          <p>
            <a href="#" className="hover:text-secondary transition-colors">Kebijakan Privasi</a>
            {' | '}
            <a href="#" className="hover:text-secondary transition-colors">Syarat & Ketentuan</a>
            {' | '}
            <a href="#" className="hover:text-secondary transition-colors">Kontak Kami</a>
          </p>
          <p className="text-gray-500">
            Kerahasiaan dan keamanan data pengunjung adalah prioritas kami
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
