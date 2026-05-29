import { useState } from 'react'
import Header from '../components/Header'
import SearchForm from '../components/SearchForm'
import ResultCard from '../components/ResultCard'
import { fetchApi } from '../utils/api'
import { motion, AnimatePresence } from 'framer-motion'

export default function PublicPage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const handleSearch = async (nisn) => {
    setLoading(true)
    setError(null)
    setResult(null)

    const res = await fetchApi('search', { nisn });
    if (res.success) {
      setResult(res.data);
    } else {
      setError(res.message);
    }
    
    setLoading(false);
  }

  const handleBack = () => {
    setResult(null);
    setError(null);
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-400/20 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-500/20 blur-[120px]" />
      </div>

      <div className="w-full z-10">
        <Header />
      </div>
      
      <main className="flex-1 w-full max-w-3xl mx-auto p-4 flex flex-col items-center justify-center z-10">
        <AnimatePresence mode="wait">
          {!result ? (
            <motion.div
              key="search"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full flex justify-center"
            >
              <SearchForm onSearch={handleSearch} loading={loading} error={error} />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full flex justify-center"
            >
              <ResultCard data={result} onBack={handleBack} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
