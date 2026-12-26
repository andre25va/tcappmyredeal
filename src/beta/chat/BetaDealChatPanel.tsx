import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Send, Loader2, Bot, User, Sparkles, Trash2 } from 'lucide-react';
import type { Deal } from '../../types';
import { betaDealChatReply } from './betaMockAi';

interface BetaMsg {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const QUICK_PROMPTS = [
  { label: '❓ Missing items', prompt: "What's still missing on this file?" },
  { label: '📅 Next deadlines', prompt: 'What are the upcoming deadlines?' },
  { label: '⚠️ Compliance risks', prompt: 'Are there any compliance risks?' },
  { label: '📝 Draft update', prompt: 'Draft a status update email for the agent.' },
  { label: '📊 File summary', prompt: 'Give me a quick summary of this deal.' },
  { label: '🔍 Recent changes', prompt: 'What has changed recently on this file?' },
];

export function BetaDealChatPanel({ deal }: { deal: Deal }) {
  const [messages, setMessages] = useState<BetaMsg[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMessages([]);
    setInput('');
  }, [deal.id]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const sendMessage = (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMsg: BetaMsg = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: content.trim(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    window.setTimeout(() => {
      const answer = betaDealChatReply(content.trim());
      setMessages((prev) => [
        ...prev,
        { id: `msg-${Date.now()}-ai`, role: 'assistant', content: answer },
      ]);
      setIsLoading(false);
    }, 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      let formatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      if (formatted.startsWith('- ')) {
        return (
          <div key={i} className="flex gap-1.5 ml-2">
            <span className="text-primary flex-none mt-0.5">•</span>
            <span dangerouslySetInnerHTML={{ __html: formatted.replace(/^-\s/, '') }} />
          </div>
        );
      }
      if (!formatted.trim()) return <div key={i} className="h-1.5" />;
      return <div key={i} dangerouslySetInnerHTML={{ __html: formatted }} />;
    });
  };

  return (
    <div className="flex flex-col h-full bg-base-100">
      <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-primary/10 to-primary/5 border-b border-base-300 flex-none">
        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
          <Bot size={16} className="text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm text-base-content leading-tight">Deal Assistant</div>
          <div className="text-[10px] text-base-content/50 truncate">{deal.propertyAddress} · beta sample</div>
        </div>
        {messages.length > 0 && (
          <button type="button" onClick={() => setMessages([])} className="btn btn-ghost btn-xs btn-square" title="Clear chat">
            <Trash2 size={13} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-3" style={{ WebkitOverflowScrolling: 'touch' }}>
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-6">
            <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Sparkles size={28} className="text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-base-content text-base">Deal AI Chat</h3>
              <p className="text-xs text-base-content/50 mt-1 max-w-[260px]">
                Sample answers from the 2400 file only. Nothing is sent to a live AI service.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-1.5 w-full max-w-[320px]">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp.label}
                  type="button"
                  onClick={() => sendMessage(qp.prompt)}
                  className="btn btn-xs btn-outline btn-primary rounded-lg text-[10px] font-medium normal-case h-auto py-1.5 px-2"
                >
                  {qp.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            <div
              className={`w-6 h-6 rounded-md flex items-center justify-center flex-none ${
                msg.role === 'user' ? 'bg-primary text-primary-content' : 'bg-secondary/20 text-secondary'
              }`}
            >
              {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
            </div>
            <div
              className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-content rounded-tr-sm'
                  : 'bg-base-200 text-base-content rounded-tl-sm'
              }`}
            >
              {msg.role === 'assistant' ? <div className="space-y-0.5">{formatContent(msg.content)}</div> : <div>{msg.content}</div>}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-2">
            <div className="w-6 h-6 rounded-md flex items-center justify-center flex-none bg-secondary/20 text-secondary">
              <Bot size={12} />
            </div>
            <div className="bg-base-200 rounded-xl rounded-tl-sm px-3 py-2">
              <Loader2 size={12} className="animate-spin text-primary" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="flex-none border-t border-base-300 p-3">
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about this deal..."
            className="textarea textarea-bordered flex-1 min-h-[36px] max-h-[80px] text-xs resize-none rounded-xl leading-snug"
            rows={1}
            disabled={isLoading}
          />
          <button
            type="button"
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            className="btn btn-primary btn-sm btn-square rounded-xl flex-none"
          >
            <Send size={13} />
          </button>
        </div>
        <div className="text-[9px] text-base-content/30 mt-1 text-center">Beta sample data only · no live API</div>
      </div>
    </div>
  );
}