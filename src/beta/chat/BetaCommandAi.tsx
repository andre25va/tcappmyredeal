import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2, Bot, User, Sparkles, Trash2 } from 'lucide-react';
import { betaCommandAiReply } from './betaMockAi';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const QUICK_ACTIONS = [
  { label: '📊 Deal Summary', prompt: 'Give me a summary of my active deals' },
  { label: '⏰ Due Today', prompt: 'What tasks are due today?' },
  { label: '🔴 Overdue', prompt: 'Show me all overdue tasks' },
  { label: '📅 Closing Soon', prompt: 'What deals are closing soon?' },
];

export function BetaCommandAi() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  const sendMessage = (content: string) => {
    if (!content.trim() || isLoading) return;
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: content.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `msg-${Date.now()}-ai`, role: 'assistant', content: betaCommandAiReply(content.trim()) },
      ]);
      setIsLoading(false);
    }, 450);
  };

  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      const formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (formatted.startsWith('- ') || formatted.match(/^\d+\.\s/)) {
        return (
          <div key={i} className="flex gap-1.5 ml-2">
            <span className="text-primary flex-none mt-0.5">•</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^[-\d.]+\s*/, '') }} />
          </div>
        );
      }
      if (!formatted.trim()) return <div key={i} className="h-2" />;
      return <div key={i} dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-28 right-5 z-50 w-14 h-14 bg-primary rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center"
          title="TC Command AI"
        >
          <Sparkles size={24} className="text-primary-content" />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center">
            <span className="text-[9px] font-bold text-accent-content">AI</span>
          </span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-28 right-5 z-50 w-[400px] max-w-[calc(100vw-2rem)] h-[min(600px,calc(100dvh-10rem))] bg-base-100 rounded-2xl shadow-2xl border border-base-300 flex flex-col overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3 bg-primary text-primary-content flex-none">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Bot size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-bold text-sm leading-tight">TC Command AI</div>
              <div className="text-[10px] opacity-75 leading-tight">Beta sample · no live API</div>
            </div>
            <button type="button" onClick={() => setMessages([])} className="btn btn-ghost btn-xs btn-square text-primary-content" title="Clear">
              <Trash2 size={14} />
            </button>
            <button type="button" onClick={() => setIsOpen(false)} className="btn btn-ghost btn-xs btn-square text-primary-content">
              <X size={16} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-4" style={{ WebkitOverflowScrolling: 'touch' }}>
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-8">
                <Sparkles size={32} className="text-primary" />
                <p className="text-sm text-base-content/60 max-w-[280px]">
                  Ask about the sample 2400 deal. Answers are local — nothing is sent out.
                </p>
                <div className="grid grid-cols-2 gap-2 w-full max-w-[300px]">
                  {QUICK_ACTIONS.map((qa) => (
                    <button
                      key={qa.label}
                      type="button"
                      onClick={() => sendMessage(qa.prompt)}
                      className="btn btn-sm btn-outline btn-primary rounded-xl text-xs font-medium normal-case h-auto py-2 px-3"
                    >
                      {qa.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div
                  className={`w-7 h-7 rounded-lg flex items-center justify-center flex-none ${
                    msg.role === 'user' ? 'bg-primary text-primary-content' : 'bg-secondary/20 text-secondary'
                  }`}
                >
                  {msg.role === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user' ? 'bg-primary text-primary-content' : 'bg-base-200 text-base-content'
                  }`}
                >
                  {msg.role === 'assistant' ? <div className="space-y-0.5">{formatContent(msg.content)}</div> : msg.content}
                </div>
              </div>
            ))}
            {isLoading && <Loader2 size={20} className="animate-spin text-primary mx-auto" />}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex-none border-t border-base-300 p-3">
            <div className="flex gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage(input);
                  }
                }}
                placeholder="Ask TC Command..."
                className="textarea textarea-bordered flex-1 text-sm resize-none rounded-xl"
                rows={1}
                disabled={isLoading}
              />
              <button type="button" onClick={() => sendMessage(input)} disabled={!input.trim() || isLoading} className="btn btn-primary btn-square">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}