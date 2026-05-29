import { useNavigate } from 'react-router-dom';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo-icon">🎓</span>
          <span className="logo-text">E-Lulus</span>
        </div>
        <div className="nav-links">
          <button className="btn-nav" onClick={() => navigate('/admin')}>
            Admin Portal
          </button>
        </div>
      </nav>

      {/* Background Elements */}
      <div className="bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-text-content">
            <div className="badge-modern animate-fade-in-up">
              <span className="badge-dot"></span> Pengumuman Kelulusan SMP SATU ATAP BULU MINUNG BANGKIR
            </div>
            <h1 className="hero-heading animate-fade-in-up delay-1">
              Rayakan <span className="text-gradient">Kelulusanmu</span> Dengan Penuh Sukacita
            </h1>
            <p className="hero-description animate-fade-in-up delay-2">
              Sistem Informasi Kelulusan Siswa memberikan kemudahan akses informasi status kelulusan secara real-time, cepat, aman, dan transparan.
            </p>
            <div className="hero-buttons animate-fade-in-up delay-3">
              <button className="btn-modern-primary" onClick={() => navigate('/cek')}>
                Cek Kelulusan Sekarang
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </button>
              <button className="btn-modern-secondary" onClick={() => {
                document.getElementById('features').scrollIntoView({ behavior: 'smooth' });
              }}>
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
          
          <div className="hero-visual animate-float">
            <div className="visual-card main-card glass-modern">
              <div className="card-header">
                <div className="circle red"></div>
                <div className="circle yellow"></div>
                <div className="circle green"></div>
              </div>
              <div className="card-body">
                <div className="skeleton-line title"></div>
                <div className="skeleton-line"></div>
                <div className="skeleton-line short"></div>
                <div className="success-badge">
                  <span>🎉 Lulus</span>
                </div>
              </div>
            </div>
            <div className="visual-card floating-card-1 glass-modern">
              <span>🔒 Data Terenkripsi</span>
            </div>
            <div className="visual-card floating-card-2 glass-modern">
              <span>⚡ Akses 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="features-container">
          <div className="section-title">
            <h2>Kenapa Menggunakan E-Lulus?</h2>
            <p>Platform modern yang dirancang khusus untuk kenyamanan siswa.</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="f-icon">🚀</div>
              <h3>Sangat Cepat</h3>
              <p>Didukung oleh arsitektur web modern, hasil pencarian kelulusan muncul dalam hitungan milidetik.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">🛡️</div>
              <h3>Privasi Terjaga</h3>
              <p>Setiap siswa hanya dapat melihat data kelulusannya masing-masing. Informasi pribadi tetap aman.</p>
            </div>
            <div className="feature-card">
              <div className="f-icon">📱</div>
              <h3>Sangat Responsif</h3>
              <p>Akses portal dengan sangat nyaman melalui Laptop, Tablet, maupun Smartphone kesayangan Anda.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="modern-footer">
        <div className="footer-content">
          <div className="brand">🎓 E-Lulus</div>
          <p>© 2026 Hak Cipta Dilindungi. Created By SMP SATU ATAP BULUMINUNG BANGKIR.</p>
        </div>
      </footer>
    </div>
  );
}
