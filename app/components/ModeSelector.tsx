'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mic, User, Monitor, Settings } from 'lucide-react';

export type ConversationMode = 'voice-only' | 'voice-avatar' | 'presentation' | 'expert';

interface ModeSelectorProps {
  currentMode: ConversationMode;
  onModeChange: (mode: ConversationMode) => void;
  disabled?: boolean;
}

export default function ModeSelector({ currentMode, onModeChange, disabled }: ModeSelectorProps) {
  const modes = [
    {
      id: 'voice-avatar' as ConversationMode,
      name: 'Voice + Avatar',
      icon: User,
      description: 'Full interactive experience with animated avatar',
      features: ['Voice Recognition', 'AI Avatar', 'Lip Sync', 'Visual Feedback']
    },
    {
      id: 'voice-only' as ConversationMode,
      name: 'Voice Only',
      icon: Mic,
      description: 'Pure voice conversation without visual elements',
      features: ['Voice Recognition', 'Text-to-Speech', 'Minimal UI', 'Fast Response']
    },
    {
      id: 'presentation' as ConversationMode,
      name: 'Presentation',
      icon: Monitor,
      description: 'Guided presentation with AI narration',
      features: ['Slide Navigation', 'AI Presenter', 'Interactive Q&A', 'Demo Flow']
    },
    {
      id: 'expert' as ConversationMode,
      name: 'Expert Mode',
      icon: Settings,
      description: 'Advanced conversation with specialized knowledge',
      features: ['Deep Knowledge', 'Technical Details', 'Expert Insights', 'Complex Queries']
    }
  ];

  return (
    <div className="w-full max-w-4xl">
      <div className="mb-6 text-center">
        <h3 className="text-xl font-semibold mb-2">Choose Conversation Mode</h3>
        <p className="text-white/60 text-sm">Select how you'd like to interact with the AI</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modes.map((mode, index) => {
          const IconComponent = mode.icon;
          return (
            <motion.button
              key={mode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
              whileHover={{ scale: disabled ? 1 : 1.01 }}
              whileTap={{ scale: disabled ? 1 : 0.99 }}
              onClick={() => !disabled && onModeChange(mode.id)}
              disabled={disabled}
              className={`
                glass p-6 rounded-2xl text-left transition-all duration-200
                ${currentMode === mode.id 
                  ? 'bg-white/20 border-accent' 
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
                }
                ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                border-2
              `}
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-2 rounded-lg ${currentMode === mode.id ? 'bg-accent/20' : 'bg-white/10'}`}>
                  <IconComponent className={`w-6 h-6 ${currentMode === mode.id ? 'text-accent' : 'text-white/70'}`} />
                </div>
                <div>
                  <h4 className="font-semibold text-lg">{mode.name}</h4>
                  {currentMode === mode.id && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs bg-accent px-2 py-1 rounded-full"
                    >
                      Active
                    </motion.span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-white/70 text-sm mb-4">{mode.description}</p>

              {/* Features */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-white/50 uppercase tracking-wide">
                  Features
                </div>
                <div className="flex flex-wrap gap-2">
                  {mode.features.map((feature, index) => (
                    <span
                      key={index}
                      className="text-xs bg-white/10 px-2 py-1 rounded-md"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Selection Indicator */}
              {currentMode === mode.id && (
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="h-1 neural-gradient rounded-full mt-4"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Mode Info */}
      <motion.div
        key={currentMode}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 glass p-4 rounded-lg"
      >
        <div className="text-center">
          <span className="text-sm text-white/60">Selected Mode: </span>
          <span className="font-semibold">
            {modes.find(m => m.id === currentMode)?.name}
          </span>
        </div>
      </motion.div>
    </div>
  );
}