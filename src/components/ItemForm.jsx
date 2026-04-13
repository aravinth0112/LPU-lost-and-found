import { useState, useRef } from 'react';
import { useData } from '../hooks/useData';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import { Upload, MapPin, Tag, Calendar, FileText, CheckCircle, Loader2, X } from 'lucide-react';

const ItemForm = ({ type }) => {
  const { addItem } = useData();
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [showLocations, setShowLocations] = useState(false);
  
  // Google API Key loaded from environment variables
  const GOOGLE_API_KEY = import.meta.env.VITE_VISION_API_KEY;

  const [formData, setFormData] = useState({
    name: '',
    category: 'Others',
    location: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
    type: type,
    regNumber: '',
    lat: null,
    lng: null
  });

  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  // Manual Location State
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState('Block 32');
  const [exactLocation, setExactLocation] = useState('');

  const lpuLocations = [
    'Block 32', 'Block 33', 'Block 34', 'Block 36', 'Block 38',
    'Uni-Center', 'Main Library', 'Unipolis', 'Auditorium', 
    'Student Center', 'Mall Road', 'DSW', 'Mess-1', 'Mess-2'
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size (e.g., limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      addToast('Image must be less than 5MB', 'error');
      return;
    }

    setIsUploading(true);
    
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({
        ...prev,
        image: reader.result 
      }));
      setIsUploading(false);
      addToast('Image uploaded successfully', 'success');
    };
    reader.onerror = () => {
      setIsUploading(false);
      addToast('Failed to upload image. Try again.', 'error');
    };
    reader.readAsDataURL(file);
  };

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
    <div className="max-w-4xl mx-auto bg-surface p-8 rounded-3xl shadow-xl border border-border">
      <h1 className="text-3xl font-extrabold text-secondary mb-8 flex items-center gap-3">
        {type === 'lost' ? <Tag className="text-red-500" /> : <Tag className="text-green-500" />}
        Report {type === 'lost' ? 'Lost' : 'Found'} Item
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Left Column: Form Details */}
          <div className="space-y-6">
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
            
            <div className="grid grid-cols-2 gap-4">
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
              <label className="block text-sm font-bold text-secondary mb-2">Registration Number</label>
              <input 
                type="text" 
                required
                placeholder="Enter student ID"
                className="form-control"
                value={formData.regNumber}
                onChange={(e) => setFormData({...formData, regNumber: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-secondary mb-2">Description</label>
              <div className="relative">
                <FileText className="absolute left-3 top-4 w-4 h-4 text-secondary opacity-40" />
                <textarea 
                  rows="4"
                  required
                  placeholder="Provide distinctive details (color, brand, unique marks)..."
                  className="form-control pl-10 pt-3"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Elements (Image + Map) */}
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-secondary mb-2">Upload Image Proof</label>
              <div 
                className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer group ${isUploading ? 'border-primary bg-primary/5' : 'border-border hover:border-primary'}`}
                onClick={() => document.getElementById('imageUpload').click()}
              >
                <input 
                  type="file" 
                  id="imageUpload" 
                  className="hidden" 
                  accept="image/*"
                  onChange={handleImageUpload}
                />
                {isUploading ? (
                  <Loader2 className="w-10 h-10 mx-auto text-primary animate-spin mb-2" />
                ) : (
                  <Upload className="w-10 h-10 mx-auto text-secondary opacity-20 group-hover:text-primary transition-colors mb-2" />
                )}
                <p className="text-sm font-bold text-secondary">Click to upload image</p>
                <p className="text-[10px] text-secondary opacity-50 mt-1">Provide an authentic photo for verification</p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-secondary mb-2">Location {type === 'lost' ? 'Lost' : 'Found'}</label>
              
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary opacity-40" />
                <input 
                  type="text" 
                  readOnly
                  required
                  placeholder="Click button to set location..."
                  className="form-control pl-10 pr-32 cursor-pointer bg-surface/50"
                  value={formData.location}
                  onClick={() => setLocationModalOpen(true)}
                />
                <button 
                  type="button"
                  onClick={() => setLocationModalOpen(true)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-primary text-white text-[10px] font-bold rounded transition-colors hover:bg-primary-hover"
                >
                  Set Location
                </button>
              </div>

              {/* Manual Location Modal POPUP */}
              {locationModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <div className="absolute inset-0 bg-secondary/60 backdrop-blur-sm" onClick={() => setLocationModalOpen(false)}></div>
                  <div className="relative w-full max-w-sm bg-surface rounded-2xl p-6 shadow-2xl border border-border animate-in fade-in zoom-in-95">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-bold text-secondary">Set Location</h3>
                      <button type="button" onClick={() => setLocationModalOpen(false)} className="p-1 hover:bg-background rounded-full transition-colors">
                        <X className="w-5 h-5 text-secondary" />
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-secondary mb-2">Select Block / Area</label>
                        <select 
                          className="form-control text-sm py-2"
                          value={selectedBlock}
                          onChange={(e) => setSelectedBlock(e.target.value)}
                        >
                          {lpuLocations.map(loc => (
                            <option key={loc} value={loc}>{loc}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-xs font-bold text-secondary mb-2">Exact Details (Room, Floor, specific area)</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Room 402, 3rd Floor"
                          className="form-control text-sm py-2"
                          value={exactLocation}
                          onChange={(e) => setExactLocation(e.target.value)}
                        />
                      </div>

                      <button 
                        type="button"
                        onClick={() => {
                          const fullLocation = exactLocation ? `${selectedBlock} - ${exactLocation}` : selectedBlock;
                          setFormData(prev => ({ ...prev, location: fullLocation }));
                          setLocationModalOpen(false);
                        }}
                        className="btn btn-primary w-full py-2.5 shadow-md shadow-current/10"
                      >
                        Save Location
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border mt-8">
          <button type="submit" className={`btn w-full py-4 text-lg font-bold shadow-lg shadow-current/10 ${
            type === 'lost' ? 'btn-primary' : 'bg-green-600 text-white hover:bg-green-700'
          }`}>
            Submit Report
          </button>
        </div>
      </form>
    </div>
  );
};

export default ItemForm;

