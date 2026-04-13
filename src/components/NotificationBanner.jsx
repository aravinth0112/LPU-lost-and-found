import { useState, useEffect } from 'react';
import { Bell, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NotificationBanner = () => {
  const [notification, setNotification] = useState(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check for notifications on mount and whenever localStorage changes
    const fetchNotification = () => {
      try {
        const storedStr = localStorage.getItem('notifications');
        if (storedStr) {
          const notifications = JSON.parse(storedStr);
          if (notifications.length > 0) {
            // Get the latest notification
            const latest = notifications[notifications.length - 1];
            
            // Check if this specific notification was already dismissed
            const dismissedStr = sessionStorage.getItem('dismissed_notifications');
            const dismissed = dismissedStr ? JSON.parse(dismissedStr) : [];
            
            if (!dismissed.includes(latest.timestamp)) {
              setNotification(latest);
              setIsVisible(true);
            }
          }
        }
      } catch (e) {
        console.error("Error reading notifications", e);
      }
    };

    fetchNotification();

    // Listen for storage events (when admin broadcasts in another tab)
    window.addEventListener('storage', fetchNotification);
    
    // Custom event for same-tab updates
    window.addEventListener('notification_updated', fetchNotification);

    return () => {
      window.removeEventListener('storage', fetchNotification);
      window.removeEventListener('notification_updated', fetchNotification);
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    if (notification) {
      const dismissedStr = sessionStorage.getItem('dismissed_notifications');
      const dismissed = dismissedStr ? JSON.parse(dismissedStr) : [];
      dismissed.push(notification.timestamp);
      sessionStorage.setItem('dismissed_notifications', JSON.stringify(dismissed));
    }
  };

  if (!notification || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        className="bg-amber-500 text-white px-4 py-3 shadow-md z-50 relative flex items-center justify-center gap-3"
      >
        <Bell className="w-4 h-4 animate-bounce" />
        <p className="text-sm font-bold mr-8">{notification.message}</p>
        <button 
          onClick={handleDismiss}
          className="absolute right-4 p-1 rounded-full hover:bg-white/20 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default NotificationBanner;
