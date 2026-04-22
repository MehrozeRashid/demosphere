'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, ChevronDown } from 'lucide-react';

interface AIConfigSelectorProps {
  onConfigChange: (config: string) => void;
  currentConfig: string;
}

export default function AIConfigSelector({ onConfigChange, currentConfig }: AIConfigSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const configs = [
    { id: 'default', name: 'Demo Assistant', icon: Bot, description: 'Helps with the demo and tech questions' },
    { id: 'customerService', name: 'Customer Service', icon: Bot, description: 'Professional customer support' },
    { id: 'tutor', name: 'Educational Tutor', icon: Bot, description: 'Helps with learning and homework' },
  ];

  const currentConfigData = configs.find(c => c.id === currentConfig) || configs[0];
  const IconComponent = currentConfigData.icon;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Current Config Display */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(!isOpen)}
        className="glass px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-white/20 transition-all duration-200"
      >
        <div className="p-1 rounded bg-teal-500/20">
          <IconComponent className="w-4 h-4 text-teal-400" />
        </div>
        <span>{currentConfigData.name}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </motion.button>

      {/* Dropdown Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.15 }}
          className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-lg p-2 z-[9999] min-w-64 shadow-2xl"
          style={{ position: 'absolute' }}
        >
          {configs.map((config) => {
            const ConfigIcon = config.icon;
            return (
              <motion.button
                key={config.id}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                onClick={() => {
                  onConfigChange(config.id);
                  setIsOpen(false);
                }}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                  currentConfig === config.id ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-teal-500/20">
                    <ConfigIcon className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <div className="font-medium text-white">{config.name}</div>
                    <div className="text-xs text-white/60 mt-1">{config.description}</div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}