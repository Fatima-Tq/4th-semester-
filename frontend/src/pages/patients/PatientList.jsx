import React from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Users, 
  Calendar, 
  Droplet,
  X,
  Loader2
} from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../lib/api';
import { cn } from '../../lib/utils';

export default function PatientList() {
  const queryClient = useQueryClient();
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [formData, setFormData] = React.useState({
    email: '',
    password: '',
    blood_group: 'O+',
    gender: 'Male',
    date_of_birth: '',
    custom_id: ''
  });

  const { data, isLoading } = useQuery({
    queryKey: ['patients'],
    queryFn: () => api.get('/patients'),
  });

  const addPatientMutation = useMutation({
    mutationFn: (newPatient) => api.post('/patients', newPatient),
    onSuccess: () => {
      queryClient.invalidateQueries(['patients']);
      setIsModalOpen(false);
      setFormData({ 
        email: '', 
        password: '', 
        blood_group: 'O+', 
        gender: 'Male', 
        date_of_birth: '',
        custom_id: '' 
      });
      alert('✅ Patient registered successfully!');
    },
    onError: (error) => {
      alert('❌ Failed to add patient: ' + (error.message || 'Unknown error'));
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addPatientMutation.mutate(formData);
  };

  const [selectedPatient, setSelectedPatient] = React.useState(null);
  const [isEMRModalOpen, setIsEMRModalOpen] = React.useState(false);
  const [isAddEMRModalOpen, setIsAddEMRModalOpen] = React.useState(false);
  
  const [emrFormData, setEmrFormData] = React.useState({
    symptoms: '',
    diagnosis: '',
    prescription: '',
    notes: ''
  });

  const { data: emrData, isLoading: isEmrLoading } = useQuery({
    queryKey: ['emr', selectedPatient?.id],
    queryFn: () => api.get(`/emr/${selectedPatient?.id}`),
    enabled: !!selectedPatient && isEMRModalOpen
  });

  const addEMRMutation = useMutation({
    mutationFn: (newRecord) => {
      if (!selectedPatient) throw new Error('No patient selected');
      return api.post('/emr', { ...newRecord, patient_custom_id: selectedPatient.patient_id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['emr', selectedPatient?.id]);
      setIsAddEMRModalOpen(false);
      setEmrFormData({ symptoms: '', diagnosis: '', prescription: '', notes: '' });
      alert('✅ Medical record saved!');
    }
  });

  const handleAddEMR = (e) => {
    e.preventDefault();
    addEMRMutation.mutate(emrFormData);
  };

  const patients = data?.data?.patients || [];
  const records = emrData?.data?.records || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Patients</h1>
          <p className="text-slate-500">Manage and view all registered patients</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
        >
          <Plus className="w-5 h-5" />
          Add New Patient
        </button>
      </div>

      {/* EMR View Modal */}
      {isEMRModalOpen && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-primary/5">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Medical History: {selectedPatient.user?.email}</h3>
                <p className="text-sm text-slate-500">Patient ID: {selectedPatient.patient_id}</p>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsAddEMRModalOpen(true)}
                  className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-dark transition-all"
                >
                  + Add Record
                </button>
                <button onClick={() => setIsEMRModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all"><X className="w-5 h-5" /></button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {isEmrLoading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-10 h-10 text-primary animate-spin" /></div>
              ) : records.length === 0 ? (
                <div className="text-center py-20 text-slate-400 italic">No medical records found for this patient.</div>
              ) : (
                records.map(record => (
                  <div key={record.id} className="bg-slate-50 rounded-2xl p-6 border border-slate-100 space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="bg-white px-3 py-1 rounded-lg text-xs font-bold text-primary border border-primary/10">
                        {new Date(record.visit_date).toLocaleDateString()}
                      </span>
                      <span className="text-xs text-slate-400">Attended by: {record.doctor?.user?.email}</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Symptoms</h4>
                        <p className="text-slate-800 text-sm bg-white p-3 rounded-xl border border-slate-100">{record.symptoms}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Diagnosis</h4>
                        <p className="text-slate-800 text-sm bg-white p-3 rounded-xl border border-slate-100 font-bold">{record.diagnosis}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-500 uppercase mb-2">Prescription</h4>
                      <p className="text-primary text-sm bg-primary/5 p-4 rounded-xl border border-primary/10 font-medium italic">
                        {record.prescription || 'No prescription provided.'}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add EMR Record Modal */}
      {isAddEMRModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-800">New Medical Entry</h3>
              <button onClick={() => setIsAddEMRModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-xl text-slate-400"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleAddEMR} className="p-8 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Symptoms</label>
                <textarea 
                  required
                  className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 h-24 outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Describe patient symptoms..."
                  value={emrFormData.symptoms}
                  onChange={(e) => setEmrFormData({...emrFormData, symptoms: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Diagnosis</label>
                <input 
                  type="text"
                  required
                  className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Main diagnosis"
                  value={emrFormData.diagnosis}
                  onChange={(e) => setEmrFormData({...emrFormData, diagnosis: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Prescription</label>
                <textarea 
                  className="w-full bg-slate-50 border-none rounded-xl py-3 px-4 h-24 outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="Medicine name, dosage, timing..."
                  value={emrFormData.prescription}
                  onChange={(e) => setEmrFormData({...emrFormData, prescription: e.target.value})}
                />
              </div>
              <button 
                type="submit" 
                disabled={addEMRMutation.isLoading}
                className="w-full py-4 bg-primary text-white font-bold rounded-2xl shadow-lg hover:bg-primary-dark transition-all"
              >
                {addEMRMutation.isLoading ? 'Saving...' : 'Save Record'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Patient Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-primary/5">
              <h3 className="text-xl font-bold text-slate-800">Register New Patient</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="patient@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Custom Patient ID (Optional)</label>
                  <input 
                    type="text" 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="e.g. PAT-2024-001"
                    value={formData.custom_id}
                    onChange={(e) => setFormData({...formData, custom_id: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Blood Group</label>
                    <select 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.blood_group}
                      onChange={(e) => setFormData({...formData, blood_group: e.target.value})}
                    >
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => <option key={bg} value={bg}>{bg}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Gender</label>
                    <select 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.gender}
                      onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Date of Birth</label>
                  <input 
                    type="date" 
                    required 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.date_of_birth}
                    onChange={(e) => setFormData({...formData, date_of_birth: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 bg-slate-50 text-slate-500 font-bold rounded-2xl hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={addPatientMutation.isLoading}
                  className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center justify-center gap-2"
                >
                  {addPatientMutation.isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Register Patient'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Filters/Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by name, ID or email..." 
            className="w-full bg-white border border-slate-200 rounded-xl py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl text-slate-600 font-semibold hover:bg-slate-50 transition-all">
          <Filter className="w-5 h-5" />
          Filters
        </button>
      </div>

      {/* Patients Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Patient</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Age/Gender</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Blood Group</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {isLoading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-32"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-20"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-24"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-12"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-20"></div></td>
                    <td className="px-6 py-4"><div className="h-4 bg-slate-100 rounded w-8"></div></td>
                  </tr>
                ))
              ) : patients.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                        <Users className="w-8 h-8" />
                      </div>
                      <p>No patients found. Try adding a new one!</p>
                    </div>
                  </td>
                </tr>
              ) : (
                patients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-bold">
                          {patient.user?.email?.[0].toUpperCase() || 'P'}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{patient.user?.email}</p>
                          <p className="text-xs text-slate-400">patient@email.com</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-slate-600">
                      {patient.patient_id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        24 Yrs / {patient.gender}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-600 rounded-lg text-xs font-bold">
                        <Droplet className="w-3 h-3" />
                        {patient.blood_group}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-teal-50 text-teal-600 rounded-lg text-xs font-bold">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-400">
                      <button 
                        onClick={() => {
                          setSelectedPatient(patient);
                          setIsEMRModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-xs font-bold transition-all"
                      >
                         View Records
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
