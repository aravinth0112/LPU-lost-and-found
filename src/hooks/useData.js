import { useState, useEffect } from 'react';

// Initial Mock Data (Synchronized with original data.js)
const initialItems = [
  {
    id: 'item_1',
    name: 'Blue Water Bottle',
    category: 'Others',
    location: 'Block 34, Cafeteria',
    date: '2026-03-10',
    type: 'found',
    status: 'active',
    description: 'Found a blue Milton bottle on the table.',
    image: null,
    claims: [],
    lat: 31.2560,
    lng: 75.7051
  },
  {
    id: 'item_2',
    name: 'iPhone 13 - Black',
    category: 'Electronics',
    location: 'Uni-Center Basement',
    date: '2026-03-12',
    type: 'lost',
    status: 'active',
    description: 'Lost my phone near the ATM. Black silicone case.',
    image: null,
    claims: [],
    lat: 31.2545,
    lng: 75.7060
  }
];

export const useData = () => {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('lpu_items');
    return saved ? JSON.parse(saved) : initialItems;
  });

  useEffect(() => {
    localStorage.setItem('lpu_items', JSON.stringify(items));
  }, [items]);

  const addItem = (newItem) => {
    const itemWithId = { ...newItem, id: 'item_' + Date.now(), claims: [], status: 'active' };
    setItems(prev => [itemWithId, ...prev]);
    return itemWithId;
  };

  const updateItemStatus = (id, status) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, status } : item));
  };

  const updateItemDetails = (id, updates) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const deleteItem = (id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const addClaim = (itemId, claim) => {
    const claimWithId = { ...claim, id: 'claim_' + Date.now(), date: new Date().toISOString().split('T')[0] };
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, claims: [...(item.claims || []), claimWithId] };
      }
      return item;
    }));
  };

  const resolveClaim = (itemId, claimId, resolution) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const updatedClaims = item.claims.filter(c => c.id !== claimId);
        return { 
          ...item, 
          status: resolution === 'approved' ? 'matched' : item.status,
          claims: updatedClaims
        };
      }
      return item;
    }));
  };

  return {
    items,
    addItem,
    updateItemStatus,
    updateItemDetails,
    deleteItem,
    addClaim,
    resolveClaim
  };
};
