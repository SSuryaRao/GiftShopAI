'use client';
import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { MessageBubble } from './message-bubble';
import { StarterPrompts } from './starter-prompts';
import { TypingIndicator } from './typing-indicator';
import { Button } from '@/components/ui/button';
import { ChatMessage, SuggestedProduct } from '@/types';
import { api } from '@/lib/api';

interface Message extends ChatMessage {
  suggestedProducts?: SuggestedProduct[];
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId] = useState(() => {
    if (typeof window === 'undefined') return crypto.randomUUID();
    const stored = localStorage.getItem('chat_session_id');
    if (stored) return stored;
    const id = crypto.randomUUID();
    localStorage.setItem('chat_session_id', id);
    return id;
  });

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const history = messages.map(({ role, content }) => ({ role, content }));
      const data = await api.post<{ reply: string; suggestedProducts: SuggestedProduct[] }>('/api/chat', {
        message: text,
        sessionId,
        history,
      });

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply, suggestedProducts: data.suggestedProducts },
      ]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Sorry, something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center gap-6 text-center">
            <div>
              <p className="text-4xl mb-3">🎁</p>
              <h2 className="text-xl font-semibold text-gray-800">Find the perfect gift</h2>
              <p className="text-sm text-gray-500 mt-1 max-w-sm">
                Tell me who you&apos;re shopping for and I&apos;ll suggest the best picks from our curated catalog.
              </p>
            </div>
            <StarterPrompts onSelect={send} />
          </div>
        )}

        {messages.map((msg, i) => (
          <MessageBubble
            key={i}
            role={msg.role}
            content={msg.content}
            suggestedProducts={msg.suggestedProducts}
          />
        ))}

        {loading && (
          <div className="flex justify-start">
            <TypingIndicator />
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <form onSubmit={handleSubmit} className="border-t border-gray-200 bg-white px-4 py-3 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for gift ideas..."
          className="flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
          disabled={loading}
        />
        <Button type="submit" disabled={loading || !input.trim()} size="md" className="rounded-full w-10 h-10 p-0 flex-shrink-0">
          <Send size={16} />
        </Button>
      </form>
    </div>
  );
}
