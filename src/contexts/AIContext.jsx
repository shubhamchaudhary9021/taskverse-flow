import { createContext, useContext, useMemo, useState, useEffect, useCallback } from 'react';
import { storageService, STORAGE_KEYS } from '../services/storageService';
import { generateId } from '../utils/id';
import { generateTaskBreakdown, isMotivationRequest, randomMotivationalReply } from '../utils/aiSimulation';

const AIContext = createContext(null);

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content: "Hi! Tell me a goal and I'll break it into tasks, or ask for a study plan, or just tell me how you're feeling about today.",
  tasks: null,
  createdAt: new Date().toISOString(),
};

export function AIProvider({ children }) {
  const [messages, setMessages] = useState(() => storageService.get(STORAGE_KEYS.AI_CHATS, null) ?? [WELCOME_MESSAGE]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    storageService.set(STORAGE_KEYS.AI_CHATS, messages);
  }, [messages]);

  const sendMessage = useCallback((text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage = {
      id: generateId('msg'),
      role: 'user',
      content: trimmed,
      tasks: null,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    // Simulated "thinking" delay so the typing indicator has something to show.
    setTimeout(() => {
      let reply;
      if (isMotivationRequest(trimmed)) {
        reply = { content: randomMotivationalReply(), tasks: null };
      } else {
        const tasks = generateTaskBreakdown(trimmed);
        reply = {
          content: `Here's a breakdown for "${trimmed}" -- ${tasks.length} steps. Want me to add these to your task board?`,
          tasks,
        };
      }
      const assistantMessage = {
        id: generateId('msg'),
        role: 'assistant',
        content: reply.content,
        tasks: reply.tasks,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 900 + Math.random() * 500);
  }, []);

  const clearChat = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
  }, []);

  const value = useMemo(
    () => ({ messages, isTyping, sendMessage, clearChat }),
    [messages, isTyping, sendMessage, clearChat]
  );

  return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
}

export function useAI() {
  const ctx = useContext(AIContext);
  if (!ctx) throw new Error('useAI must be used within an AIProvider');
  return ctx;
}
