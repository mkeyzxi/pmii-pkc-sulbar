import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export default function InstagramCTA() {
  const hashtags = [
"    #PMIIPeduli",
"#StopKekerasanPerempuan",
"#PerempuanBeraniBersuara",
"#PMIIPutriSulawesiBarat",
"#LawanKekerasanBersama",
"#SulawesiBaratAmanUntukSemua",
"#PerempuanBerdaya",
"#GenerasiPeduli",
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50 relative overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          className="relative bg-primary rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-50px" }}
        >
          {/* Efek Latar Belakang Gradient (Sentuhan Warna Instagram yang disamarkan) */}
          <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-orange-400/10 rounded-full blur-[80px]"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-yellow-400/10 rounded-full blur-[80px]"></div>
          </div>

          <div className="relative z-10 px-6 py-16 md:px-16 md:py-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Kiri: Teks & Quote */}
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full text-yellow-400 text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
                <Sparkles size={14} />
                <span>Mari Terhubung</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 tracking-tight leading-tight">
                Jangan lupa follow <br className="hidden lg:block" />
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 bg-clip-text text-transparent filter drop-shadow-[0_0_15px_rgba(250,204,21,0.3)]">
                  Instagram Kami!
                </span>
              </h2>
              
              <p className="text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Untuk update kegiatan, edukasi, dan informasi penting lainnya mengenai perlindungan perempuan dan anak di Provinsi Sulawesi Barat.
              </p>

              {/* Quote Box */}
              <div className="bg-white/5 backdrop-blur-sm border-l-4 border-yellow-400 p-5 rounded-r-2xl inline-block text-left shadow-lg">
                <p className="text-white/90 text-sm md:text-base font-medium italic">
                  "Perempuan kuat bukan untuk dibungkam, tetapi untuk didengar, dihargai, dan dilindungi.
Mari bersama ciptakan ruang yang aman, setara, dan bebas dari segala bentuk kekerasan."
                </p>
              </div>
            </div>

            {/* Kanan: Card Profile & Button */}
            <div className="w-full lg:w-5/12 flex flex-col items-center lg:items-end">
              <motion.a
                href="https://www.instagram.com/kopri.pkc.sulawesibarat"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-full max-w-sm bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] p-8 flex flex-col items-center text-center hover:bg-white/15 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-yellow-400/20"
              >
                {/* Instagram Ring & Logo */}
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-1 mb-5 group-hover:scale-105 transition-transform duration-500 shadow-lg group-hover:rotate-6">
                  <div className="w-full h-full bg-primary rounded-full flex items-center justify-center border-4 border-primary">
                    {/* SVG Custom Instagram Icon */}
                    <svg 
                      width="38" 
                      height="38" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="white" 
                      strokeWidth="1.5" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">KOPRI PKC Sulawesi Barat</h3>
                <p className="text-yellow-400 font-medium mb-8">@kopri.pkc.sulawesibarat</p>

                <div className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-primary font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-yellow-400/40 transition-all">
                  <span>Ikuti Sekarang</span>
                  <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </motion.a>

              {/* Hashtags */}
              <div className="flex flex-wrap justify-center lg:justify-end gap-2 mt-8 max-w-sm">
                {hashtags.map((tag, index) => (
                  <span 
                    key={index}
                    className="text-[10px] sm:text-xs font-semibold text-white/70 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full hover:text-yellow-400 hover:border-yellow-400/30 hover:bg-white/10 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}