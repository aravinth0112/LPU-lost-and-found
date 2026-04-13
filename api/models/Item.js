import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  itemId: { type: String, required: true, unique: true },
  itemName: { type: String, required: true },
  category: { type: String },
  description: { type: String },
  location: { type: String },
  imageUrl: { type: String },
  registrationNumber: { type: String },
  type: { type: String, enum: ['lost', 'found'], required: true },
  status: { type: String, enum: ['active', 'matched', 'returned'], default: 'active' },
  claimsCount: { type: Number, default: 0 },
  lat: { type: Number },
  lng: { type: Number }
}, { timestamps: true });

export default mongoose.models.Item || mongoose.model('Item', itemSchema);
