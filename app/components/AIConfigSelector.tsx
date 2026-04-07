'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface AIConfigSelectorProps {
  onConfigChange: (config: string) => void;
  currentConfig: string;
}

export default function AIConfigSelector({ onConfigChange, currentConfig }: AIConfigSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const configs = [
    { id: 'default', name: 'Demo Assistant', icon: '🤖', description: 'Helps with the demo and tech questions' },
    { id: 'customerService', name: 'Customer Service', icon: '🎧', description: 'Professional customer support' },
    { id: 'tutor', name: 'Educational Tutor', icon: '📚', description: 'Helps with learning and homework' },
  ];

  const currentConfigData = configs.find(c => c.id === currentConfig) || configs[0];

  return (
    <div className="relative">
      {/* Current Config Display */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="glass px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-white/20 transition-all"
      >
        <span className="text-lg">{currentConfigData.icon}</span>
        <span>{currentConfigData.name}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-xs"
        >
          ▼
        </motion.span>
      </motion.button>

      {/* Dropdown Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-lg p-2 z-50 min-w-64 shadow-2xl"
        >
          {configs.map((config) => (
            <motion.button
              key={config.id}
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              onClick={() => {
                onConfigChange(config.id);
                setIsOpen(false);
              }}
              className={`w-full text-left p-3 rounded-lg transition-all ${
                currentConfig === config.id ? 'bg-white/20' : 'hover:bg-white/10'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-xl">{config.icon}</span>
                <div>
                  <div className="font-medium text-white">{config.name}</div>
                  <div className="text-xs text-white/60 mt-1">{config.description}</div>
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      )}
    </div>
  );
}