import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Filter, 
  Download,
  MoreHorizontal,
  Plus,
  X,
  Loader2
} from 'lucide-react';
import api from '../../lib/api';

export default function PaymentList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    patient_custom_id: '',
    amount: '',
    status: 'Pending',
    payment_method: 'Credit Card'
  });

  const queryClient = useQueryClient();

  // Fetch invoices
  const { data: invoicesData, isLoading } = useQuery({
    queryKey: ['invoices'],
    queryFn: () => api.get('/invoices')
  });

  const invoices = invoicesData?.data?.invoices || [];

  // Add invoice mutation
  const addMutation = useMutation({
    mutationFn: (newInv) => api.post('/invoices', newInv),
    onSuccess: () => {
      alert('✅ Invoice created successfully!');
      setIsModalOpen(false);
      setFormData({ patient_custom_id: '', amount: '', status: 'Pending', payment_method: 'Credit Card' });
      queryClient.invalidateQueries(['invoices']);
    },
    onError: (err) => alert('❌ Error: ' + (err.response?.data?.message || err.message))
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addMutation.mutate(formData);
  };

  const totalRevenue = invoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + parseFloat(i.amount), 0);
  const pendingRevenue = invoices.filter(i => i.status === 'Pending').reduce((sum, i) => sum + parseFloat(i.amount), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Payments & Billing</h1>
          <p className="text-slate-500">Track invoices, payments, and financial reports</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Download className="w-5 h-5" />
            Export
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
          >
            <Plus className="w-5 h-5" />
            Create Invoice
          </button>
        </div>
      </div>

      {/* Create Invoice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-primary/5">
              <h3 className="text-xl font-bold text-slate-800">Create New Invoice</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Patient ID (MC-PAT-...)</label>
                  <input 
                    type="text" required 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.patient_custom_id}
                    onChange={(e) => setFormData({...formData, patient_custom_id: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Amount ($)</label>
                    <input 
                      type="number" required 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Method</label>
                    <select 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.payment_method}
                      onChange={(e) => setFormData({...formData, payment_method: e.target.value})}
                    >
                      <option value="Credit Card">Credit Card</option>
                      <option value="Insurance">Insurance</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Initial Status</label>
                  <select 
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.status}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-4 bg-slate-50 text-slate-500 font-bold rounded-2xl">Cancel</button>
                <button 
                  type="submit" 
                  disabled={addMutation.isLoading}
                  className="flex-1 py-4 bg-primary text-white font-bold rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  {addMutation.isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Invoice'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Finance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-primary p-6 rounded-2xl text-white shadow-lg shadow-primary/20 relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-primary-light text-sm font-medium mb-1">Total Revenue</p>
            <h3 className="text-3xl font-bold mb-4">${totalRevenue.toLocaleString()}</h3>
            <div className="flex items-center gap-2 text-xs">
              <span className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-3 h-3" /> Real-time
              </span>
            </div>
          </div>
          <CreditCard className="absolute -right-8 -bottom-8 w-40 h-40 opacity-10 rotate-12" />
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-slate-400 text-sm font-medium mb-1">Pending Payments</p>
          <h3 className="text-3xl font-bold text-slate-800 mb-4">${pendingRevenue.toLocaleString()}</h3>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-rose-500 font-bold">Waiting for settlement</span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-slate-400 text-sm font-medium mb-1">Total Invoices</p>
          <h3 className="text-3xl font-bold text-slate-800 mb-4">{invoices.length}</h3>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-teal-500 font-bold">System total</span>
          </div>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Recent Invoices</h3>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Search..." className="bg-slate-50 border-none rounded-xl py-2 pl-10 pr-4 text-xs outline-none" />
            </div>
            <button className="p-2 bg-slate-50 rounded-xl text-slate-400 hover:text-primary transition-colors"><Filter className="w-4 h-4" /></button>
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50/50">
            <tr>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Invoice ID</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Patient</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Date</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Amount</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {isLoading ? (
              <tr><td colSpan="6" className="text-center py-8"><Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" /></td></tr>
            ) : invoices.length === 0 ? (
              <tr><td colSpan="6" className="text-center py-8 text-slate-400">No invoices found.</td></tr>
            ) : invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-slate-800">{inv.invoice_number}</td>
                <td className="px-6 py-4 text-sm text-slate-600 font-medium">{inv.patient?.user?.email?.split('@')[0] || 'Unknown'}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{new Date(inv.invoice_date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm font-bold text-slate-800">${parseFloat(inv.amount).toLocaleString()}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-bold ${
                    inv.status === 'Paid' ? 'bg-teal-50 text-teal-600' :
                    inv.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                    'bg-rose-50 text-rose-600'
                  }`}>
                    {inv.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-slate-300 hover:text-slate-600"><MoreHorizontal className="w-5 h-5" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
