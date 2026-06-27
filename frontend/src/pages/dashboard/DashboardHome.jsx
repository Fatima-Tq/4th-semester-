import React from 'react';
import { 
  Users, 
  Calendar, 
  Clock, 
  Activity, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';

const patientData = [
  { day: 'Mon', child: 4, adult: 12, elderly: 5 },
  { day: 'Tue', child: 3, adult: 15, elderly: 2 },
  { day: 'Wed', child: 2, adult: 20, elderly: 6 },
  { day: 'Thu', child: 5, adult: 14, elderly: 4 },
  { day: 'Fri', child: 3, adult: 18, elderly: 8 },
  { day: 'Sat', child: 6, adult: 10, elderly: 3 },
  { day: 'Sun', child: 4, adult: 8, elderly: 2 },
];

export default function DashboardHome() {
  const { data: patientsData } = useQuery({ queryKey: ['patients-count'], queryFn: () => api.get('/patients'), retry: false });
  const { data: apptsData } = useQuery({ queryKey: ['appointments-count'], queryFn: () => api.get('/appointments'), retry: false });
  const { data: invoicesData } = useQuery({ queryKey: ['invoices-count'], queryFn: () => api.get('/invoices'), retry: false });
  const { data: inventoryData } = useQuery({ queryKey: ['inventory-count'], queryFn: () => api.get('/inventory'), retry: false });

  const stats = [
    { label: 'Total Invoices', value: invoicesData?.data?.invoices?.length || 0, change: 'Real-time', positive: true, icon: TrendingUp, color: 'text-teal-600', bg: 'bg-teal-50' },
    { label: 'Total Patients', value: patientsData?.data?.patients?.length || 0, change: 'Real-time', positive: true, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Appointments', value: apptsData?.data?.appointments?.length || 0, change: 'Real-time', positive: true, icon: Calendar, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Inventory Items', value: inventoryData?.data?.inventory?.length || 0, change: 'Real-time', positive: true, icon: Activity, color: 'text-teal-600', bg: 'bg-teal-50' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-slate-500">Welcome to MedCore Health Management Overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <p className="text-slate-500 text-sm font-medium mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Patient Overview</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="child" fill="#0d9488" radius={[4, 4, 0, 0]} barSize={8} />
                <Bar dataKey="adult" fill="#059669" radius={[4, 4, 0, 0]} barSize={8} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Revenue Growth</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={patientData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="adult" stroke="#0d9488" fill="#0d9488" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
