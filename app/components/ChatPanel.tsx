'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Message, DemoStatus } from '../page';
import { Bot, User, Clock, CheckCircle, Loader, Sparkles, TrendingUp, Lightbulb, Shield } from 'lucide-react';

// Typing effect component for AI messages
function TypingText({ text, speed = 30 }: { text: string; speed?: number }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed]);

  return <span>{displayedText}</span>;
}

interface ChatPanelProps {
  messages: Message[];
  status: DemoStatus;
}

export default function ChatPanel({ messages, status }: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [typingMessageIndex, setTypingMessageIndex] = useState<number | null>(null);

  // Track the latest message for typing effect (both user and AI)
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage) {
      setTypingMessageIndex(messages.length - 1);
    }
  }, [messages]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="glass-solid rounded-3xl flex flex-col h-full border border-white/10 overflow-hidden">
      {/* Enhanced Header */}
      <div className="p-6 border-b border-white/10 bg-gradient-to-r from-teal-500/10 to-cyan-500/10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">AI Assistant</h2>
              <div className="flex items-center gap-2 text-sm">
                <div className={`w-2 h-2 rounded-full ${
                  status === 'listening' || status === 'speaking' ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
                }`} />
                <span className="text-white/60">
                  {status === 'listening' && 'Listening to you...'}
                  {status === 'speaking' && 'Responding...'}
                  {status === 'processing' && 'Thinking...'}
                  {status === 'idle' && 'Ready to help'}
                </span>
              </div>
            </div>
          </div>

          {/* Message Counter */}
          <div className="glass px-3 py-1 rounded-full">
            <span className="text-sm font-medium">{messages.length} messages</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2">
          <div className="glass p-2 rounded-lg text-center">
            <div className="text-xs text-white/60 mb-1">Avg Response</div>
            <div className="text-sm font-bold text-teal-400">0.8s</div>
          </div>
          <div className="glass p-2 rounded-lg text-center">
            <div className="text-xs text-white/60 mb-1">Accuracy</div>
            <div className="text-sm font-bold text-cyan-400">98%</div>
          </div>
          <div className="glass p-2 rounded-lg text-center">
            <div className="text-xs text-white/60 mb-1">Satisfaction</div>
            <div className="text-sm font-bold text-blue-400">4.9/5</div>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
        <AnimatePresence initial={false}>
          {messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-2">Start Your Conversation</h3>
              <p className="text-white/60 mb-6">
                Try asking about features, pricing, or use cases
              </p>
              <div className="space-y-2">
                {[
                  'How does AI avatar work?',
                  'What are the pricing plans?',
                  'Can I customize the avatar?',
                ].map((suggestion, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass p-3 rounded-lg text-sm text-white/70 hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Lightbulb className="w-4 h-4 text-teal-400" />
                    {suggestion}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            messages.map((message, index) => (
              <motion.div
                key={`${message.role}-${index}-${message.timestamp.getTime()}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-3 max-w-[85%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  {/* Avatar */}
                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-blue-500 to-indigo-500'
                      : 'bg-gradient-to-br from-teal-500 to-cyan-500'
                  }`}>
                    {message.role === 'user' ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-white" />
                    )}
                  </div>

                  {/* Message Content */}
                  <div className="flex-1">
                    <div className={`rounded-2xl p-4 ${
                      message.role === 'user'
                        ? 'bg-gradient-to-br from-blue-500 to-indigo-500 text-white'
                        : 'glass-solid border border-white/10'
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {index === typingMessageIndex ? (
                          <TypingText text={message.content} speed={20} />
                        ) : (
                          message.content
                        )}
                      </p>
                    </div>

                    {/* Message Footer */}
                    <div className={`flex items-center gap-2 mt-2 text-xs text-white/50 ${
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}>
                      <Clock className="w-3 h-3" />
                      <span>
                        {message.timestamp.toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                      {message.role === 'user' && (
                        <CheckCircle className="w-3 h-3 text-green-400" />
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>

        {/* Typing Indicator */}
        {(status === 'processing' || status === 'speaking') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="glass-solid border border-white/10 rounded-2xl p-4">
              <div className="flex items-center gap-2">
                <Loader className="w-4 h-4 text-teal-400 animate-spin" />
                <span className="text-sm text-white/70">
                  {status === 'processing' ? 'Analyzing your question...' : 'Preparing response...'}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Enhanced Footer */}
      <div className="p-4 border-t border-white/10 bg-gradient-to-r from-teal-500/5 to-cyan-500/5">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-4 text-white/50">
            <div className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-400" />
              <span>Powered by Groq AI</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-cyan-400" />
              <span>Real-time Processing</span>
            </div>
          </div>
          <div className="glass px-3 py-1 rounded-full flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-teal-400" />
            <span className="text-white/70">Secure & Private</span>
          </div>
        </div>
      </div>
    </div>
  );
}
