import { useEffect } from 'react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Clock, ArrowLeft, GraduationCap } from 'lucide-react';

export default function ResultCard({ data, onBack }) {
  const isLulus = data.status.toLowerCase() === 'lulus';
  const isDitunda = data.status.toLowerCase() === 'ditunda';
  const isTidakLulus = data.status.toLowerCase() === 'tidak lulus' || (!isLulus && !isDitunda);

  useEffect(() => {
    if (isLulus) {
      // Fire confetti animation for success
      const duration = 3000;
      const end = Date.now() + duration;

      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff']
        });
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#26ccff', '#a25afd', '#ff5e7e', '#88ff5a', '#fcff42', '#ffa62d', '#ff36ff']
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };
      frame();
    }
  }, [isLulus]);

  const formatTanggal = (dateStr) => {
    if (!dateStr) return '-';
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return format(d, 'dd MMMM yyyy', { locale: id });
    } catch (e) {
      return dateStr;
    }
  };

  // Tentukan tema berdasarkan status
  let cardBorder = "border-slate-200";
  let iconObj = null;
  let titleColor = "text-slate-800";
  let message = "";
  let badgeColor = "bg-slate-100 text-slate-800";
  let gradientBlob = "";
  let iconAnimation = {};

  if (isLulus) {
    cardBorder = "border-emerald-200 shadow-emerald-500/20";
    iconObj = <CheckCircle2 className="w-20 h-20 text-emerald-500 drop-shadow-md" />;
    titleColor = "text-emerald-600";
    message = "Selamat! Anda dinyatakan Lulus. Semoga sukses di jenjang pendidikan selanjutnya.";
    badgeColor = "bg-emerald-100 text-emerald-800 border-emerald-200";
    gradientBlob = "bg-emerald-500/10";
    iconAnimation = { scale: [0, 1.2, 1], rotate: [0, 10, -10, 0] };
  } else if (isDitunda) {
    cardBorder = "border-amber-200 shadow-amber-500/20";
    iconObj = <Clock className="w-20 h-20 text-amber-500 drop-shadow-md" />;
    titleColor = "text-amber-600";
    message = "Pengumuman kelulusan Anda saat ini sedang ditunda. Harap hubungi pihak sekolah untuk informasi lebih lanjut.";
    badgeColor = "bg-amber-100 text-amber-800 border-amber-200";
    gradientBlob = "bg-amber-500/10";
    iconAnimation = { scale: [1, 1.1, 1], transition: { repeat: Infinity, duration: 2 } };
  } else {
    cardBorder = "border-red-200 shadow-red-500/20";
    iconObj = <XCircle className="w-20 h-20 text-red-500 drop-shadow-md" />;
    titleColor = "text-red-600";
    message = "Mohon maaf, Anda dinyatakan Tidak Lulus. Jangan berkecil hati, kegagalan adalah keberhasilan yang tertunda.";
    badgeColor = "bg-red-100 text-red-800 border-red-200";
    gradientBlob = "bg-red-500/10";
    iconAnimation = { x: [-10, 10, -10, 10, 0], transition: { duration: 0.5 } };
  }

  return (
    <div className={`w-full max-w-2xl bg-white/80 backdrop-blur-xl border ${cardBorder} shadow-2xl rounded-[2rem] p-8 sm:p-10 relative overflow-hidden`}>
      <div className={`absolute top-0 right-0 w-48 h-48 ${gradientBlob} rounded-full blur-3xl pointer-events-none`} />
      <div className={`absolute bottom-0 left-0 w-48 h-48 ${gradientBlob} rounded-full blur-3xl pointer-events-none`} />

      <div className="relative z-10 flex flex-col items-center text-center">
        
        <motion.div 
          animate={iconAnimation}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          {iconObj}
        </motion.div>

        <div className={`px-5 py-2 rounded-full border ${badgeColor} text-sm font-bold tracking-widest uppercase mb-4 shadow-sm inline-block`}>
          Status: {data.status}
        </div>

        <h2 className={`text-4xl sm:text-5xl font-extrabold ${titleColor} tracking-tight mb-4`}>
          {isLulus ? 'Selamat!' : isDitunda ? 'Harap Menunggu' : 'Tetap Semangat!'}
        </h2>
        
        <p className="text-slate-600 text-lg leading-relaxed mb-10 max-w-lg">
          {message}
        </p>

        <div className="w-full bg-white/60 border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm mb-8 relative overflow-hidden">
          <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-4">
            <GraduationCap className="w-7 h-7 text-indigo-500" />
            <h3 className="text-xl font-bold text-slate-800">Data Siswa</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5 gap-x-8 text-left">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">Nama Lengkap</p>
              <p className="text-lg font-bold text-slate-800">{data.nama}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">NISN</p>
              <p className="text-lg font-bold text-slate-800">{data.nisn}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">Kelas</p>
              <p className="text-lg font-bold text-slate-800">{data.kelas}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">Nilai Rata-Rata</p>
              <p className="text-lg font-bold text-slate-800">{data.rataRata}</p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-1">Tanggal Lulus</p>
              <p className="text-lg font-bold text-slate-800">{formatTanggal(data.tanggalLulus)}</p>
            </div>
          </div>
        </div>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onBack} 
          className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-semibold py-3 px-8 rounded-2xl transition-all flex items-center gap-2 shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
          Kembali ke Pencarian
        </motion.button>
      </div>
    </div>
  );
}
