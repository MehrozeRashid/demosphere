'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Sparkles, Mic } from 'lucide-react';
import { useState } from 'react';

interface DemoWidgetProps {
  onStartDemo: () => void;
}

export default function DemoWidget({ onStartDemo }: DemoWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Widget Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2, type: 'spring', stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full shadow-2xl shadow-teal-500/50 flex items-center justify-center group"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Pulse Ring */}
        <div className="absolute inset-0 rounded-full bg-teal-500 animate-ping opacity-20" />
      </motion.button>

      {/* Widget Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 z-50 w-96 glass-solid rounded-2xl border border-teal-400/30 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-teal-500 to-cyan-500 p-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-white">Try AI Avatar Now</h3>
                  <p className="text-xs text-white/80">Experience it live in 30 seconds</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm font-medium">Demo Ready</span>
                </div>
                <p className="text-sm text-white/70 mb-4">
                  See how AI avatars can transform your customer interactions. No signup required.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="glass p-3 rounded-lg">
                  <div className="text-2xl font-bold text-teal-400">30s</div>
                  <div className="text-xs text-white/60">Quick Demo</div>
                </div>
                <div className="glass p-3 rounded-lg">
                  <div className="text-2xl font-bold text-cyan-400">Free</div>
                  <div className="text-xs text-white/60">No Card Needed</div>
                </div>
              </div>

              {/* CTA Button */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  onStartDemo();
                }}
                className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 py-3 rounded-xl font-semibold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                <Mic className="w-5 h-5" />
                Start Interactive Demo
              </button>

              <p className="text-xs text-center text-white/50 mt-3">
                Works best with microphone enabled
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
