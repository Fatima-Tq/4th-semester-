import React from 'react';
import { 
  ShieldCheck, 
  Users, 
  Stethoscope, 
  TrendingUp, 
  Activity,
  ArrowRight,
  Plus
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminPanel() {
  const adminStats = [
    { label: 'Active Doctors', value: '12', icon: Stethoscope, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Active Nurses', value: '28', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Hospital Efficiency', value: '94%', icon: Activity, color: 'text-teal-600', bg: 'bg-teal-50' },
    { label: 'Monthly Growth', value: '+12%', icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Admin Command Center</h1>
          <p className="text-slate-500">Manage hospital staff and monitor performance analytics</p>
        </div>
        <div className="flex gap-4">
          <Link to="/doctors" className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all">
            <Plus className="w-5 h-5" />
            Register Staff
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {adminStats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className={`w-12 h-12 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-slate-400 text-xs font-bold uppercase mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Staff Management Card */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Staff Management</h3>
              <p className="text-sm text-slate-500">Add, edit, and manage hospital roles</p>
            </div>
          </div>
          <div className="space-y-4">
            <Link to="/doctors" className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group-hover:bg-blue-50 transition-colors">
              <div className="flex items-center gap-3">
                <Stethoscope className="w-5 h-5 text-blue-600" />
                <span className="font-bold text-slate-700">Doctors Directory</span>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600" />
            </Link>
            <Link to="/schedule" className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl group-hover:bg-emerald-50 transition-colors">
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-emerald-600" />
                <span className="font-bold text-slate-700">Nursing & Staff Schedules</span>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600" />
            </Link>
          </div>
        </div>

        {/* Analytics Summary Card */}
        <div className="bg-slate-900 p-8 rounded-3xl shadow-xl relative overflow-hidden">
          <div className="relative z-10 text-white">
            <h3 className="text-xl font-bold mb-2">Hospital Analytics</h3>
            <p className="text-slate-400 text-sm mb-8">Summary of monthly performance and revenue</p>
            
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Monthly Target</span>
                  <span className="font-bold">85%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-primary w-[85%] h-full rounded-full"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-400">Patient Satisfaction</span>
                  <span className="font-bold">92%</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-teal-500 w-[92%] h-full rounded-full"></div>
                </div>
              </div>
            </div>

            <Link to="/dashboard" className="mt-8 inline-flex items-center gap-2 text-primary font-bold hover:text-white transition-colors">
              View Detailed Analytics <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <Activity className="absolute -right-12 -bottom-12 w-64 h-64 text-primary opacity-10" />
        </div>
      </div>
    </div>
  );
}
