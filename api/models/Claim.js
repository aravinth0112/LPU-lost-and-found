import mongoose from 'mongoose';

const claimSchema = new mongoose.Schema({
  claimId: { type: String, required: true, unique: true },
  itemId: { type: String, required: true, index: true },
  userId: { type: String }, // optional, for now just store what the form gives
  proof: { type: String },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  // Additional fields from the UI form
  contactDetails: { type: String },
  dateSubmitted: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.models.Claim || mongoose.model('Claim', claimSchema);
