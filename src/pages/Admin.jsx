import { useState, useMemo } from 'react';
import { useData } from '../hooks/useData';
import { 
  Users, Package, CheckCircle, Clock, Search, 
  Filter, RotateCcw, Edit, Eye, Trash2, 
  Map as MapIcon, Zap, Radio, Bell
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Admin = () => {
  const { items, updateItemStatus, updateItemDetails, deleteItem, resolveClaim } = useData();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [status, setStatus] = useState('all');
  
  // Modals
  const [editingItem, setEditingItem] = useState(null);
  const [reviewingItem, setReviewingItem] = useState(null);

  // Stats calculation
  const stats = useMemo(() => ({
    total: items.length,
    active: items.filter(i => i.status === 'active').length,
    matched: items.filter(i => i.status === 'matched').length,
    claims: items.reduce((acc, i) => acc + (i.claims?.length || 0), 0)
  }), [items]);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.id.toLowerCase().includes(search.toLowerCase());
      const matchType = type === 'all' || item.type === type;
      const matchStatus = status === 'all' || item.status === status;
      return matchSearch && matchType && matchStatus;
    });
  }, [items, search, type, status]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-secondary">Admin Dashboard</h1>
          <p className="text-secondary opacity-60">Monitor and manage campus findings.</p>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-outline py-2 px-4 text-sm font-bold flex items-center gap-2">
            <Bell className="w-4 h-4" /> Broadcast Alert
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <StatCard icon={Package} label="Total Listings" value={stats.total} color="bg-blue-500" />
        <StatCard icon={Clock} label="Active Assets" value={stats.active} color="bg-amber-500" />
        <StatCard icon={CheckCircle} label="Items Matched" value={stats.matched} color="bg-green-500" />
        <StatCard icon={Users} label="Pending Claims" value={stats.claims} color="bg-purple-500" />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Manage Listings Table Section */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-surface rounded-2xl shadow-lg border border-border overflow-hidden">
            <div className="p-6 border-b border-border flex flex-col md:flex-row justify-between items-center gap-4">
              <h2 className="text-xl font-bold text-secondary flex items-center gap-2">
                <List className="w-5 h-5 text-primary" /> Manage Listings
              </h2>
              {/* Horizontal Filter Bar - EXACTLY AS REQUESTED PREVIOUSLY */}
              <div className="flex flex-wrap gap-2 items-center">
                <div className="relative min-w-[180px]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-secondary opacity-40" />
                  <input 
                    type="text" 
                    placeholder="Search name/ID..." 
                    className="form-control py-1.5 pl-9 text-xs"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <select className="form-control py-1.5 px-3 text-xs w-32" value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="all">Any Type</option>
                  <option value="lost">Lost</option>
                  <option value="found">Found</option>
                </select>
                <select className="form-control py-1.5 px-3 text-xs w-32" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="all">Any Status</option>
                  <option value="active">Active</option>
                  <option value="matched">Matched</option>
                </select>
                <button 
                  onClick={() => {setSearch(''); setType('all'); setStatus('all');}} 
                  className="p-2 text-secondary hover:text-primary transition-colors"
                  title="Reset Filters"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-background text-secondary text-[10px] font-black uppercase tracking-widest border-b border-border">
                    <th className="px-6 py-4">ID</th>
                    <th className="px-6 py-4">Item Name</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredItems.map(item => (
                    <tr key={item.id} className="hover:bg-orange-50/30 transition-colors group">
                      <td className="px-6 py-4 font-mono text-[10px] text-secondary opacity-50">{item.id}</td>
                      <td className="px-6 py-4 font-bold text-secondary text-sm">{item.name}</td>
                      <td className="px-6 py-4 text-xs text-secondary opacity-70">{item.category}</td>
                      <td className="px-6 py-4 text-xs text-secondary opacity-70">{item.date}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-tight ${
                          item.status === 'active' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button 
                            onClick={() => setReviewingItem(item)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Review Claims"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => setEditingItem(item)}
                            className="p-1.5 text-amber-600 hover:bg-amber-50 rounded transition-colors"
                            title="Edit Item"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => deleteItem(item.id)}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                            title="Delete Item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Monitoring Panel */}
        <div className="space-y-6">
          <div className="bg-surface rounded-2xl shadow-lg border border-border p-6">
            <h3 className="text-lg font-bold text-secondary flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-primary" /> AI Match Monitoring
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-background rounded-xl border border-border border-l-4 border-l-primary">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-black text-primary uppercase">Active Scan</span>
                  <span className="text-[10px] font-bold text-secondary bg-surface px-2 py-0.5 rounded border border-border">98% Accuracy</span>
                </div>
                <p className="text-xs font-bold text-secondary mb-1">Potential Match Detected</p>
                <p className="text-[10px] text-secondary opacity-60">iPhone 13 (Lost) matched with Apple Smartphone (Found).</p>
                <button className="mt-3 text-[10px] font-black text-primary hover:underline transition-all">RESOLVE NOW &rarr;</button>
              </div>
              <div className="p-4 bg-background rounded-xl border border-border opacity-60">
                <p className="text-[10px] text-center italic py-2">No other active high-confidence matches...</p>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-2xl shadow-lg border border-border p-6 overflow-hidden">
             <h3 className="text-lg font-bold text-secondary flex items-center gap-2 mb-4">
              <MapIcon className="w-5 h-5 text-primary" /> Active Hotspots
            </h3>
            <div className="aspect-video bg-background rounded-xl flex items-center justify-center text-border">
               <Radio className="w-8 h-8 animate-pulse text-amber-500/30" />
            </div>
          </div>
        </div>
      </div>

      {/* Modals Rendering */}
      <AnimatePresence>
        {editingItem && (
          <Modal onClose={() => setEditingItem(null)} title="Edit Item Details">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-secondary mb-2">Item Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={editingItem.name} 
                  onChange={(e) => setEditingItem({...editingItem, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-secondary mb-2">Location</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={editingItem.location} 
                  onChange={(e) => setEditingItem({...editingItem, location: e.target.value})}
                />
              </div>
              <button 
                onClick={() => {updateItemDetails(editingItem.id, editingItem); setEditingItem(null);}}
                className="btn btn-primary w-full py-2"
              >
                Update Item
              </button>
            </div>
          </Modal>
        )}
        {reviewingItem && (
          <Modal onClose={() => setReviewingItem(null)} title="Review Claims">
             <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {reviewingItem.claims?.length > 0 ? reviewingItem.claims.map(claim => (
                  <div key={claim.id} className="p-4 bg-background rounded-xl border border-border">
                    <p className="text-sm font-bold text-secondary">{claim.userName}</p>
                    <p className="text-xs text-secondary opacity-70 mb-2">{claim.date}</p>
                    <p className="text-xs text-secondary leading-relaxed mb-4">{claim.message}</p>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {resolveClaim(reviewingItem.id, claim.id, 'approved'); setReviewingItem(null);}}
                        className="btn btn-primary py-1.5 px-3 text-[10px] flex-grow"
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => {resolveClaim(reviewingItem.id, claim.id, 'rejected'); setReviewingItem(null);}}
                        className="btn btn-outline py-1.5 px-3 text-[10px] border-danger text-danger hover:bg-danger hover:text-white"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )) : (
                  <p className="text-center py-8 text-secondary opacity-50 italic">No claims submitted for this item yet.</p>
                )}
             </div>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-surface p-6 rounded-2xl shadow-sm border border-border flex items-center gap-4 transition-all hover:shadow-md">
    <div className={`p-4 rounded-xl text-white ${color} shadow-lg shadow-current/20`}>
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <p className="text-xs font-bold text-secondary opacity-50 uppercase tracking-wider">{label}</p>
      <p className="text-2xl font-extrabold text-secondary">{value}</p>
    </div>
  </div>
);

const Modal = ({ children, onClose, title }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="absolute inset-0 bg-secondary/60 backdrop-blur-sm"
    />
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 20 }}
      className="relative w-full max-w-md bg-surface rounded-2xl p-8 shadow-2xl border border-border"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-secondary">{title}</h3>
        <button onClick={onClose} className="p-2 hover:bg-background rounded-full transition-colors">
          <X className="w-5 h-5" />
        </button>
      </div>
      {children}
    </motion.div>
  </div>
);

const List = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>;
const X = ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;

export default Admin;
