import { useState } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SearchForm({ onSearch, loading, error }) {
  const [nisn, setNisn] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nisn.trim()) {
      onSearch(nisn.trim());
    }
  };

  return (
    <div className="w-full max-w-lg bg-white/70 backdrop-blur-xl border border-white/40 shadow-2xl rounded-[2rem] p-8 sm:p-10 relative overflow-hidden">
      {/* Decorative gradient blob inside card */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mb-3">Cek Kelulusan</h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Masukkan Nomor Induk Siswa Nasional (NISN) Anda untuk melihat hasil kelulusan resmi.
          </p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="bg-red-50 text-red-600 border border-red-200 rounded-2xl p-4 mb-6 text-sm font-medium text-center shadow-sm"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="nisn" className="block text-sm font-semibold text-slate-700 ml-1">
              Nomor Induk Siswa Nasional (NISN)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="text"
                id="nisn"
                className="block w-full pl-11 pr-4 py-4 bg-white/60 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm text-lg font-medium"
                placeholder="Contoh: 1234567890"
                value={nisn}
                onChange={(e) => setNisn(e.target.value)}
                disabled={loading}
                required
                autoComplete="off"
              />
            </div>
          </div>
          
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-indigo-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            disabled={loading || !nisn}
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memeriksa Data...
              </>
            ) : (
              'Cek Hasil Kelulusan'
            )}
          </motion.button>
        </form>
      </div>
    </div>
  );
}
