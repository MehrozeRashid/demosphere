'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Bot, Mic, Globe, BookOpen, Monitor, Camera, Check } from 'lucide-react';
import AIConfigSelector from './AIConfigSelector';
import VoiceProfileSelector from './VoiceProfileSelector';
import LanguageSelector from './LanguageSelector';
import KnowledgeBaseManager from './KnowledgeBaseManager';
import CustomAvatarUploader from './CustomAvatarUploader';

interface ConfigPanelProps {
  isOpen: boolean;
  onClose: () => void;
  aiConfig: string;
  onAiConfigChange: (config: string) => void;
  voiceProfile: string;
  onVoiceProfileChange: (profile: string) => void;
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
  customAvatarImage: string;
  onAvatarImageChange: (image: string) => void;
  enableBrowserDemo: boolean;
  onBrowserDemoChange: (enabled: boolean) => void;
  knowledgeBaseContent: string;
  onKnowledgeBaseUpdate: () => void;
}

export default function ConfigPanel({
  isOpen,
  onClose,
  aiConfig,
  onAiConfigChange,
  voiceProfile,
  onVoiceProfileChange,
  selectedLanguage,
  onLanguageChange,
  customAvatarImage,
  onAvatarImageChange,
  enableBrowserDemo,
  onBrowserDemoChange,
  knowledgeBaseContent,
  onKnowledgeBaseUpdate
}: ConfigPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-2xl glass-solid border-l border-white/10 z-[110] overflow-y-auto custom-scrollbar"
          >
            {/* Header */}
            <div className="sticky top-0 glass-solid border-b border-white/10 px-6 py-4 flex items-center justify-between z-[120]">
              <h2 className="text-2xl font-bold text-teal-400">Configuration</h2>
              <button
                onClick={onClose}
                className="glass p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-8">
              {/* AI Configuration */}
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.05 }}
                className="glass p-6 rounded-2xl relative z-[150] overflow-visible"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-teal-500/20">
                    <Bot className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">AI Personality</h3>
                    <p className="text-sm text-white/60">Choose how the AI responds</p>
                  </div>
                </div>
                <AIConfigSelector 
                  currentConfig={aiConfig}
                  onConfigChange={onAiConfigChange}
                />
              </motion.section>

              {/* Voice Profile */}
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.1 }}
                className="glass p-6 rounded-2xl relative z-[140] overflow-visible"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-teal-500/20">
                    <Mic className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Voice Profile</h3>
                    <p className="text-sm text-white/60">Select voice characteristics</p>
                  </div>
                </div>
                <VoiceProfileSelector
                  currentProfile={voiceProfile}
                  onProfileChange={onVoiceProfileChange}
                />
              </motion.section>

              {/* Language */}
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.15 }}
                className="glass p-6 rounded-2xl relative z-[130] overflow-visible"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-blue-500/20">
                    <Globe className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Language</h3>
                    <p className="text-sm text-white/60">Choose conversation language</p>
                  </div>
                </div>
                <LanguageSelector
                  currentLanguage={selectedLanguage}
                  onLanguageChange={onLanguageChange}
                />
              </motion.section>

              {/* Custom Avatar */}
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.2 }}
                className="glass p-6 rounded-2xl relative z-[120] overflow-visible"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-pink-500/20">
                    <Camera className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Custom Avatar</h3>
                    <p className="text-sm text-white/60">Upload your own avatar image</p>
                  </div>
                </div>
                <CustomAvatarUploader
                  currentImage={customAvatarImage}
                  onImageUpload={onAvatarImageChange}
                />
              </motion.section>

              {/* Browser Demo */}
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.25 }}
                className="glass p-6 rounded-2xl relative z-[110] overflow-visible"
              >
                <label className="flex items-start gap-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enableBrowserDemo}
                    onChange={(e) => onBrowserDemoChange(e.target.checked)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-purple-500/20">
                        <Monitor className="w-5 h-5 text-purple-400" />
                      </div>
                      <h3 className="text-lg font-semibold">Browser Demo Mode</h3>
                    </div>
                    <p className="text-sm text-white/60">
                      Enable AI to control a browser for product demonstrations
                    </p>
                  </div>
                </label>
              </motion.section>

              {/* Knowledge Base */}
              <motion.section
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.3 }}
                className="glass p-6 rounded-2xl relative z-[100] overflow-visible"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-green-500/20">
                    <BookOpen className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Knowledge Base</h3>
                    <p className="text-sm text-white/60">Train AI with your documents</p>
                  </div>
                </div>
                <KnowledgeBaseManager onUpdate={onKnowledgeBaseUpdate} />
                {knowledgeBaseContent && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-accent">
                    <Check className="w-4 h-4" />
                    <span>AI trained on your documents</span>
                  </div>
                )}
              </motion.section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
