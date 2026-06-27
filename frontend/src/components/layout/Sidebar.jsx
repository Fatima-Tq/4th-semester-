import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  ShieldCheck,
  LayoutDashboard, 
  Calendar, 
  Users, 
  Stethoscope, 
  Building2, 
  Clock, 
  CreditCard, 
  Package, 
  ChevronRight
} from 'lucide-react';
import { cn } from "../../lib/utils";
import useAuthStore from '../../store/authStore';

// Admin-only roles that can see all menu items
const adminRoles = ['super_admin', 'hospital_admin', 'admin'];

const navItems = [
  { icon: ShieldCheck, label: 'Admin Panel', path: '/admin', adminOnly: true },
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Calendar, label: 'Appointments', path: '/appointments' },
  { icon: Users, label: 'Patients', path: '/patients' },
  { icon: Stethoscope, label: 'Doctors', path: '/doctors' },
  { icon: Building2, label: 'Departments', path: '/departments' },
  { icon: Clock, label: "Doctors' Schedule", path: '/schedule' },
  { icon: CreditCard, label: 'Payments', path: '/payments' },
  { icon: Package, label: 'Inventory', path: '/inventory', adminOnly: true },
];

export default function Sidebar() {
  const { user } = useAuthStore();
  const userRole = user?.role?.name || user?.role || '';
  const isAdmin = adminRoles.includes(userRole);

  // Filter nav items based on user role
  const filteredNavItems = navItems.filter(item => {
    if (item.adminOnly && !isAdmin) return false;
    return true;
  });

  // Display role name
  const displayRole = isAdmin ? 'Hospital Admin' : userRole === 'doctor' ? 'Doctor' : userRole || 'User';

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">M</div>
        <h1 className="text-xl font-bold text-slate-800">Med<span className="text-primary">Core</span></h1>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {filteredNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 transition-all duration-200 group relative",
              isActive ? "bg-primary/10 text-primary font-semibold" : "hover:bg-slate-50"
            )}
          >
            <item.icon className={cn("w-5 h-5", "group-hover:scale-110 transition-transform")} />
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                {item.badge}
              </span>
            )}
            {/* Active Indicator */}
            <div className={cn(
              "absolute left-0 w-1 h-6 bg-primary rounded-r-full transition-all duration-300 opacity-0",
              "group-active:opacity-100"
            )} />
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 rounded-2xl p-4">
          <p className="text-xs text-slate-500 mb-1">Signed in as</p>
          <p className="text-sm font-semibold text-slate-800">{displayRole}</p>
        </div>
      </div>
    </aside>
  );
}
