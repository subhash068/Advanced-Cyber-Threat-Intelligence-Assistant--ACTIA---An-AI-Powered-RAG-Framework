import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, ShieldAlert, Cpu, ListCheck, Loader2 } from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const ChatWindow = () => {
  const [messages, setMessages] = useState([
    { 
      role: 'assistant', 
      content: 'System initialized. I am your Cyber Threat Intelligence Assistant. Upload security reports or CVE details to begin analysis.',
      type: 'info'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post(`http://localhost:8000/api/ask?question=${encodeURIComponent(input)}`);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.data.answer,
        sources: response.data.sources
      }]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Error communicating with the neural core. Please ensure the backend is active and documents are indexed.',
        type: 'error'
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        <AnimatePresence>
          {messages.map((msg, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${msg.role === 'user' ? 'bg-cyber-accent/10 border border-cyber-accent/30 p-4 rounded-2xl rounded-tr-none' : 'glass-card p-6 rounded-2xl rounded-tl-none border-l-4 border-l-cyber-accent'}`}>
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-2 mb-3 text-cyber-accent">
                    <Terminal size={16} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Threat Intelligence Analysis</span>
                  </div>
                )}
                
                <div className="prose prose-invert max-w-none text-sm leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </div>

                {msg.sources && msg.sources.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-cyber-border">
                    <p className="text-[10px] font-bold text-cyber-muted uppercase mb-2">Sources Analyzed:</p>
                    <div className="flex flex-wrap gap-2">
                      {Array.from(new Set(msg.sources)).map((source, sIdx) => (
                        <span key={sIdx} className="text-[10px] px-2 py-1 bg-cyber-bg border border-cyber-border rounded text-cyber-muted truncate max-w-[200px]">
                          {source.split(/[\\/]/).pop()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <div className="flex justify-start">
            <div className="glass-card p-6 rounded-2xl rounded-tl-none border-l-4 border-l-cyber-accent flex items-center gap-3">
              <Loader2 className="animate-spin text-cyber-accent" size={20} />
              <span className="text-sm animate-pulse text-cyber-muted font-mono">Analyzing threat vectors...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-6 border-t border-cyber-border bg-cyber-bg/50 backdrop-blur-md">
        <form onSubmit={handleSend} className="relative max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about a CVE, threat actor, or mitigation strategy..."
            className="w-full bg-cyber-card border border-cyber-border focus:border-cyber-accent text-cyber-text px-6 py-4 rounded-xl pr-16 focus:outline-none focus:ring-1 focus:ring-cyber-accent/50 transition-all shadow-2xl"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-cyber-accent text-cyber-bg rounded-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </form>
        <p className="text-center text-[10px] text-cyber-muted mt-4 uppercase tracking-[0.2em]">
          Powered by Gemini 1.5 Flash • Context-Aware RAG Engine
        </p>
      </div>
    </div>
  );
};

export default ChatWindow;
