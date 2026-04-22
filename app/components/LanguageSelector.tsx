'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ChevronDown, Check } from 'lucide-react';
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
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentConfig = getLanguageConfig(currentLanguage);
  const languages = getLanguageList();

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

  // Group languages by region
  const languageGroups = {
    'English': languages.filter(l => l.code.startsWith('en')),
    'Arabic': languages.filter(l => l.code.startsWith('ar')),
    'European': languages.filter(l => ['es', 'fr', 'de'].some(prefix => l.code.startsWith(prefix))),
    'Asian': languages.filter(l => ['zh', 'ja', 'hi'].some(prefix => l.code.startsWith(prefix)))
  };

  return (
    <div className="relative w-full max-w-md" ref={dropdownRef}>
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
          <div className="p-2 rounded-lg bg-accent/20">
            <Globe className="w-6 h-6 text-accent" />
          </div>
          <div className="text-left">
            <div className="font-semibold">{currentConfig.name}</div>
            <div className="text-xs text-white/60">{currentConfig.nativeName}</div>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-white/60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Language Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-xl p-4 z-[9999] max-h-96 overflow-y-auto custom-scrollbar shadow-2xl"
            style={{ position: 'absolute' }}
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
                          w-full text-left p-3 rounded-lg transition-all duration-300 flex items-center gap-3
                          ${currentLanguage === lang.code
                            ? 'bg-accent/30 border border-accent'
                            : 'hover:bg-white/10'
                          }
                        `}
                      >
                        <div className="p-2 rounded-lg bg-white/10">
                          <Globe className="w-5 h-5 text-white/70" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-white text-sm">{lang.name}</div>
                          <div className="text-xs text-white/60">{lang.nativeName}</div>
                        </div>
                        {currentLanguage === lang.code && (
                          <Check className="w-5 h-5 text-accent" />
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
