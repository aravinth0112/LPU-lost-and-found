import { useParams, Link } from 'react-router-dom';
import { useData } from '../hooks/useData';
import { MapPin, Calendar, Tag, MessageSquare, ArrowLeft, Shield } from 'lucide-react';
import { useState } from 'react';

const ItemDetail = () => {
  const { id } = useParams();
  const { items, addClaim } = useData();
  const item = items.find(i => i.id === id);
  const [claimSent, setClaimSent] = useState(false);
  const [claimMessage, setClaimMessage] = useState('');

  if (!item) return <div className="container py-20 text-center">Item not found.</div>;

  const handleClaim = (e) => {
    e.preventDefault();
    addClaim(item.id, { message: claimMessage, userName: 'Current Student' });
    setClaimSent(true);
  };

  return (
    <div className="bg-background min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link to="/browse" className="inline-flex items-center gap-2 text-secondary opacity-60 hover:opacity-100 mb-8 transition-opacity font-bold">
          <ArrowLeft className="w-4 h-4" /> Back to Listings
        </Link>

        <div className="bg-surface rounded-3xl shadow-xl border border-border overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="bg-background flex items-center justify-center p-12 border-r border-border min-h-[400px]">
              {item.image ? (
                <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-xl" />
              ) : (
                <Tag className="w-32 h-32 text-border" />
              )}
            </div>
            <div className="p-8 md:p-12 flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  item.type === 'lost' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                }`}>
                  {item.type}
                </span>
                <span className="text-secondary opacity-40 text-xs font-mono">{item.id}</span>
              </div>
              
              <h1 className="text-4xl font-extrabold text-secondary mb-4 tracking-tight">{item.name}</h1>
              <p className="text-secondary opacity-70 leading-relaxed mb-8">{item.description}</p>
              
              <div className="space-y-4 mb-10">
                <div className="flex items-center gap-3 text-secondary">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase opacity-40">Location</p>
                    <p className="font-bold">{item.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-secondary">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase opacity-40">Date Reported</p>
                    <p className="font-bold">{item.date}</p>
                  </div>
                </div>
              </div>

              {!claimSent ? (
                <div className="mt-auto pt-8 border-t border-border">
                  <h3 className="font-bold text-secondary mb-4 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" /> 
                    {item.type === 'found' ? 'Claim this Item' : 'Contact Reporter'}
                  </h3>
                  <textarea 
                    className="form-control mb-4 text-sm" 
                    placeholder="Provide proof of ownership or contact details..."
                    rows="3"
                    value={claimMessage}
                    onChange={(e) => setClaimMessage(e.target.value)}
                  ></textarea>
                  <button onClick={handleClaim} className="btn btn-primary w-full py-3">Submit Claim</button>
                </div>
              ) : (
                <div className="mt-auto bg-green-50 p-6 rounded-2xl border border-green-100 animate-in fade-in slide-in-from-bottom-4">
                  <p className="text-green-700 font-bold mb-1">Claim Submitted Successfully!</p>
                  <p className="text-green-600 text-sm">The reporter will review your claim shortly.</p>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center text-secondary opacity-40 flex items-center justify-center gap-2">
            <Shield className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">Community Verification Required</span>
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
