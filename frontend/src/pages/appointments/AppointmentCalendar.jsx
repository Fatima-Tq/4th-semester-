import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Clock, 
  User, 
  MapPin,
  X,
  Loader2
} from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import useAuthStore from '../../store/authStore';

const timeSlots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

export default function AppointmentCalendar() {
  const { user } = useAuthStore();
  const isAdmin = user?.role === 'super_admin' || user?.role === 'hospital_admin';
  
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [formData, setFormData] = React.useState({
    patient_id: '',
    doctor_id: '',
    appointment_date: '',
    appointment_time: '09:00',
    type: 'Consultation'
  });

  const queryClient = useQueryClient();

  // Fetch appointments
  const { data: apptsData, isLoading: isApptsLoading } = useQuery({
    queryKey: ['appointments'],
    queryFn: () => api.get('/appointments')
  });

  const appointments = apptsData?.data?.appointments || [];

  // Fetch doctors for admin selection
  const { data: doctorsData } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => api.get('/doctors'),
    enabled: isAdmin && isModalOpen
  });

  const doctors = doctorsData?.data?.doctors || [];

  const bookMutation = useMutation({
    mutationFn: (newApp) => {
      const payload = {
        ...newApp,
        time_slot: newApp.appointment_time
      };
      return api.post('/appointments', payload);
    },
    onSuccess: () => {
      alert('✅ Appointment booked successfully!');
      setIsModalOpen(false);
      queryClient.invalidateQueries(['appointments']);
    },
    onError: (err) => {
      alert('❌ Error: ' + (err.response?.data?.message || err.message));
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    bookMutation.mutate(formData);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Appointments</h1>
          <p className="text-slate-500">Schedule and manage patient visits</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
          >
            <Plus className="w-5 h-5" />
            Book Now
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-xl font-bold text-slate-800">Book Appointment</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Patient ID (UUID)</label>
                  <input 
                    type="text" required 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Enter Patient ID"
                    value={formData.patient_id}
                    onChange={(e) => setFormData({...formData, patient_id: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Date</label>
                  <input 
                    type="date" required 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                    value={formData.appointment_date}
                    onChange={(e) => setFormData({...formData, appointment_date: e.target.value})}
                  />
                </div>
                {isAdmin && (
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Doctor</label>
                    <select 
                      required
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                      value={formData.doctor_id}
                      onChange={(e) => setFormData({...formData, doctor_id: e.target.value})}
                    >
                      <option value="">Select Doctor</option>
                      {doctors.map(doc => (
                        <option key={doc.id} value={doc.id}>
                          {doc.user?.email || 'Unknown'} ({doc.specialization})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Time</label>
                    <select 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                      value={formData.appointment_time}
                      onChange={(e) => setFormData({...formData, appointment_time: e.target.value})}
                    >
                      {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Type</label>
                    <select 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option value="Consultation">Consultation</option>
                      <option value="Checkup">Checkup</option>
                    </select>
                  </div>
                </div>
              </div>
              <button 
                type="submit" 
                disabled={bookMutation.isLoading}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg hover:bg-primary-dark transition-all"
              >
                {bookMutation.isLoading ? 'Booking...' : 'Confirm Appointment'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">Appointment Schedule</h2>
        </div>
        <div className="p-6">
          {isApptsLoading ? (
            <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 text-primary animate-spin" /></div>
          ) : appointments.length === 0 ? (
            <div className="text-center py-20 text-slate-400 italic">No appointments found.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appointments.map(app => (
                <div key={app.id} className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm text-primary">
                      <Clock className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase">
                      {app.type}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-1">{app.patient?.user?.email?.split('@')[0] || 'Patient'}</h4>
                  <p className="text-xs text-slate-500 mb-4">{new Date(app.appointment_date).toLocaleDateString()} at {app.time_slot}</p>
                  <div className="pt-4 border-t border-slate-100 flex items-center gap-2">
                    <User className="w-4 h-4 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">Dr. {app.doctor?.user?.email?.split('@')[0] || 'Unknown'}</span>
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
