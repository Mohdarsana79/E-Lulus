import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './pages/Welcome';
import PublicPage from './pages/PublicPage';
import AdminLogin from './pages/AdminLogin';
import AdminLayout from './pages/AdminLayout';
import DashboardView from './pages/DashboardView';
import DataSiswaView from './pages/DataSiswaView';

function App() {
  // Simple state for admin authentication
  const [adminPassword, setAdminPassword] = useState(
    localStorage.getItem('adminPassword') || ''
  );

  const handleLogin = (password) => {
    localStorage.setItem('adminPassword', password);
    setAdminPassword(password);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminPassword');
    setAdminPassword('');
  };

  return (
    <Router>
      <Routes>
        {/* Halaman Landing (Welcome) */}
        <Route path="/" element={<Welcome />} />
        
        {/* Halaman Cek Kelulusan */}
        <Route path="/cek" element={<PublicPage />} />
        
        {/* Halaman Admin Login */}
        <Route 
          path="/admin/login" 
          element={
            adminPassword ? <Navigate to="/admin/dashboard" replace /> : <AdminLogin onLogin={handleLogin} />
          } 
        />
        
        {/* Route Index Admin (Redirect ke dashboard jika login, atau ke login jika belum) */}
        <Route 
          path="/admin" 
          element={<Navigate to={adminPassword ? "/admin/dashboard" : "/admin/login"} replace />} 
        />
        
        {/* Halaman Admin Layout & Nested Routes */}
        <Route 
          element={
            adminPassword ? <AdminLayout onLogout={handleLogout} /> : <Navigate to="/admin/login" replace />
          } 
        >
          <Route path="/admin/dashboard" element={<DashboardView adminPassword={adminPassword} />} />
          <Route path="/admin/students" element={<DataSiswaView adminPassword={adminPassword} />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
