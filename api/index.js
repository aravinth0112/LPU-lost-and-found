import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import Item from './models/Item.js';
import Claim from './models/Claim.js';

dotenv.config();

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is required');
}

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.DATABASE_URL).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Add lost/found item
app.post('/api/add-item', async (req, res) => {
  try {
    const { itemName, category, description, location, type, regNumber, image, lat, lng } = req.body;
    const newItem = new Item({
      itemId: 'item_' + Date.now(),
      itemName: itemName || 'Unknown Item',
      category: category || 'Others',
      description: description || '',
      location: location || '',
      imageUrl: image || null,
      registrationNumber: regNumber || '',
      type: type || 'lost',
      status: 'active',
      lat: lat || 31.2560,
      lng: lng || 75.7051,
      claimsCount: 0
    });
    const saved = await newItem.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Fetch all items
app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 }).lean();
    // Fetch claims for all items
    const claims = await Claim.find().lean();
    
    // Map items to UI expected format
    const formattedItems = items.map(item => ({
      ...item,
      id: item.itemId,
      name: item.itemName,
      date: item.createdAt ? new Date(item.createdAt).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
      regNumber: item.registrationNumber,
      image: item.imageUrl,
      matched: item.status === 'matched',
      returned: item.status === 'returned',
      claims: claims.filter(c => c.itemId === item.itemId)
    }));
    
    res.status(200).json(formattedItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Submit a claim
app.post('/api/claim', async (req, res) => {
  try {
    const { itemId, userId, proof, contactDetails } = req.body;
    const newClaim = new Claim({
      claimId: 'claim_' + Date.now(),
      itemId,
      userId: userId || 'anonymous',
      proof: proof || '',
      contactDetails: contactDetails || '',
      status: 'pending'
    });
    const saved = await newClaim.save();
    
    await Item.updateOne({ itemId }, { $inc: { claimsCount: 1 } });
    
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update item status & resolve claim
app.put('/api/update-status', async (req, res) => {
  try {
    const { itemId, status, claimId, resolution } = req.body;
    
    if (claimId && resolution) {
      await Claim.updateOne({ claimId }, { status: resolution === 'approved' ? 'approved' : 'rejected' });
      // If approved, set item to matched
      if (resolution === 'approved') {
        const updatedItem = await Item.findOneAndUpdate({ itemId }, { status: 'matched' }, { new: true });
        return res.status(200).json(updatedItem);
      }
      return res.status(200).json({ message: 'Claim updated' });
    } else {
      if (['active', 'matched', 'returned'].includes(status)) {
        const updatedItem = await Item.findOneAndUpdate({ itemId }, { status }, { new: true });
        return res.status(200).json(updatedItem);
      }
    }
    res.status(400).json({ error: 'Invalid parameters' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin matches (just standard items that have claims)
app.get('/api/admin/matches', async (req, res) => {
  try {
    const itemsWithClaims = await Item.find({ claimsCount: { $gt: 0 } }).lean();
    res.status(200).json(itemsWithClaims);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Export the Express server for Vercel
export default app;
