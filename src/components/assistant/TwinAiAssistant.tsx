import React, { useState } from 'react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  ShieldCheck,
  User,
  HelpCircle,
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import { PRESET_PROMPTS, generateAssistantReply, ChatMessage } from '../../engine/aiAssistantLogic';

interface TwinAiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToSection?: (section: string) => void;
}

export const TwinAiAssistant: React.FC<TwinAiAssistantProps> = ({
  isOpen,
  onClose,
  onNavigateToSection,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'assistant',
      text: `Hello Aarav. I am TwinAI, your conversational health intelligence copilot. I am continuously linked to your digital twin telemetry (HbA1c 6.1%, HR 82 bpm, 5.8h sleep). How can I assist your preventive strategy today?`,
      timestamp: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: 'Just now'
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Instant realistic response from synthetic engine
    setTimeout(() => {
      const replyText = generateAssistantReply(query);
      const assistantMsg: ChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        text: replyText,
        timestamp: 'Just now'
      };
      setMessages(prev => [...prev, assistantMsg]);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md h-[620px] rounded-3xl bg-slate-900/95 border border-cyan-500/40 shadow-2xl flex flex-col overflow-hidden backdrop-blur-2xl animate-in slide-in-from-bottom-5 duration-200">
      
      {/* Top Assistant Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-glow-cyan">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-sm text-white font-mono">TwinAI Copilot</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <p className="text-[11px] text-slate-400">Context: Patient Aarav Kumar (42M)</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Mandatory Safety Notice */}
      <div className="px-4 py-2 bg-slate-950/60 border-b border-slate-800 text-[11px] text-slate-400 font-mono flex items-center gap-1.5">
        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
        <span className="truncate">Educational & preventive insights • Not medical diagnosis</span>
      </div>

      {/* Chat Transcript */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] p-3.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-br-xs'
                  : 'bg-slate-800/90 text-slate-200 border border-slate-700/80 rounded-bl-xs'
              }`}
            >
              {m.text.split('\n').map((paragraph, idx) => (
                <p key={idx} className={idx > 0 ? 'mt-2' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>
            <span className="text-[10px] font-mono text-slate-500 mt-1 px-1">
              {m.timestamp}
            </span>
          </div>
        ))}
      </div>

      {/* Preset Prompts Chips from Prompt Section 21 */}
      <div className="p-2 border-t border-slate-800 bg-slate-950/40">
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {PRESET_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-[11px] text-slate-300 hover:text-cyan-300 whitespace-nowrap transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-3 border-t border-slate-800 bg-slate-950/80 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask TwinAI about your health trajectory..."
          className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
        />
        <button
          type="submit"
          className="p-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-all font-bold"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
