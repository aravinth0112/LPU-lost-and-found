import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Chatbot = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your LPU Hub assistant. How can I help you today?", sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = input.trim();
    setMessages(prev => [...prev, { text: userMessage, sender: 'user' }]);
    setInput('');

    // IMPROVED Bot Response Logic
    setTimeout(() => {
      let response = "";
      const query = userMessage.toLowerCase();
      
      // Intent: Greeting
      if (query.match(/^(hi|hello|hey|greetings|hola|wasup|hey there)/)) {
        response = "Hello! 👋 I'm your LPU Hub assistant. Are you looking for something you lost, or did you find an item on campus?";
      } 
      // Intent: Lost Item
      else if (query.includes('lost') || query.includes('missing') || query.includes('looking for')) {
        const itemMatch = query.match(/(?:lost|missing|looking for)\s+(?:a|my|the)?\s*([\w\s]+)/);
        if (itemMatch && itemMatch[1] && itemMatch[1].trim() !== 'something') {
          response = `I'm sorry to hear you lost your ${itemMatch[1].trim()}. 🔍 Could you tell me more about its color and where you last saw it? In the meantime, you should check the "Browse" page to see if someone has already found it.`;
        } else {
          response = "I'm sorry you lost something. 😟 What item are you looking for? (e.g., wallet, phone, water bottle). Providing details like color and last seen location helps a lot!";
        }
      }
      // Intent: Found Item
      else if (query.includes('found')) {
        response = "That's very kind of you! 🏆 Please use the 'Report Found' button in the menu (or navigate to /report-found) to list the item. This is the fastest way to get it back to its owner.";
      }
      // Intent: Help / Guide
      else if (query.includes('help') || query.includes('how to') || query.includes('guide')) {
        response = "I can help you find lost items or report things you've found. You can browse all items on the 'Browse' page, or report an item using the 'Report' buttons in the navigation bar.";
      }
      // Intent: Admin
      else if (query.includes('admin') || query.includes('dashboard')) {
        response = "Administrators can log in to the dashboard to manage all listings and matches. Authorized access is required for the Admin Panel.";
      }
      // Default: Contextual or generic fallback
      else {
        response = "I see. Could you provide more details about the item? Or would you like to check the 'Browse' page to see the latest findings?";
      }

      setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
    }, 800);
  };

  if (!user) return null;

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 w-80 h-96 bg-surface rounded-2xl shadow-2xl border border-border flex flex-col z-50 overflow-hidden"
          >
            <div className="bg-primary p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                <span className="font-bold text-sm tracking-tight">LPU AI Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)}><X className="w-4 h-4" /></button>
            </div>
            
            <div ref={scrollRef} className="flex-grow p-4 overflow-y-auto bg-background space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-3 rounded-2xl text-[11px] font-medium leading-relaxed ${
                    m.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-surface border border-border text-secondary rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-surface border-t border-border flex gap-2">
              <input 
                type="text" 
                className="form-control py-1.5 px-3 text-xs flex-grow bg-background border-none rounded-full" 
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
