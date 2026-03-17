import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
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
    
    setMessages(prev => [...prev, { text: input, sender: 'user' }]);
    setInput('');

    // Mock Bot Response
    setTimeout(() => {
      let response = "I'm not sure about that. Try browsing the items or reporting a new one!";
      const query = input.toLowerCase();
      
      if (query.includes('lost')) response = "To report a lost item, click the 'Report Lost' button in the menu.";
      if (query.includes('found')) response = "Found something? Great! Use the 'Report Found' form to help someone find their belonging.";
      if (query.includes('admin')) response = "Administrators can log in with their credentials to access the management dashboard.";

      setMessages(prev => [...prev, { text: response, sender: 'bot' }]);
    }, 1000);
  };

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
                    m.sender === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white border border-border text-secondary rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 bg-white border-t border-border flex gap-2">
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
