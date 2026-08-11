import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, User, Send, Sparkles, ListPlus } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { useAI } from '../contexts/AIContext';
import { useTasks } from '../contexts/TasksContext';
import { SUGGESTED_PROMPTS } from '../utils/aiSimulation';

export default function AIAssistant() {
  const { messages, isTyping, sendMessage, clearChat } = useAI();
  const { addTasksBulk } = useTasks();
  const [input, setInput] = useState('');
  const [addedFor, setAddedFor] = useState(new Set());
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (text) => {
    const value = (text ?? input).trim();
    if (!value) return;
    sendMessage(value);
    setInput('');
  };

  const handleAddTasks = (message) => {
    addTasksBulk(message.tasks);
    setAddedFor((prev) => new Set(prev).add(message.id));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex h-[calc(100vh-9rem)] max-w-3xl flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">AI Assistant</h1>
          <p className="text-sm text-ink-dim">Describe a goal and get a real task breakdown.</p>
        </div>
        <Button variant="outline" className="text-xs" onClick={clearChat}>
          Clear chat
        </Button>
      </div>

      <GlassCard className="flex flex-1 flex-col overflow-hidden p-0">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  msg.role === 'user' ? 'bg-ink/10' : 'bg-brand-gradient'
                }`}
              >
                {msg.role === 'user' ? <User size={14} className="text-ink-dim" /> : <Bot size={14} className="text-white" />}
              </div>
              <div className={`max-w-[75%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                <p
                  className={`rounded-xl px-3.5 py-2.5 text-sm ${
                    msg.role === 'user'
                      ? 'bg-ink/[0.08] text-ink'
                      : 'border border-brand-violet/30 bg-brand-violet/10 text-ink'
                  }`}
                >
                  {msg.content}
                </p>
                {msg.tasks && (
                  <div className="mt-2 space-y-1.5 rounded-lg border border-base-border bg-ink/[0.02] p-3">
                    {msg.tasks.map((t) => (
                      <p key={t.title} className="text-xs text-ink-dim">
                        &bull; {t.title} <span className="text-ink-dim/60">({t.priority})</span>
                      </p>
                    ))}
                    <Button
                      variant={addedFor.has(msg.id) ? 'ghost' : 'primary'}
                      disabled={addedFor.has(msg.id)}
                      onClick={() => handleAddTasks(msg)}
                      className="mt-2 !py-1.5 text-xs"
                    >
                      <ListPlus size={13} />
                      {addedFor.has(msg.id) ? 'Added to board' : `Add ${msg.tasks.length} tasks to board`}
                    </Button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 pl-9">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-cyan [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-cyan [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-brand-cyan" />
            </div>
          )}
        </div>

        <div className="border-t border-base-border p-4">
          <div className="mb-3 flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => handleSend(prompt)}
                className="flex items-center gap-1 rounded-full border border-base-border bg-ink/[0.02] px-3 py-1.5 text-xs text-ink-dim hover:text-ink"
              >
                <Sparkles size={11} /> {prompt}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Describe a goal, or tell me how you're feeling..."
              className="flex-1 rounded-lg border border-base-border bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none"
            />
            <Button type="submit" variant="primary">
              <Send size={16} />
            </Button>
          </form>
        </div>
      </GlassCard>
    </motion.div>
  );
}
