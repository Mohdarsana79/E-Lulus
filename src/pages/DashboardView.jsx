import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { fetchApi } from '../utils/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Users, UserCheck, UserX } from 'lucide-react';

export default function DashboardView({ adminPassword }) {
  const [stats, setStats] = useState({ total: 0, lulus: 0, tidakLulus: 0, ditunda: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      setLoading(true);
      const res = await fetchApi('getAll', { password: adminPassword });
      if (res.success && res.data) {
        const data = res.data;
        const total = data.length;
        const lulus = data.filter(s => s.status.toLowerCase() === 'lulus').length;
        const tidakLulus = data.filter(s => s.status.toLowerCase() === 'tidak lulus').length;
        const ditunda = total - lulus - tidakLulus;
        
        setStats({ total, lulus, tidakLulus, ditunda });
      }
      setLoading(false);
    }
    
    if (adminPassword) loadStats();
  }, [adminPassword]);

  if (loading) return <div className="flex justify-center p-12"><div className="loader"></div></div>;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Ringkasan Kelulusan</h2>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Siswa</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Jumlah seluruh siswa terdaftar</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Lulus</CardTitle>
            <UserCheck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.lulus}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.lulus / stats.total) * 100) : 0}% dari total
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Tidak Lulus</CardTitle>
            <UserX className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.tidakLulus}</div>
            <p className="text-xs text-muted-foreground">
              {stats.total > 0 ? Math.round((stats.tidakLulus / stats.total) * 100) : 0}% dari total
            </p>
          </CardContent>
        </Card>
      </div>

      {stats.ditunda > 0 && (
        <Card className="border-yellow-200 bg-yellow-50/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-yellow-800">Status Ditunda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-800">{stats.ditunda} Siswa</div>
            <p className="text-xs text-yellow-700">Terdapat siswa yang status kelulusannya belum ditentukan.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
