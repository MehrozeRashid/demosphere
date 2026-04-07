'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AvatarAppearance, BrandAlignment, AVATAR_PROFILES, AvatarEngine } from '../lib/avatarEngine';

interface AvatarCustomizerProps {
  currentAppearance: AvatarAppearance;
  onAppearanceChange: (appearance: AvatarAppearance) => void;
  disabled?: boolean;
}

export default function AvatarCustomizer({ 
  currentAppearance, 
  onAppearanceChange, 
  disabled 
}: AvatarCustomizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'presets' | 'customize' | 'brand'>('presets');
  const [customAppearance, setCustomAppearance] = useState<AvatarAppearance>(
    currentAppearance
  );
  const [brandAlignment, setBrandAlignment] = useState<BrandAlignment>({
    primaryColor: '#3498db',
    secondaryColor: '#2c3e50',
    accentColor: '#e74c3c',
    brandPersonality: 'friendly',
    industry: 'technology',
    targetAudience: 'general'
  });
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const avatarEngineRef = useRef<AvatarEngine | null>(null);

  // Update appearance when it changes from parent
  useEffect(() => {
    setCustomAppearance(currentAppearance);
  }, [currentAppearance]);

  // Initialize avatar engine
  useEffect(() => {
    if (canvasRef.current) {
      avatarEngineRef.current = new AvatarEngine(customAppearance, brandAlignment);
      avatarEngineRef.current.initializeCanvas(canvasRef.current);
    }
  }, []);

  // Update avatar when appearance changes
  useEffect(() => {
    if (avatarEngineRef.current) {
      avatarEngineRef.current.setAppearance(customAppearance);
      avatarEngineRef.current.setBrandAlignment(brandAlignment);
    }
  }, [customAppearance, brandAlignment]);

  const profileCategories = {
    professional: [
      { id: 'corporateExecutive', name: 'Corporate Executive', icon: '👔' },
      { id: 'professionalConsultant', name: 'Professional Consultant', icon: '💼' },
      { id: 'technicalExpert', name: 'Technical Expert', icon: '🔧' }
    ],
    customerService: [
      { id: 'friendlySupport', name: 'Friendly Support', icon: '😊' },
      { id: 'technicalExpert', name: 'Technical Expert', icon: '🛠️' }
    ],
    sales: [
      { id: 'salesRepresentative', name: 'Sales Representative', icon: '💰' }
    ],
    healthcare: [
      { id: 'healthcareProvider', name: 'Healthcare Provider', icon: '👩‍⚕️' }
    ],
    education: [
      { id: 'educator', name: 'Educator', icon: '👨‍🏫' }
    ],
    international: [
      { id: 'globalConsultant', name: 'Global Consultant', icon: '🌍' }
    ]
  };

  const updateCustomAppearance = (updates: Partial<AvatarAppearance>) => {
    const newAppearance = { ...customAppearance, ...updates };
    setCustomAppearance(newAppearance);
    onAppearanceChange(newAppearance);
  };

  const updateBrandAlignment = (updates: Partial<BrandAlignment>) => {
    setBrandAlignment(prev => ({ ...prev, ...updates }));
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
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-xl">👤</span>
          </div>
          <div className="text-left">
            <div className="font-semibold">Avatar Customization</div>
            <div className="text-xs text-white/60">
              Layer 2 - Advanced Avatar System
            </div>
          </div>
        </div>
        <span className="text-white/60">
          ▼
        </span>
      </button>

      {/* Customization Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 left-0 right-0 glass-solid rounded-xl p-4 z-50 max-h-96 overflow-y-auto custom-scrollbar shadow-2xl"
          >
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-4 pb-3 border-b border-white/20">
              {[
                { id: 'presets', label: 'Presets', icon: '👥' },
                { id: 'customize', label: 'Customize', icon: '🎨' },
                { id: 'brand', label: 'Brand', icon: '🏢' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`
                    px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center gap-2
                    ${activeTab === tab.id 
                      ? 'bg-purple-500 text-white' 
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                    }
                  `}
                >
                  <span>{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Avatar Preview */}
            <div className="mb-4 flex justify-center">
              <div className="glass p-3 rounded-lg">
                <canvas
                  ref={canvasRef}
                  width={120}
                  height={150}
                  className="rounded-lg"
                />
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'presets' && (
              <div className="space-y-3">
                {Object.entries(profileCategories).map(([category, profiles]) => (
                  <div key={category}>
                    <div className="text-xs font-medium text-white/50 uppercase tracking-wide mb-2">
                      {category.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <div className="space-y-2">
                      {profiles.map(profile => (
                        <motion.button
                          key={profile.id}
                          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                          onClick={() => {
                            const newAppearance = AVATAR_PROFILES[profile.id];
                            setCustomAppearance(newAppearance);
                            onAppearanceChange(newAppearance);
                          }}
                          className={`
                            w-full text-left p-3 rounded-lg transition-all flex items-center gap-3
                            ${JSON.stringify(currentAppearance) === JSON.stringify(AVATAR_PROFILES[profile.id])
                              ? 'bg-purple-500/30 border border-purple-400' 
                              : 'hover:bg-white/10'
                            }
                          `}
                        >
                          <span className="text-xl">{profile.icon}</span>
                          <div className="flex-1">
                            <div className="font-medium text-white text-sm">{profile.name}</div>
                          </div>
                          {JSON.stringify(currentAppearance) === JSON.stringify(AVATAR_PROFILES[profile.id]) && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-2 h-2 bg-purple-400 rounded-full"
                            />
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'customize' && (
              <div className="space-y-4">
                {/* Avatar Type */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Avatar Type</label>
                  <div className="flex gap-2">
                    {['male', 'female', 'gender-neutral'].map(type => (
                      <button
                        key={type}
                        onClick={() => updateCustomAppearance({ avatarType: type as any })}
                        className={`
                          px-3 py-2 rounded-lg text-xs transition-all
                          ${customAppearance.avatarType === type
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }
                        `}
                      >
                        {type.replace('-', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Skin Tone */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Skin Tone</label>
                  <div className="flex gap-2">
                    {['light', 'medium', 'dark'].map(tone => (
                      <button
                        key={tone}
                        onClick={() => updateCustomAppearance({ skinTone: tone as any })}
                        className={`
                          w-8 h-8 rounded-full border-2 transition-all
                          ${customAppearance.skinTone === tone
                            ? 'border-purple-400 scale-110'
                            : 'border-white/30 hover:border-white/50'
                          }
                        `}
                        style={{
                          backgroundColor: tone === 'light' ? '#FDBCB4' : 
                                         tone === 'medium' ? '#E1A95F' : '#8D5524'
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Hair Style */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Hair Style</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['short', 'medium', 'long', 'bald'].map(style => (
                      <button
                        key={style}
                        onClick={() => updateCustomAppearance({ hairStyle: style as any })}
                        className={`
                          px-3 py-2 rounded-lg text-xs transition-all
                          ${customAppearance.hairStyle === style
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }
                        `}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clothing Style */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Clothing</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'business-suit', name: 'Business Suit' },
                      { id: 'blazer', name: 'Blazer' },
                      { id: 'branded-tshirt', name: 'T-Shirt' },
                      { id: 'casual', name: 'Casual' }
                    ].map(clothing => (
                      <button
                        key={clothing.id}
                        onClick={() => updateCustomAppearance({ clothingStyle: clothing.id as any })}
                        className={`
                          px-3 py-2 rounded-lg text-xs transition-all
                          ${customAppearance.clothingStyle === clothing.id
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }
                        `}
                      >
                        {clothing.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Expression Style */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Expression</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['neutral', 'friendly', 'confident', 'professional', 'energetic'].map(expression => (
                      <button
                        key={expression}
                        onClick={() => updateCustomAppearance({ expressionStyle: expression as any })}
                        className={`
                          px-3 py-2 rounded-lg text-xs transition-all
                          ${customAppearance.expressionStyle === expression
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }
                        `}
                      >
                        {expression}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'brand' && (
              <div className="space-y-4">
                {/* Brand Personality */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Brand Personality</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['professional', 'friendly', 'premium', 'casual', 'innovative'].map(personality => (
                      <button
                        key={personality}
                        onClick={() => updateBrandAlignment({ brandPersonality: personality as any })}
                        className={`
                          px-3 py-2 rounded-lg text-xs transition-all
                          ${brandAlignment.brandPersonality === personality
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }
                        `}
                      >
                        {personality}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Industry */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Industry</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['finance', 'healthcare', 'technology', 'retail', 'education', 'consulting'].map(industry => (
                      <button
                        key={industry}
                        onClick={() => updateBrandAlignment({ industry: industry as any })}
                        className={`
                          px-3 py-2 rounded-lg text-xs transition-all
                          ${brandAlignment.industry === industry
                            ? 'bg-purple-500 text-white'
                            : 'bg-white/10 text-white/70 hover:bg-white/20'
                          }
                        `}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brand Colors */}
                <div>
                  <label className="text-xs font-medium text-white/70 block mb-2">Primary Color</label>
                  <div className="flex gap-2">
                    {['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c'].map(color => (
                      <button
                        key={color}
                        onClick={() => updateBrandAlignment({ primaryColor: color })}
                        className={`
                          w-8 h-8 rounded-full border-2 transition-all
                          ${brandAlignment.primaryColor === color
                            ? 'border-white scale-110'
                            : 'border-white/30 hover:border-white/50'
                          }
                        `}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Apply Button */}
            <div className="mt-4 pt-3 border-t border-white/20">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg transition-all"
              >
                Apply Changes
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}