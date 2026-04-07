'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLanguageConfig, getLanguageList, LanguageConfig } from '../lib/languageConfig';

interface LanguageSelectorProps {
  currentLanguage: string;
  onLanguageChange: (languageCode: string) => void;
  disabled?: boolean;
}

export default function LanguageSelector({ 
  currentLanguage, 
  onLanguageChange, 
  disabled 
}: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const currentConfig = getLanguageConfig(currentLanguage);
  const languages = getLanguageList();

  // Group languages by region
  const languageGroups = {
    'English': languages.filter(l => l.code.startsWith('en')),
    'Arabic': languages.filter(l => l.code.startsWith('ar')),
    'European': languages.filter(l => ['es', 'fr', 'de'].some(prefix => l.code.startsWith(prefix))),
    'Asian': languages.filter(l => ['zh', 'ja', 'hi'].some(prefix => l.code.startsWith(prefix)))
  };

  return (
    <div className="relative w-full max-w-md">
      {/* Current Selection Display */}
      <button
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full glass p-4 rounded-xl flex items-center justify-between
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/20 cursor-pointer'}
          transition-colors
        `}
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-2xl">
            {currentConfig.flag}
          </div>
          <div className="text-left">
            <div className="font-semibold">{currentConfig.name}</div>
            <div className="text-xs text-white/60">{currentConfig.nativeName}</div>
          </div>
        </div>
        <span className="text-white/60">
          {isOpen ? '▲' : '▼'}
        </span>
      </button>

      {/* Language Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-xl p-4 z-50 max-h-96 overflow-y-auto custom-scrollbar shadow-2xl"
          >
            {Object.entries(languageGroups).map(([groupName, groupLanguages]) => {
              if (groupLanguages.length === 0) return null;
              
              return (
                <div key={groupName} className="mb-4 last:mb-0">
                  <div className="text-xs font-medium text-white/50 uppercase tracking-wide mb-2">
                    {groupName}
                  </div>
                  <div className="space-y-2">
                    {groupLanguages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          onLanguageChange(lang.code);
                          setIsOpen(false);
                        }}
                        className={`
                          w-full text-left p-3 rounded-lg transition-colors flex items-center gap-3
                          ${currentLanguage === lang.code
                            ? 'bg-blue-500/30 border border-blue-400'
                            : 'hover:bg-white/10'
                          }
                        `}
                      >
                        <span className="text-2xl">{lang.flag}</span>
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">{lang.name}</div>
                          <div className="text-xs text-white/60">{lang.nativeName}</div>
                        </div>
                        {currentLanguage === lang.code && (
                          <div className="w-2 h-2 bg-blue-400 rounded-full" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
