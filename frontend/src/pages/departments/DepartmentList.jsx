import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Building2, 
  Users, 
  UserCircle, 
  MoreVertical, 
  MapPin, 
  Plus, 
  ArrowRight,
  X,
  Loader2
} from 'lucide-react';
import api from '../../lib/api';

export default function DepartmentList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'Active'
  });

  const queryClient = useQueryClient();

  // Fetch departments
  const { data: deptsData, isLoading } = useQuery({
    queryKey: ['departments'],
    queryFn: () => api.get('/departments')
  });

  const departments = deptsData?.data?.departments || [];

  // Add department mutation
  const addMutation = useMutation({
    mutationFn: (newDept) => api.post('/departments', newDept),
    onSuccess: () => {
      alert('✅ Department added successfully!');
      setIsModalOpen(false);
      setFormData({ name: '', description: '', status: 'Active' });
      queryClient.invalidateQueries(['departments']);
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
          <h1 className="text-3xl font-bold text-slate-800">Departments</h1>
          <p className="text-slate-500">Manage hospital wards and specialized departments</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Department
        </button>
      </div>

      {/* Add Department Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-primary/5">
              <h3 className="text-xl font-bold text-slate-800">Add New Department</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Department Name</label>
                  <input 
                    type="text" required 
                    placeholder="e.g. Cardiology"
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
                  <textarea 
                    rows="3"
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="Brief description of the department..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-slate-50 text-slate-500 font-bold rounded-2xl">Cancel</button>
                <button 
                  type="submit" 
                  disabled={addMutation.isLoading}
                  className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  {addMutation.isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Department'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isLoading ? (
        <div className="flex justify-center p-12"><Loader2 className="w-12 h-12 text-primary animate-spin" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                    <Building2 className="w-8 h-8" />
                  </div>
                  <button className="text-slate-300 hover:text-slate-500 transition-colors"><MoreVertical className="w-5 h-5" /></button>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-800 mb-2">{dept.name}</h3>
                <p className="text-sm text-slate-500 mb-6">{dept.description || 'No description provided'}</p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Status</p>
                    <p className={`text-sm font-bold ${dept.status === 'Active' ? 'text-teal-600' : 'text-rose-600'}`}>{dept.status}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-xl">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Created</p>
                    <p className="text-sm font-bold text-slate-800">{new Date(dept.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>

                <button className="flex items-center gap-2 text-primary font-bold text-sm group-hover:gap-3 transition-all">
                  View Detailed Report <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
