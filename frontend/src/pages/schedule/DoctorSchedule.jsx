import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Clock, 
  User as UserIcon, 
  Calendar, 
  MapPin, 
  MoreVertical, 
  Plus, 
  CheckCircle2,
  AlertCircle,
  X,
  Loader2
} from 'lucide-react';
import api from '../../lib/api';

export default function DoctorSchedule() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    doctor_id: '',
    day_of_week: 'Monday',
    start_time: '09:00',
    end_time: '17:00'
  });

  const queryClient = useQueryClient();

  // Fetch shifts
  const { data: shiftsData, isLoading: shiftsLoading } = useQuery({
    queryKey: ['shifts'],
    queryFn: () => api.get('/shifts')
  });

  // Fetch doctors for assignment
  const { data: doctorsData } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => api.get('/doctors'),
    enabled: isModalOpen
  });

  const shifts = shiftsData?.data?.shifts || [];
  const doctors = doctorsData?.data?.doctors || [];

  // Add shift mutation
  const addMutation = useMutation({
    mutationFn: (newShift) => api.post('/shifts', newShift),
    onSuccess: () => {
      alert('✅ Shift assigned successfully!');
      setIsModalOpen(false);
      queryClient.invalidateQueries(['shifts']);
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
          <h1 className="text-3xl font-bold text-slate-800">Doctors' Schedule</h1>
          <p className="text-slate-500">Real-time tracking of staff availability and shift cycles</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
        >
          <Calendar className="w-5 h-5" />
          Manage Shifts
        </button>
      </div>

      {/* Manage Shifts Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-primary/5">
              <h3 className="text-xl font-bold text-slate-800">Assign New Shift</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Select Doctor</label>
                  <select 
                    required
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.doctor_id}
                    onChange={(e) => setFormData({...formData, doctor_id: e.target.value})}
                  >
                    <option value="">Choose a Doctor</option>
                    {doctors.map(doc => (
                      <option key={doc.id} value={doc.id}>{doc.user?.email} ({doc.specialization})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Day of Week</label>
                  <select 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.day_of_week}
                    onChange={(e) => setFormData({...formData, day_of_week: e.target.value})}
                  >
                    {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Start Time</label>
                    <input 
                      type="time" required
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.start_time}
                      onChange={(e) => setFormData({...formData, start_time: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">End Time</label>
                    <input 
                      type="time" required
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.end_time}
                      onChange={(e) => setFormData({...formData, end_time: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-slate-50 text-slate-500 font-bold rounded-2xl">Cancel</button>
                <button 
                  type="submit" 
                  disabled={addMutation.isLoading}
                  className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  {addMutation.isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Assign Shift'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2.5 rounded-xl border border-slate-100 text-primary"><Clock className="w-5 h-5" /></div>
            <h3 className="font-bold text-slate-800">Current Session Timeline</h3>
          </div>
          <p className="text-sm font-bold text-primary bg-primary/5 px-4 py-2 rounded-xl border border-primary/10">
            {new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        <div className="relative p-8">
          {shiftsLoading ? (
            <div className="flex justify-center p-8"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>
          ) : shifts.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <Calendar className="w-8 h-8" />
              </div>
              <p className="text-slate-500 font-medium">No shifts assigned for today.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {shifts.map((shift, i) => (
                <div key={shift.id} className="relative flex gap-12 group">
                  <div className="w-12 pt-2 text-right">
                    <p className="text-xs font-extrabold text-slate-400 group-hover:text-primary transition-colors">{shift.start_time.slice(0, 5)}</p>
                  </div>
                  <div className="absolute left-9 top-3 w-3 h-3 rounded-full border-2 border-white z-10 bg-primary"></div>
                  <div className="flex-1 bg-white border border-slate-100 p-6 rounded-2xl hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                        <UserIcon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800">{shift.doctor?.user?.email?.split('@')[0] || 'Unknown'}</h4>
                        <p className="text-xs text-slate-400 font-medium">{shift.doctor?.specialization} • {shift.day_of_week}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-8">
                      <div className="flex flex-col items-end">
                        <span className="px-3 py-1 rounded-lg text-[10px] font-bold mb-1 bg-primary/10 text-primary uppercase">
                          {shift.start_time.slice(0, 5)} - {shift.end_time.slice(0, 5)}
                        </span>
                        <p className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Assigned
                        </p>
                      </div>
                      <button className="p-2 text-slate-300 hover:text-slate-500"><MoreVertical className="w-5 h-5" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
