import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Plus, 
  Search, 
  MoreVertical, 
  User, 
  Star,
  Clock,
  ExternalLink,
  X,
  Loader2,
  Eye,
  EyeOff
} from 'lucide-react';
import api from '../../lib/api';

export default function DoctorList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    specialization: '',
    license_number: '',
    consultation_fee: '50'
  });

  const queryClient = useQueryClient();

  const { data: doctorsData, isLoading } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => api.get('/doctors')
  });

  const doctors = doctorsData?.data?.doctors || [];

  const addMutation = useMutation({
    mutationFn: (newDoc) => api.post('/doctors', newDoc),
    onSuccess: () => {
      alert('✅ Doctor added successfully!');
      setIsModalOpen(false);
      setFormData({ email: '', password: '', specialization: '', license_number: '', consultation_fee: '50' });
      queryClient.invalidateQueries(['doctors']);
    },
    onError: (err) => alert('❌ Error: ' + (err.response?.data?.message || err.message))
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addMutation.mutate(formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Doctors</h1>
          <p className="text-slate-500">Manage hospital medical staff and availability</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add New Doctor
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">Add New Doctor</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" required 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} required 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 pl-4 pr-12 outline-none focus:ring-2 focus:ring-primary/20"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Specialization</label>
                    <input 
                      type="text" required 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                      value={formData.specialization}
                      onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">License #</label>
                    <input 
                      type="text" required 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                      value={formData.license_number}
                      onChange={(e) => setFormData({...formData, license_number: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <button 
                type="submit" 
                disabled={addMutation.isLoading}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg hover:bg-primary-dark transition-all"
              >
                {addMutation.isLoading ? 'Registering...' : 'Register Doctor'}
              </button>
            </form>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center p-12"><Loader2 className="w-12 h-12 text-primary animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <div key={doc.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
              <div className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-xl font-bold mb-4">
                  {doc.user?.email?.[0].toUpperCase() || 'D'}
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">{doc.user?.email?.split('@')[0] || 'Unknown Doctor'}</h3>
                <p className="text-sm text-slate-500 mb-4">{doc.specialization}</p>
                <div className="pt-4 border-t border-slate-50 flex justify-between">
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">Fee</p>
                    <p className="text-sm font-bold text-slate-700">${doc.consultation_fee}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold">License</p>
                    <p className="text-sm font-bold text-slate-700">{doc.license_number}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
