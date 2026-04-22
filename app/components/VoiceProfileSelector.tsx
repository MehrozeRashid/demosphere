'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones, ChevronDown } from 'lucide-react';
import { VoiceProfile, VOICE_PROFILES } from '../lib/voiceEngine';

interface VoiceProfileSelectorProps {
  currentProfile: string;
  onProfileChange: (profileName: string) => void;
  disabled?: boolean;
}

export default function VoiceProfileSelector({ 
  currentProfile, 
  onProfileChange, 
  disabled 
}: VoiceProfileSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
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

  const profileCategories = {
    all: 'All Voices',
    professional: 'Professional',
    sales: 'Sales & Marketing', 
    support: 'Customer Support',
    education: 'Education & Training',
    international: 'International'
  };

  const categorizedProfiles = {
    professional: ['corporateExecutive', 'technicalExpert'],
    sales: ['salesConsultant'],
    support: ['customerService', 'supportAgent'],
    education: ['tutor'],
    international: ['ukConsultant', 'indianSupport']
  };

  const getProfilesByCategory = (category: string) => {
    if (category === 'all') {
      return Object.keys(VOICE_PROFILES);
    }
    return categorizedProfiles[category as keyof typeof categorizedProfiles] || [];
  };

  const getProfileDisplayInfo = (profileName: string) => {
    const profile = VOICE_PROFILES[profileName];
    if (!profile) return null;

    const icons = {
      corporateExecutive: '👔',
      customerService: '🎧',
      technicalExpert: '🔧',
      salesConsultant: '💼',
      supportAgent: '🤝',
      tutor: '📚',
      ukConsultant: '🇬🇧',
      indianSupport: '🇮🇳'
    };

    const names = {
      corporateExecutive: 'Corporate Executive',
      customerService: 'Customer Service',
      technicalExpert: 'Technical Expert',
      salesConsultant: 'Sales Consultant',
      supportAgent: 'Support Agent',
      tutor: 'Educational Tutor',
      ukConsultant: 'UK Consultant',
      indianSupport: 'Indian Support'
    };

    return {
      icon: icons[profileName as keyof typeof icons] || '🎤',
      name: names[profileName as keyof typeof names] || profileName,
      profile
    };
  };

  const currentProfileInfo = getProfileDisplayInfo(currentProfile);

  return (
    <div className="relative w-full max-w-md" ref={dropdownRef}>
      {/* Current Selection Display */}
      <motion.button
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        disabled={disabled}
        className={`
          w-full glass p-4 rounded-xl flex items-center justify-between
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/20 cursor-pointer'}
          transition-all duration-200
        `}
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal-500/20">
            <Headphones className="w-6 h-6 text-teal-400" />
          </div>
          <div className="text-left">
            <div className="font-semibold">{currentProfileInfo?.name}</div>
            <div className="text-xs text-white/60">
              {currentProfileInfo?.profile.voiceRange} • {currentProfileInfo?.profile.accent.toUpperCase()} • {currentProfileInfo?.profile.tone}
            </div>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-white/60" />
        </motion.div>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-xl p-4 z-[9999] max-h-96 overflow-y-auto custom-scrollbar shadow-2xl"
            style={{ position: 'absolute' }}
          >
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-4 pb-3 border-b border-white/20">
              {Object.entries(profileCategories).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`
                    px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200
                    ${selectedCategory === key 
                      ? 'bg-teal-500 text-white' 
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }
                  `}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Voice Profiles */}
            <div className="space-y-2">
              {getProfilesByCategory(selectedCategory).map((profileName) => {
                const info = getProfileDisplayInfo(profileName);
                if (!info) return null;

                return (
                  <motion.button
                    key={profileName}
                    whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                    onClick={() => {
                      onProfileChange(profileName);
                      setIsOpen(false);
                    }}
                    className={`
                      w-full text-left p-3 rounded-lg transition-all duration-200
                      ${currentProfile === profileName 
                        ? 'bg-teal-500/30 border border-teal-400' 
                        : 'hover:bg-white/10'
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-white/10">
                        <Headphones className="w-5 h-5 text-white/70" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-white">{info.name}</div>
                        <div className="text-xs text-white/60 mt-1">
                          <span className="inline-block mr-3">
                            {info.profile.voiceRange}
                          </span>
                          <span className="inline-block mr-3">
                            {info.profile.accent.toUpperCase()}
                          </span>
                          <span className="inline-block">
                            {info.profile.tone}
                          </span>
                        </div>
                        <div className="text-xs text-white/50 mt-1">
                          {info.profile.vocabularyLevel} vocabulary • {info.profile.ctaStyle}
                        </div>
                      </div>
                      {currentProfile === profileName && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="status-dot"
                        />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Voice Customization Hint */}
            <div className="mt-4 pt-3 border-t border-white/20">
              <div className="text-xs text-white/50 text-center flex items-center justify-center gap-2">
                <Headphones className="w-3 h-3" />
                Each voice profile includes customized tone, accent, and vocabulary
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}