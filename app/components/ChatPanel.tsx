'use client';

import { useEffect, useRef } from 'react';
import { Message, DemoStatus } from '../page';

interface ChatPanelProps {
  messages: Message[];
  status: DemoStatus;
}

export default function ChatPanel({ messages, status }: ChatPanelProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="glass rounded-3xl p-6 flex flex-col h-full">
      {/* Header */}
      <div className="mb-4 pb-4 border-b border-white/20">
        <h2 className="text-2xl font-bold mb-2">Conversation</h2>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${
            status === 'listening' ? 'bg-green-400 animate-pulse' :
            status === 'speaking' ? 'bg-blue-400 animate-pulse' :
            status === 'processing' ? 'bg-yellow-400 animate-pulse' :
            'bg-gray-400'
          }`} />
          <span className="text-sm text-white/60">
            {status === 'listening' && 'Ready to listen'}
            {status === 'speaking' && 'AI is speaking'}
            {status === 'processing' && 'Processing your message'}
            {status === 'idle' && 'Idle'}
          </span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 mb-4">
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}-${message.timestamp.getTime()}`}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                message.role === 'user'
                  ? 'bg-blue-500/80 text-white rounded-br-sm'
                  : 'bg-white/10 text-white rounded-bl-sm'
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
              <p className="text-xs mt-1 opacity-60">
                {message.timestamp.toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-white/20 text-center text-sm text-white/40">
        Powered by Groq + Web Speech API
      </div>
    </div>
  );
}
