import { useState } from 'react';
import { useData } from '../hooks/useData';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin, Tag, Calendar, FileText, CheckCircle } from 'lucide-react';

const ItemForm = ({ type }) => {
  const { addItem } = useData();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    category: 'Others',
    location: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
    type: type
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addItem(formData);
    setSubmitted(true);
    setTimeout(() => navigate('/browse'), 2000);
  };

  if (submitted) {
    return (
      <div className="text-center py-20 animate-in fade-in zoom-in">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold text-secondary mb-2">Report Submitted!</h2>
        <p className="text-secondary opacity-60">Redirecting you to the browse page...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-surface p-8 rounded-3xl shadow-xl border border-border">
      <h1 className="text-3xl font-extrabold text-secondary mb-8 flex items-center gap-3">
        {type === 'lost' ? <Tag className="text-red-500" /> : <Tag className="text-green-500" />}
        Report {type === 'lost' ? 'Lost' : 'Found'} Item
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-secondary mb-2">Item Name</label>
            <input 
              type="text" 
              required
              placeholder="e.g. Blue Water Bottle"
              className="form-control"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-secondary mb-2">Category</label>
            <select 
              className="form-control"
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
            >
              <option>ID Card</option>
              <option>Electronics</option>
              <option>Wallet</option>
              <option>Bag</option>
              <option>Documents</option>
              <option>Others</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-secondary mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary opacity-40" />
              <input 
                type="text" 
                required
                placeholder="e.g. Block 32 Room 405"
                className="form-control pl-10"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-bold text-secondary mb-2">Date {type === 'lost' ? 'Lost' : 'Found'}</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary opacity-40" />
              <input 
                type="date" 
                required
                className="form-control pl-10"
                value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})}
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-secondary mb-2">Description</label>
          <div className="relative">
            <FileText className="absolute left-3 top-4 w-4 h-4 text-secondary opacity-40" />
            <textarea 
              rows="4"
              placeholder="Provide distinctive details (color, brand, unique marks)..."
              className="form-control pl-10 pt-3"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            ></textarea>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-secondary mb-2">Image Upload (Optional)</label>
          <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer group">
            <Upload className="w-10 h-10 mx-auto text-secondary opacity-20 group-hover:text-primary transition-colors mb-2" />
            <p className="text-sm text-secondary opacity-50">Click or drag an image here</p>
          </div>
        </div>

        <button type="submit" className={`btn w-full py-4 text-lg font-bold shadow-lg shadow-current/10 ${
          type === 'lost' ? 'btn-primary' : 'bg-green-600 text-white hover:bg-green-700'
        }`}>
          Submit Report
        </button>
      </form>
    </div>
  );
};

export default ItemForm;
