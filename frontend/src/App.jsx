import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import DashboardLayout from './components/layout/DashboardLayout';
import LoginPage from './pages/auth/LoginPage';
import AdminPanel from './pages/admin/AdminPanel';
import DashboardHome from './pages/dashboard/DashboardHome';
import PatientList from './pages/patients/PatientList';
import DoctorList from './pages/doctors/DoctorList';
import AppointmentCalendar from './pages/appointments/AppointmentCalendar';
import DepartmentList from './pages/departments/DepartmentList';
import PaymentList from './pages/payments/PaymentList';
import InventoryList from './pages/inventory/InventoryList';
import DoctorSchedule from './pages/schedule/DoctorSchedule';
import useAuthStore from './store/authStore';

const queryClient = new QueryClient();

const adminRoles = ['super_admin', 'hospital_admin', 'admin'];

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Route that only allows admin roles, redirects others to /dashboard
const AdminRoute = ({ children }) => {
  const { user } = useAuthStore();
  const userRole = user?.role?.name || user?.role || '';
  const isAdmin = adminRoles.includes(userRole);
  return isAdmin ? children : <Navigate to="/dashboard" replace />;
};

// Redirect based on user role: admin goes to /admin, doctor goes to /dashboard
const RoleBasedRedirect = () => {
  const { user } = useAuthStore();
  const userRole = user?.role?.name || user?.role || '';
  const isAdmin = adminRoles.includes(userRole);
  return <Navigate to={isAdmin ? "/admin" : "/dashboard"} replace />;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<RoleBasedRedirect />} />
            <Route path="admin" element={<AdminRoute><AdminPanel /></AdminRoute>} />
            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="patients" element={<PatientList />} />
            <Route path="doctors" element={<DoctorList />} />
            <Route path="appointments" element={<AppointmentCalendar />} />
            <Route path="departments" element={<DepartmentList />} />
            <Route path="payments" element={<PaymentList />} />
            <Route path="inventory" element={<AdminRoute><InventoryList /></AdminRoute>} />
            <Route path="schedule" element={<DoctorSchedule />} />
          </Route>
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;

