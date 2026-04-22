'use client';

import { Sparkles, Settings, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  isActive: boolean;
  onSettingsClick?: () => void;
}

export default function Header({ isActive, onSettingsClick }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-solid border-b border-white/10 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl neural-gradient flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
              AI Avatar Demo
            </h1>
            <p className="text-xs text-white/50">Powered by Groq AI</p>
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-4">
          {isActive && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 glass px-4 py-2 rounded-full"
            >
              <div className="status-dot status-active" />
              <span className="text-sm font-medium">Session Active</span>
            </motion.div>
          )}
          
          {!isActive && onSettingsClick && (
            <button
              onClick={onSettingsClick}
              className="glass px-4 py-2 rounded-full hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              <span className="text-sm font-medium">Settings</span>
            </button>
          )}
        </div>
      </div>
    </motion.header>
  );
}
