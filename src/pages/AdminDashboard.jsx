import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchApi } from '../utils/api';

export default function AdminDashboard({ adminPassword, onLogout }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!adminPassword) {
      navigate('/admin');
      return;
    }
    loadData();
  }, [adminPassword]);

  const loadData = async () => {
    setLoading(true);
    const res = await fetchApi('getAll', { password: adminPassword });
    if (res.success) {
      setStudents(res.data || []);
    } else {
      setError(res.message);
    }
    setLoading(false);
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const openAddModal = () => {
    setIsEditing(false);
    setFormData({ nisn: '', nama: '', kelas: '', rataRata: '', status: 'Lulus' });
    setShowModal(true);
  };

  const openEditModal = (student) => {
    setIsEditing(true);
    setFormData({ ...student });
    setShowModal(true);
  };

  const handleDelete = async (nisn) => {
    if (!window.confirm(`Yakin ingin menghapus data siswa dengan NISN ${nisn}?`)) return;
    
    setLoading(true);
    const res = await fetchApi('delete', { password: adminPassword, data: { nisn } });
    if (res.success) {
      loadData();
    } else {
      alert(res.message);
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    const action = isEditing ? 'update' : 'create';
    const res = await fetchApi(action, { password: adminPassword, data: formData });
    
    if (res.success) {
      setShowModal(false);
      loadData();
    } else {
      alert(res.message);
    }
    setSaving(false);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Dashboard Admin</h2>
        <div>
          <button onClick={openAddModal} className="btn-primary" style={{ width: 'auto', padding: '0.8rem 1.5rem', marginRight: '1rem' }}>+ Tambah Siswa</button>
          <button onClick={handleLogout} className="btn-secondary" style={{ marginTop: 0 }}>Logout</button>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        {loading && !showModal ? (
          <div style={{ padding: '3rem', textAlign: 'center' }}>Memuat data...</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'rgba(0,0,0,0.05)', borderBottom: '2px solid rgba(0,0,0,0.1)' }}>
                  <th style={{ padding: '1rem' }}>NISN</th>
                  <th style={{ padding: '1rem' }}>Nama Siswa</th>
                  <th style={{ padding: '1rem' }}>Kelas</th>
                  <th style={{ padding: '1rem' }}>Rata-rata</th>
                  <th style={{ padding: '1rem' }}>Status</th>
                  <th style={{ padding: '1rem', textAlign: 'center' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {students.length === 0 ? (
                  <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center' }}>Belum ada data siswa.</td></tr>
                ) : (
                  students.map(s => (
                    <tr key={s.nisn} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                      <td style={{ padding: '1rem' }}>{s.nisn}</td>
                      <td style={{ padding: '1rem', fontWeight: 500 }}>{s.nama}</td>
                      <td style={{ padding: '1rem' }}>{s.kelas}</td>
                      <td style={{ padding: '1rem' }}>{s.rataRata}</td>
                      <td style={{ padding: '1rem' }}>
                        <span className={`status-badge ${s.status === 'Lulus' ? 'status-lulus' : 'status-tidak-lulus'}`} style={{ fontSize: '0.8rem', padding: '0.3rem 0.8rem', margin: 0 }}>
                          {s.status}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center' }}>
                        <button onClick={() => openEditModal(s)} style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', marginRight: '1rem', fontWeight: 600 }}>Edit</button>
                        <button onClick={() => handleDelete(s.nisn)} style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontWeight: 600 }}>Hapus</button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '500px', padding: '2rem', background: 'var(--bg-color)' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>{isEditing ? 'Edit Data Siswa' : 'Tambah Data Siswa'}</h3>
            <form onSubmit={handleSave}>
              <div className="input-group">
                <label>NISN</label>
                <input type="text" className="input-field" value={formData.nisn} onChange={e => setFormData({...formData, nisn: e.target.value})} disabled={isEditing} required />
              </div>
              <div className="input-group">
                <label>Nama Lengkap</label>
                <input type="text" className="input-field" value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Kelas</label>
                <input type="text" className="input-field" value={formData.kelas} onChange={e => setFormData({...formData, kelas: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Nilai Rata-rata</label>
                <input type="text" className="input-field" value={formData.rataRata} onChange={e => setFormData({...formData, rataRata: e.target.value})} required />
              </div>
              <div className="input-group">
                <label>Status Kelulusan</label>
                <select className="input-field" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                  <option value="Lulus">Lulus</option>
                  <option value="Tidak Lulus">Tidak Lulus</option>
                  <option value="Ditunda">Ditunda</option>
                </select>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary" style={{ flex: 1, margin: 0 }}>Batal</button>
                <button type="submit" className="btn-primary" style={{ flex: 1 }} disabled={saving}>
                  {saving ? 'Menyimpan...' : 'Simpan Data'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
