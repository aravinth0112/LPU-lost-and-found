import { useState, useMemo } from 'react';
import { useData } from '../hooks/useData';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Browse = () => {
  const { items } = useData();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [type, setType] = useState('all');
  const [category, setCategory] = useState('all');

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                          item.description.toLowerCase().includes(search.toLowerCase());
      const matchType = type === 'all' || item.type === type;
      const matchCategory = category === 'all' || item.category === category;
      return matchSearch && matchType && matchCategory;
    });
  }, [items, search, type, category]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-secondary mb-4">Browse Items</h1>
        <p className="text-secondary opacity-70">Find what you lost or see what's been found within the campus.</p>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface p-6 rounded-xl shadow-sm border border-border mb-8 flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-grow w-full">
          <label className="block text-sm font-bold text-secondary mb-2">Search</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Search by name, description..." 
              className="form-control pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="w-full md:w-48">
          <label className="block text-sm font-bold text-secondary mb-2">Item Type</label>
          <select 
            className="form-control"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
        </div>
        <div className="w-full md:w-48">
          <label className="block text-sm font-bold text-secondary mb-2">Category</label>
          <select 
            className="form-control"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>
            <option value="ID Card">ID Card</option>
            <option value="Electronics">Electronics</option>
            <option value="Wallet">Wallet</option>
            <option value="Bag">Bag</option>
            <option value="Documents">Documents</option>
            <option value="Others">Others</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode='popLayout'>
          {filteredItems.map(item => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.id} 
              className="card group hover:scale-[1.02]"
            >
              <div className="relative h-48 bg-surface/50 flex items-center justify-center overflow-hidden border-b border-border">
                {item.image ? (
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                ) : (
                  <div className="text-secondary opacity-20 group-hover:text-primary/40 transition-colors flex items-center justify-center">
                    <Search className="w-16 h-16" />
                  </div>
                )}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    item.type === 'lost' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {item.type}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-4">{item.name}</h3>
                <div className="flex flex-col gap-2 text-sm text-secondary opacity-70 mb-6">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> {item.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" /> {item.date}
                  </div>
                </div>
                <button 
                  onClick={() => navigate(`/item/${item.id}`)}
                  className="btn btn-primary w-full py-2.5 text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all shadow-current/10"
                >
                  <ExternalLink className="w-4 h-4" /> View Details
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-24 bg-surface rounded-2xl border-2 border-dashed border-border mt-8">
          <Search className="w-16 h-16 mx-auto text-border mb-4" />
          <h3 className="text-xl font-bold text-secondary opacity-50">No items found matching your criteria.</h3>
        </div>
      )}
    </div>
  );
};

export default Browse;
