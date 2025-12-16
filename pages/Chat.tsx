import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/gemini';
import { store } from '../services/store';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
      { role: 'model', text: "Hello! I'm Yumi AI. How can I brighten your day?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await geminiService.chat(userMsg, messages);
      if (response) {
          setMessages(prev => [...prev, { role: 'model', text: response }]);
      }
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "I'm having a little trouble connecting right now. Try again in a moment?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-140px)] flex flex-col bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-white overflow-hidden">
      <div className="bg-gradient-to-r from-rose-500 to-orange-400 p-6 flex items-center justify-between">
         <div className="flex items-center space-x-4">
             <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white shadow-inner">
                 <span className="text-xl font-bold">Y</span>
             </div>
             <div>
                <h2 className="text-white font-bold text-xl">Yumi Chat</h2>
                <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                    <p className="text-white/80 text-xs font-medium">Online • Gemini 3.0 Pro</p>
                </div>
             </div>
         </div>
      </div>

      <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50">
         {messages.map((msg, idx) => (
             <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                 <div className={`max-w-[85%] rounded-2xl px-6 py-4 shadow-sm text-[15px] leading-relaxed ${
                     msg.role === 'user' 
                     ? 'bg-rose-500 text-white rounded-br-sm' 
                     : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
                 }`}>
                     <p>{msg.text}</p>
                 </div>
             </div>
         ))}
         {isTyping && (
             <div className="flex justify-start">
                 <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-sm px-6 py-4 shadow-sm">
                     <div className="flex space-x-1.5">
                         <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce"></div>
                         <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{animationDelay: '0.15s'}}></div>
                         <div className="w-2 h-2 bg-rose-400 rounded-full animate-bounce" style={{animationDelay: '0.3s'}}></div>
                     </div>
                 </div>
             </div>
         )}
         <div ref={bottomRef} />
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
         <form onSubmit={handleSend} className="relative">
             <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Message Yumi..."
                className="w-full bg-gray-50 border-gray-100 border rounded-full pl-6 pr-14 py-4 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-300 focus:bg-white transition-all shadow-sm"
             />
             <button 
                type="submit" 
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-2 bottom-2 bg-rose-500 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-rose-600 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-rose-200"
             >
                 <svg className="w-5 h-5 transform rotate-90 ml-0.5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" /></svg>
             </button>
         </form>
      </div>
    </div>
  );
};

export default Chat;