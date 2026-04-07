'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
    <div className="relative w-full max-w-md">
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
          <span className="text-2xl">{currentProfileInfo?.icon}</span>
          <div className="text-left">
            <div className="font-semibold">{currentProfileInfo?.name}</div>
            <div className="text-xs text-white/60">
              {currentProfileInfo?.profile.voiceRange} • {currentProfileInfo?.profile.accent.toUpperCase()} • {currentProfileInfo?.profile.tone}
            </div>
          </div>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-white/60"
        >
          ▼
        </motion.span>
      </motion.button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-xl p-4 z-50 max-h-96 overflow-y-auto custom-scrollbar shadow-2xl"
          >
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-4 pb-3 border-b border-white/20">
              {Object.entries(profileCategories).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`
                    px-3 py-1 rounded-lg text-xs font-medium transition-all
                    ${selectedCategory === key 
                      ? 'bg-purple-500 text-white' 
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
                      w-full text-left p-3 rounded-lg transition-all
                      ${currentProfile === profileName 
                        ? 'bg-purple-500/30 border border-purple-400' 
                        : 'hover:bg-white/10'
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-xl">{info.icon}</span>
                      <div className="flex-1">
                        <div className="font-medium text-white">{info.name}</div>
                        <div className="text-xs text-white/60 mt-1">
                          <span className="inline-block mr-3">
                            🎭 {info.profile.voiceRange}
                          </span>
                          <span className="inline-block mr-3">
                            🌍 {info.profile.accent.toUpperCase()}
                          </span>
                          <span className="inline-block">
                            💬 {info.profile.tone}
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
                          className="w-2 h-2 bg-purple-400 rounded-full mt-2"
                        />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Voice Customization Hint */}
            <div className="mt-4 pt-3 border-t border-white/20">
              <div className="text-xs text-white/50 text-center">
                💡 Each voice profile includes customized tone, accent, and vocabulary
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}