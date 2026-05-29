import { useState, useEffect } from 'react';
import { fetchApi } from '../utils/api';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Label } from '../components/ui/Label';
import { Modal } from '../components/ui/Modal';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/Table';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/Popover';
import { Calendar } from '../components/ui/Calendar';
import { Plus, Edit2, Trash2, Search, RefreshCw, Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { cn } from '../lib/utils';

export default function DataSiswaView({ adminPassword }) {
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

  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [deleteData, setDeleteData] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [alertInfo, setAlertInfo] = useState({ isOpen: false, title: '', message: '', type: 'success' });

  useEffect(() => {
    if (adminPassword) loadData();
  }, [adminPassword]);

  const loadData = async () => {
    setLoading(true);
    setError('');
    const res = await fetchApi('getAll', { password: adminPassword });
    if (res.success && res.data) {
      setStudents(res.data);
    } else {
      setError(res.message || 'Gagal memuat data');
    }
    setLoading(false);
  };

  const handleOpenModal = (student = null) => {
    if (student) {
      setFormData({ ...student, originalNisn: student.nisn });
      setIsEditing(true);
    } else {
      setFormData({ nisn: '', nama: '', kelas: '', rataRata: '', status: 'Lulus', tanggalLulus: '' });
      setIsEditing(false);
    }
    setShowModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    const action = isEditing ? 'update' : 'create';
    
    const res = await fetchApi(action, {
      password: adminPassword,
      data: formData
    });

    if (res.success) {
      setShowModal(false);
      loadData();
      setAlertInfo({ 
        isOpen: true, 
        title: 'Berhasil', 
        message: isEditing ? 'Data siswa berhasil diperbarui!' : 'Data siswa berhasil ditambahkan!', 
        type: 'success' 
      });
    } else {
      setAlertInfo({ isOpen: true, title: 'Gagal', message: res.message || 'Terjadi kesalahan saat menyimpan data.', type: 'error' });
    }
    setSaving(false);
  };

  const confirmDelete = (student) => {
    setDeleteData(student);
  };

  const executeDelete = async () => {
    if (!deleteData) return;
    setIsDeleting(true);
    const res = await fetchApi('delete', {
      password: adminPassword,
      data: { nisn: deleteData.nisn }
    });
    setIsDeleting(false);
    
    if (res.success) {
      setDeleteData(null);
      loadData();
      setAlertInfo({ isOpen: true, title: 'Berhasil', message: 'Data siswa berhasil dihapus!', type: 'success' });
    } else {
      setDeleteData(null);
      setAlertInfo({ isOpen: true, title: 'Gagal', message: res.message || 'Gagal menghapus data.', type: 'error' });
    }
  };

  const filteredStudents = students.filter(s => 
    s.nama.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.nisn.includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-3xl font-bold tracking-tight">Data Kelulusan Siswa</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={loadData} disabled={loading}>
            <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button onClick={() => handleOpenModal()}>
            <Plus className="w-4 h-4 mr-2" />
            Tambah Data
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="py-4">
          <div className="relative max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Cari nama atau NISN..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="bg-destructive/15 text-destructive p-3 rounded-md mb-4 text-sm font-medium">
              {error}
            </div>
          )}
          
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>NISN</TableHead>
                  <TableHead>Nama Lengkap</TableHead>
                  <TableHead>Kelas</TableHead>
                  <TableHead>Rata-rata</TableHead>
                  <TableHead>Tanggal Lulus</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10">
                      <div className="flex justify-center"><div className="loader h-6 w-6"></div></div>
                      <p className="mt-2 text-muted-foreground">Memuat data...</p>
                    </TableCell>
                  </TableRow>
                ) : filteredStudents.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10 text-muted-foreground">
                      Data tidak ditemukan.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredStudents.map((student, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">{student.nisn}</TableCell>
                      <TableCell>{student.nama}</TableCell>
                      <TableCell>{student.kelas}</TableCell>
                      <TableCell>{student.rataRata}</TableCell>
                      <TableCell>{formatTanggal(student.tanggalLulus)}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          student.status.toLowerCase() === 'lulus' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {student.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => handleOpenModal(student)}>
                            <Edit2 className="h-4 w-4 text-blue-600" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => confirmDelete(student)}>
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Modal
        isOpen={showModal}
        onClose={() => !saving && setShowModal(false)}
        title={isEditing ? 'Edit Data Siswa' : 'Tambah Data Siswa'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 py-2">
            <div className="grid gap-2">
              <Label htmlFor="nisn">NISN</Label>
              <Input 
                id="nisn" 
                value={formData?.nisn || ''} 
                onChange={e => setFormData({...formData, nisn: e.target.value})}
                required
                placeholder="Nomor Induk Siswa Nasional"
              />
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="nama">Nama Lengkap</Label>
              <Input 
                id="nama" 
                value={formData?.nama || ''} 
                onChange={e => setFormData({...formData, nama: e.target.value})}
                required
                placeholder="Nama sesuai ijazah"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="kelas">Kelas</Label>
                <Input 
                  id="kelas" 
                  value={formData?.kelas || ''} 
                  onChange={e => setFormData({...formData, kelas: e.target.value})}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="rataRata">Nilai Rata-rata</Label>
                <Input 
                  id="rataRata" 
                  type="number"
                  step="0.01"
                  value={formData?.rataRata || ''} 
                  onChange={e => setFormData({...formData, rataRata: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="tanggalLulus">Tanggal Lulus</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !formData?.tanggalLulus && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData?.tanggalLulus ? format(new Date(formData.tanggalLulus), "PPP", { locale: id }) : <span>Pilih Tanggal</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      captionLayout="dropdown-buttons"
                      fromYear={2000}
                      toYear={new Date().getFullYear() + 5}
                      classNames={{ caption_label: "hidden" }}
                      selected={formData?.tanggalLulus ? new Date(formData.tanggalLulus) : undefined}
                      onSelect={(date) => {
                        if (date) {
                           // Set as YYYY-MM-DD
                           const dateStr = format(date, "yyyy-MM-dd");
                           setFormData({...formData, tanggalLulus: dateStr});
                        } else {
                           setFormData({...formData, tanggalLulus: ''});
                        }
                      }}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Status Kelulusan</Label>
                <select 
                  id="status"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={formData?.status || 'Lulus'} 
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option value="Lulus">Lulus</option>
                  <option value="Tidak Lulus">Tidak Lulus</option>
                  <option value="Ditunda">Ditunda</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button variant="outline" type="button" onClick={() => setShowModal(false)} disabled={saving}>
              Batal
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Menyimpan...' : 'Simpan Data'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Modal Konfirmasi Hapus */}
      <Modal
        isOpen={!!deleteData}
        onClose={() => setDeleteData(null)}
        title="Konfirmasi Hapus"
        description="Tindakan ini tidak dapat dibatalkan."
      >
        <div className="py-4">
          Apakah Anda yakin ingin menghapus data siswa <strong>{deleteData?.nama}</strong> (NISN: {deleteData?.nisn})?
        </div>
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => setDeleteData(null)} disabled={isDeleting}>Batal</Button>
          <Button variant="destructive" onClick={executeDelete} disabled={isDeleting}>
            {isDeleting ? (
              <span className="flex items-center">
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Menghapus...
              </span>
            ) : (
              'Hapus Data'
            )}
          </Button>
        </div>
      </Modal>

      {/* Modal Alert (Success/Error) */}
      <Modal
        isOpen={alertInfo.isOpen}
        onClose={() => setAlertInfo({ ...alertInfo, isOpen: false })}
        title={alertInfo.title}
      >
        <div className="py-4 text-center">
          <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${alertInfo.type === 'success' ? 'bg-green-100' : 'bg-red-100'} mb-4`}>
            {alertInfo.type === 'success' ? (
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            ) : (
              <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{alertInfo.message}</p>
        </div>
        <div className="flex justify-center pt-2">
          <Button onClick={() => setAlertInfo({ ...alertInfo, isOpen: false })}>Tutup</Button>
        </div>
      </Modal>
    </div>
  );
}
