import { useState, useEffect, useCallback } from 'react';

export const useData = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = useCallback(async () => {
    try {
      const response = await fetch('/api/items');
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Error fetching items:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const addItem = async (newItem) => {
    try {
      // Map UI names to API names
      const payload = {
        itemName: newItem.name,
        category: newItem.category,
        description: newItem.description,
        location: newItem.location,
        type: newItem.type,
        regNumber: newItem.regNumber,
        image: newItem.image,
        lat: newItem.lat,
        lng: newItem.lng
      };
      const response = await fetch('/api/add-item', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const saved = await response.json();
      await fetchItems(); // Refetch to get the latest formatted items
      return saved;
    } catch (error) {
      console.error('Error adding item:', error);
    }
  };

  const updateItemStatus = async (id, newStatus) => {
    try {
      await fetch('/api/update-status', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId: id, status: newStatus })
      });
      await fetchItems();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const updateItemDetails = async (id, updates) => {
    // Currently, API doesn't have open update-details endpoint, we could add it or just ignore for now since it's mostly status updates in Admin
    console.warn('updateItemDetails API endpoint not implemented yet');
  };

  const deleteItem = async (id) => {
    // Legacy support (API doesn't have delete, ignore or soft delete)
    console.warn('deleteItem API endpoint not implemented yet');
  };

  const addClaim = async (itemId, claim) => {
    try {
      await fetch('/api/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId,
          userId: 'anonymous', 
          proof: claim.description || claim.proof,
          contactDetails: claim.name + ' - ' + claim.email + ' - ' + claim.regNumber // merge form details
        })
      });
      await fetchItems();
    } catch (error) {
      console.error('Error adding claim:', error);
    }
  };

  const resolveClaim = async (itemId, claimId, resolution) => {
    try {
      await fetch('/api/update-status', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, claimId, resolution })
      });
      await fetchItems();
    } catch (error) {
      console.error('Error resolving claim:', error);
    }
  };

  return {
    items,
    loading,
    addItem,
    updateItemStatus,
    updateItemDetails,
    deleteItem,
    addClaim,
    resolveClaim
  };
};
