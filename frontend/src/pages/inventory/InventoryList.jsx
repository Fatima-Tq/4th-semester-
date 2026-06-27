import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  Package, 
  AlertTriangle, 
  Plus, 
  Search, 
  Filter, 
  ArrowRightLeft,
  Truck,
  X,
  Loader2
} from 'lucide-react';
import api from '../../lib/api';

export default function InventoryList() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Medicine',
    stock: 0,
    min_level: 10,
    unit: 'Units'
  });

  const queryClient = useQueryClient();

  // Fetch inventory
  const { data: invData, isLoading } = useQuery({
    queryKey: ['inventory'],
    queryFn: () => api.get('/inventory')
  });

  const inventory = invData?.data?.inventory || [];

  // Add item mutation
  const addMutation = useMutation({
    mutationFn: (newItem) => api.post('/inventory', newItem),
    onSuccess: () => {
      alert('✅ Item added successfully!');
      setIsModalOpen(false);
      setFormData({ name: '', category: 'Medicine', stock: 0, min_level: 10, unit: 'Units' });
      queryClient.invalidateQueries(['inventory']);
    },
    onError: (err) => alert('❌ Error: ' + (err.response?.data?.message || err.message))
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addMutation.mutate(formData);
  };

  const lowStockItems = inventory.filter(i => i.stock <= i.min_level).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Inventory Management</h1>
          <p className="text-slate-500">Track medical supplies, medicines, and stock levels</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-all">
            <Truck className="w-5 h-5" />
            Suppliers
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Item
          </button>
        </div>
      </div>

      {/* Add Item Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between bg-primary/5">
              <h3 className="text-xl font-bold text-slate-800">Add New Inventory Item</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white rounded-xl text-slate-400 transition-all"><X className="w-5 h-5" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Item Name</label>
                  <input 
                    type="text" required 
                    placeholder="e.g. Paracetamol 500mg"
                    className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                    <select 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      <option value="Medicine">Medicine</option>
                      <option value="Supplies">Supplies</option>
                      <option value="Equipment">Equipment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Unit</label>
                    <input 
                      type="text" required 
                      placeholder="e.g. Tablets"
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.unit}
                      onChange={(e) => setFormData({...formData, unit: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Initial Stock</label>
                    <input 
                      type="number" required 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Min Level (Alert)</label>
                    <input 
                      type="number" required 
                      className="w-full bg-slate-50 border-none rounded-xl py-3.5 px-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.min_level}
                      onChange={(e) => setFormData({...formData, min_level: e.target.value})}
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
                  {addMutation.isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Add to Inventory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-primary/10 text-primary rounded-xl"><Package className="w-6 h-6" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Items</p>
            <p className="text-2xl font-bold text-slate-800">{inventory.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-rose-50 text-rose-500 rounded-xl"><AlertTriangle className="w-6 h-6" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Low Stock</p>
            <p className="text-2xl font-bold text-slate-800">{lowStockItems}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-amber-50 text-amber-500 rounded-xl"><ArrowRightLeft className="w-6 h-6" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Stock</p>
            <p className="text-2xl font-bold text-slate-800">{inventory.reduce((sum, i) => sum + parseInt(i.stock), 0)}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="p-4 bg-teal-50 text-teal-500 rounded-xl"><Package className="w-6 h-6" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Categories</p>
            <p className="text-2xl font-bold text-slate-800">{new Set(inventory.map(i => i.category)).size}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-bold text-slate-800">Stock Inventory</h3>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input type="text" placeholder="Search inventory..." className="bg-slate-50 border-none rounded-xl py-2.5 pl-10 pr-4 text-xs outline-none w-64" />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 rounded-xl text-xs font-bold text-slate-500 hover:text-primary transition-all">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Item Name</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Category</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Current Stock</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Min Level</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr><td colSpan="6" className="text-center py-8"><Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" /></td></tr>
              ) : inventory.length === 0 ? (
                <tr><td colSpan="6" className="text-center py-8 text-slate-400">No items in inventory.</td></tr>
              ) : inventory.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-bold text-slate-800">{item.name}</p>
                    <p className="text-[10px] text-slate-400">{item.unit}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 font-medium">{item.category}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">{item.stock}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{item.min_level}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold ${
                      item.stock <= 0 ? 'bg-rose-50 text-rose-600' :
                      item.stock <= item.min_level ? 'bg-amber-50 text-amber-600' :
                      'bg-teal-50 text-teal-600'
                    }`}>
                      {item.stock <= 0 ? 'Out of Stock' : item.stock <= item.min_level ? 'Low Stock' : 'In Stock'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-primary font-bold text-[10px] hover:underline">Update Stock</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
