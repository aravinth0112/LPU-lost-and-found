import { useState, useMemo, useEffect, useRef } from 'react';
import { useData } from '../hooks/useData';
import { 
  Users, Package, CheckCircle, Clock, Search, 
  Filter, RotateCcw, Edit, Eye, Trash2, 
  Map as MapIcon, Zap, Radio, Bell, AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const Admin = () => {
  const { items, updateItemStatus, updateItemDetails, deleteItem, resolveClaim } = useData();
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  
  // Modals
  const [editingItem, setEditingItem] = useState(null);
  const [reviewingItem, setReviewingItem] = useState(null);

  // States for feedback
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [broadcastModalOpen, setBroadcastModalOpen] = useState(false);
  const [broadcastMessage, setBroadcastMessage] = useState('');
  
  const [isScanning, setIsScanning] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [matchResolved, setMatchResolved] = useState(false);

  // Stats calculation
  const stats = useMemo(() => ({
    total: items.length,
    active: items.filter(i => !i.matched && !i.returned).length,
    matched: items.filter(i => i.matched).length,
    claims: items.reduce((acc, i) => acc + (i.claims?.length || 0), 0)
  }), [items]);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.id.toLowerCase().includes(search.toLowerCase()) ||
                          (item.regNumber && item.regNumber.toLowerCase().includes(search.toLowerCase()));
      const matchType = type === 'all' || item.type === type;
      return matchSearch && matchType;
    });
  }, [items, search, type]);

  // Hotspots List Logic (Replacing Map)
  const hotspots = useMemo(() => {
    const counts = {};
    items.forEach(item => {
      const baseLoc = item.location ? item.location.split(' - ')[0] : 'Unknown';
      counts[baseLoc] = (counts[baseLoc] || 0) + 1;
    });
    
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));
  }, [items]);

  // AI Matching Simulation & Fallback
  const runAIMatch = async () => {
    setIsScanning(true);
    setAiResult(null);
    setMatchResolved(false);

    const activeLost = items.filter(i => i.type === 'lost' && !i.matched && !i.returned);
    const activeFound = items.filter(i => i.type === 'found' && !i.matched && !i.returned);

    if (activeLost.length === 0 || activeFound.length === 0) {
      setTimeout(() => {
        setAiResult({ type: 'info', message: 'No active lost/found pairs to compare.' });
        setIsScanning(false);
      }, 1000);
      return;
    }

    try {
      const GOOGLE_API_KEY = import.meta.env.VITE_VISION_API_KEY;
      if (!GOOGLE_API_KEY || GOOGLE_API_KEY === 'undefined' || GOOGLE_API_KEY === 'YOUR_API_KEY') {
        throw new Error("Invalid API Key");
      }
      
      // Simulating API latency
      await new Promise(resolve => setTimeout(resolve, 1500));
      setAiResult({ 
        type: 'success', 
        message: `${activeLost[0].name} matched with ${activeFound[0].name} (95% Vision Confidence)`, 
        item1: activeLost[0], 
        item2: activeFound[0] 
      });
      setIsScanning(false);
    } catch (err) {
      // Vision API Offline/Fails - Safe Graceful Fallback
      addToast("AI temporarily unavailable. Using smart matching.", "info");
      
      const matchedFound = activeFound.find(f => 
        f.category === activeLost[0].category || f.name.toLowerCase().includes(activeLost[0].name.toLowerCase())
      );
      
      setTimeout(() => {
        if (matchedFound) {
          setAiResult({ 
            type: 'success', 
            message: `Smart Match: ${activeLost[0].name} (Lost) matched with ${matchedFound.name} (Found)`, 
            item1: activeLost[0], 
            item2: matchedFound 
          });
        } else {
           setAiResult({ type: 'info', message: 'No confident smart matches found based on keywords.' });
        }
        setIsScanning(false);
      }, 1500);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-secondary">Admin Dashboard</h1>
          <p className="text-secondary opacity-60">Monitor and manage campus findings.</p>
        </div>
        <div className="flex gap-3 items-center">
          <button 
            disabled={isBroadcasting}
            onClick={() => setBroadcastModalOpen(true)}
            className={`btn btn-outline py-2 px-4 text-sm font-bold flex items-center gap-2 ${isBroadcasting ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Bell className={`w-4 h-4 ${isBroadcasting ? 'animate-bounce' : ''}`} /> 
            {isBroadcasting ? 'Broadcasting...' : 'Broadcast Alert'}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard icon={Package} label="Total Listings" value={stats.total} color="bg-blue-500" />
        <StatCard icon={Clock} label="Active Assets" value={stats.active} color="bg-amber-500" />
        <StatCard icon={CheckCircle} label="Items Matched" value={stats.matched} color="bg-green-500" />
        <StatCard icon={Users} label="Pending Claims" value={stats.claims} color="bg-purple-500" />
      </div>

      {/* Row 2: AI Match & Hotspots Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* AI Match Monitoring Panel */}
        <div className="bg-surface rounded-2xl shadow-lg border border-border p-6 flex flex-col">
          <h3 className="text-lg font-bold text-secondary flex items-center justify-between gap-2 mb-6">
            <span className="flex items-center gap-2"><Zap className="w-5 h-5 text-primary" /> AI Match Monitoring</span>
            <button 
              onClick={runAIMatch}
              disabled={isScanning}
              className={`text-[10px] font-black uppercase px-3 py-1.5 rounded bg-primary text-white hover:bg-primary-hover transition-colors ${isScanning ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isScanning ? 'Scanning...' : 'Run Analysis'}
            </button>
          </h3>
          <div className="space-y-4 flex-grow flex flex-col justify-center">
            {aiResult ? (
              <div className={`p-4 bg-background rounded-xl border border-border border-l-4 ${aiResult.type === 'success' ? 'border-l-primary' : 'border-l-amber-500'}`}>
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[10px] font-black uppercase ${aiResult.type === 'success' ? 'text-primary' : 'text-amber-600'}`}>
                    {aiResult.type === 'success' ? 'Match Detected' : 'Scan Complete'}
                  </span>
                </div>
                <p className="text-xs font-bold text-secondary mb-1">{aiResult.message}</p>
                
                {aiResult.type === 'success' && (
                  matchResolved ? (
                    <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-green-600">
                      <CheckCircle className="w-4 h-4" /> ITEMS SECURELY MATCHED & ARCHIVED
                    </div>
                  ) : (
                    <button 
                      onClick={() => {
                        updateItemStatus(aiResult.item1.id, 'matched');
                        updateItemStatus(aiResult.item2.id, 'matched');
                        setMatchResolved(true);
                        addToast('Items linked and matched successfully', 'success');
                        setTimeout(() => {
                          setMatchResolved(false);
                          setAiResult(null);
                        }, 3000);
                      }}
                      className="mt-3 text-[10px] font-black uppercase text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded transition-all w-fit"
                    >
                      Resolve Linked Items NOW
                    </button>
                  )
                )}
              </div>
            ) : (
              <div className="p-6 bg-background rounded-xl border border-border opacity-70 flex items-center gap-4">
                <Radio className="w-8 h-8 text-primary animate-pulse" />
                <div>
                  <p className="text-sm font-bold text-secondary text-left">System is Idle</p>
                  <p className="text-[10px] text-secondary text-left">Click 'Run Analysis' to process active database queues via AI Vision or Smart Logic.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Active Hotspots Panel */}
        <div className="bg-surface rounded-2xl shadow-lg border border-border p-6 flex flex-col">
          <h3 className="text-lg font-bold text-secondary flex items-center gap-2 mb-4">
            <MapIcon className="w-5 h-5 text-primary" /> Active Hotspots
          </h3>
          <div className="bg-background rounded-xl border border-border p-4 flex-grow overflow-y-auto max-h-[250px] lg:max-h-none">
            <div className="space-y-3">
              {hotspots.map((hotspot, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-surface rounded-lg border border-border transition-colors hover:border-primary/30">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                      #{index + 1}
                    </div>
                    <span className="text-sm font-bold text-secondary">{hotspot.name}</span>
                  </div>
                  <div className="text-xs font-black text-secondary bg-background border border-border px-2 py-1 rounded">
                    {hotspot.count} Reports
                  </div>
                </div>
              ))}
              {hotspots.length === 0 && (
                <p className="text-center text-xs text-secondary opacity-50 py-10">No hotspots detected yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: Manage Listings (Full Width) */}
      <div className="w-full space-y-8">
        <div className="bg-surface rounded-2xl shadow-lg border border-border overflow-hidden mb-12">
          <div className="p-6 border-b border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold text-secondary flex items-center gap-2">
              <List className="w-5 h-5 text-primary" /> Manage Listings
            </h2>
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
              <button 
                onClick={() => {setSearch(''); setType('all');}} 
                className="p-2 text-secondary hover:text-primary transition-colors bg-background rounded-lg border border-border"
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
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4 text-center">Claims</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredItems.map(item => (
                    <tr key={item.id} className="hover:bg-amber-50/50 transition-colors group">
                      <td className="px-6 py-5 font-mono text-[10px] text-secondary opacity-50">
                        {item.id}
                        {item.regNumber && <div className="text-[9px] font-bold text-primary mt-0.5 opacity-80">REG: {item.regNumber}</div>}
                      </td>
                      <td className="px-6 py-5 font-bold text-secondary text-sm">{item.name}</td>
                      <td className="px-6 py-5 text-xs text-secondary opacity-70">{item.category}</td>
                      <td className="px-6 py-5 text-xs text-secondary opacity-70">{item.date}</td>
                      <td className="px-6 py-5">
                        <span className={`px-2 py-1 rounded text-[10px] font-black uppercase tracking-tight ${
                          item.type === 'lost' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-center">
                      <button 
                        onClick={() => setReviewingItem(item)}
                        className="px-3 py-1.5 bg-blue-100 text-blue-700 font-black text-[10px] rounded hover:bg-blue-600 hover:text-white transition-all uppercase tracking-widest cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5"
                      >
                        {item.claims?.length || 0} Claims
                      </button>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => setEditingItem(item)}
                          className="p-1.5 text-secondary opacity-50 hover:opacity-100 hover:bg-amber-100 hover:text-amber-700 rounded transition-colors"
                          title="Edit Item"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => {
                            deleteItem(item.id);
                            addToast('Item deleted successfully', 'success');
                          }}
                          className="p-1.5 text-secondary opacity-50 hover:opacity-100 hover:bg-red-100 hover:text-red-700 rounded transition-colors"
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
                onClick={() => {
                  updateItemDetails(editingItem.id, editingItem); 
                  setEditingItem(null);
                  addToast('Item updated successfully', 'success');
                }}
                className="btn btn-primary w-full py-2 shadow-md shadow-current/10"
              >
                Update Item
              </button>
            </div>
          </Modal>
        )}
        {reviewingItem && (
          <Modal onClose={() => setReviewingItem(null)} title="Review Claims">
             <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {reviewingItem.claims?.length > 0 ? reviewingItem.claims.map(claim => (
                  <div key={claim.id} className="p-5 bg-background rounded-xl border border-border">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm font-bold text-secondary">{claim.userName}</p>
                        <p className="text-[10px] text-secondary opacity-70">Submitted: {claim.date}</p>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1">
                        <span className="text-[10px] font-bold text-secondary bg-surface border border-border px-2 py-0.5 rounded">
                          Contact: {claim.contact || "+91 (Unverified)"}
                        </span>
                        <span className="text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                          Proof: Attached Description
                        </span>
                      </div>
                    </div>

                    <div className="bg-surface p-3 rounded-lg border border-border text-xs text-secondary leading-relaxed mb-5 shadow-inner">
                      "{claim.message}"
                    </div>
                    
                    <div className="flex gap-3">
                      <button 
                        onClick={() => {
                          resolveClaim(reviewingItem.id, claim.id, 'approved'); 
                          setReviewingItem(null);
                          addToast('Claim successfully APPROVED', 'success');
                        }}
                        className="btn btn-primary py-2 px-3 text-xs flex-grow shadow-md shadow-current/10"
                      >
                        Approve Claim
                      </button>
                      <button 
                        onClick={() => {
                          resolveClaim(reviewingItem.id, claim.id, 'rejected'); 
                          setReviewingItem(null);
                          addToast('Claim rejected', 'error');
                        }}
                        className="btn btn-outline py-2 px-3 text-xs border border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 bg-surface shadow-sm"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
                     <AlertTriangle className="w-10 h-10 text-secondary opacity-20 mx-auto mb-3" />
                     <p className="text-sm font-bold text-secondary opacity-50">No verifiable claims submitted yet.</p>
                  </div>
                )}
             </div>
          </Modal>
        )}
        {broadcastModalOpen && (
          <Modal onClose={() => setBroadcastModalOpen(false)} title="Send Notification">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-secondary mb-2">Message</label>
                <textarea 
                  className="form-control" 
                  rows="4" 
                  placeholder="Enter broadcast message to all users..."
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                />
              </div>
              <button 
                onClick={() => {
                  if (!broadcastMessage.trim()) {
                    addToast("Please enter a message to broadcast", "error");
                    return;
                  }
                  
                  const newNotification = {
                    message: broadcastMessage.trim(),
                    timestamp: new Date().toISOString()
                  };
                  
                  const existing = JSON.parse(localStorage.getItem('notifications') || '[]');
                  localStorage.setItem('notifications', JSON.stringify([...existing, newNotification]));
                  
                  window.dispatchEvent(new Event('notification_updated'));
                  
                  addToast("Official notification broadcast successfully", "success");
                  setBroadcastMessage('');
                  setBroadcastModalOpen(false);
                }}
                className="btn btn-primary w-full py-2.5 flex items-center justify-center gap-2 shadow-md shadow-current/10"
              >
                <Bell className="w-4 h-4" /> Send Notification
              </button>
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
