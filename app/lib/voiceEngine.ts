// Layer 1 - Voice Engine Implementation
// Advanced voice customization and control system

export interface VoiceProfile {
  // Voice Range
  voiceRange: 'male' | 'female' | 'gender-neutral';
  
  // Age Styles
  ageStyle: 'adult' | 'elderly' | 'young-adult';
  
  // Accent Variety
  accent: 'us' | 'uk' | 'aus' | 'indian' | 'arabic' | 'canadian' | 'irish' | 'scottish';
  
  // Tone & Personality
  tone: 'professional' | 'friendly' | 'authoritative' | 'casual' | 'energetic' | 'calm' | 'empathetic';
  
  // Vocabulary Level
  vocabularyLevel: 'simple' | 'business' | 'technical' | 'expert' | 'academic';
  
  // Call-to-Action Style
  ctaStyle: 'soft-guidance' | 'direct-recommendation' | 'sales-close' | 'educational' | 'supportive';
  
  // Custom Voice Options
  customVoice?: {
    enabled: boolean;
    voiceCloneId?: string;
    brandAlignment: boolean;
  };
}

export interface VoiceSettings {
  // Speech Parameters
  rate: number; // 0.5 - 2.0
  pitch: number; // 0.5 - 2.0
  volume: number; // 0.0 - 1.0
  
  // Advanced Settings
  emphasis: 'none' | 'moderate' | 'strong';
  pauseDuration: 'short' | 'medium' | 'long';
  breathingPattern: 'natural' | 'minimal' | 'expressive';
  
  // Emotional Modulation
  emotionalRange: 'neutral' | 'expressive' | 'highly-expressive';
  contextualAdaptation: boolean;
}

// Predefined Voice Profiles
export const VOICE_PROFILES: Record<string, VoiceProfile> = {
  // Professional Profiles
  corporateExecutive: {
    voiceRange: 'male',
    ageStyle: 'adult',
    accent: 'us',
    tone: 'authoritative',
    vocabularyLevel: 'business',
    ctaStyle: 'direct-recommendation'
  },
  
  customerService: {
    voiceRange: 'female',
    ageStyle: 'adult',
    accent: 'us',
    tone: 'friendly',
    vocabularyLevel: 'business',
    ctaStyle: 'soft-guidance'
  },
  
  technicalExpert: {
    voiceRange: 'male',
    ageStyle: 'adult',
    accent: 'uk',
    tone: 'professional',
    vocabularyLevel: 'technical',
    ctaStyle: 'educational'
  },
  
  // Sales Profiles
  salesConsultant: {
    voiceRange: 'female',
    ageStyle: 'adult',
    accent: 'us',
    tone: 'energetic',
    vocabularyLevel: 'business',
    ctaStyle: 'sales-close'
  },
  
  // Support Profiles
  supportAgent: {
    voiceRange: 'gender-neutral',
    ageStyle: 'adult',
    accent: 'us',
    tone: 'empathetic',
    vocabularyLevel: 'simple',
    ctaStyle: 'supportive'
  },
  
  // Educational Profiles
  tutor: {
    voiceRange: 'female',
    ageStyle: 'adult',
    accent: 'us',
    tone: 'friendly',
    vocabularyLevel: 'academic',
    ctaStyle: 'educational'
  },
  
  // International Profiles
  ukConsultant: {
    voiceRange: 'male',
    ageStyle: 'adult',
    accent: 'uk',
    tone: 'professional',
    vocabularyLevel: 'business',
    ctaStyle: 'direct-recommendation'
  },
  
  indianSupport: {
    voiceRange: 'female',
    ageStyle: 'adult',
    accent: 'indian',
    tone: 'friendly',
    vocabularyLevel: 'business',
    ctaStyle: 'soft-guidance'
  }
};

export class VoiceEngine {
  private currentProfile: VoiceProfile;
  private voiceSettings: VoiceSettings;
  private speechSynthesis: SpeechSynthesis | null = null;
  private availableVoices: SpeechSynthesisVoice[] = [];
  private currentLanguage: string = 'en-US';
  
  constructor(profile: VoiceProfile = VOICE_PROFILES.customerService) {
    this.currentProfile = profile;
    this.voiceSettings = this.getDefaultSettings();
    
    // Only initialize on client side
    if (typeof window !== 'undefined') {
      this.speechSynthesis = window.speechSynthesis;
      this.initializeVoices();
    }
  }
  
  // Set language for voice selection
  setLanguage(languageCode: string): void {
    this.currentLanguage = languageCode;
    console.log('🌍 Voice engine language set to:', languageCode);
  }
  
  private getDefaultSettings(): VoiceSettings {
    return {
      rate: 1.0,
      pitch: 1.0,
      volume: 0.8,
      emphasis: 'moderate',
      pauseDuration: 'medium',
      breathingPattern: 'natural',
      emotionalRange: 'expressive',
      contextualAdaptation: true
    };
  }
  
  private async initializeVoices(): Promise<void> {
    if (!this.speechSynthesis) return;
    
    // Wait for voices to load
    return new Promise((resolve) => {
      const loadVoices = () => {
        this.availableVoices = this.speechSynthesis!.getVoices();
        if (this.availableVoices.length > 0) {
          resolve();
        } else {
          setTimeout(loadVoices, 100);
        }
      };
      
      if (this.speechSynthesis!.onvoiceschanged !== undefined) {
        this.speechSynthesis!.onvoiceschanged = loadVoices;
      }
      
      loadVoices();
    });
  }
  
  // Set voice profile
  setProfile(profileName: string): void {
    if (VOICE_PROFILES[profileName]) {
      this.currentProfile = VOICE_PROFILES[profileName];
      this.adjustSettingsForProfile();
    }
  }
  
  // Custom profile creation
  setCustomProfile(profile: VoiceProfile): void {
    this.currentProfile = profile;
    this.adjustSettingsForProfile();
  }
  
  private adjustSettingsForProfile(): void {
    // Adjust voice settings based on profile
    switch (this.currentProfile.tone) {
      case 'energetic':
        this.voiceSettings.rate = 1.1;
        this.voiceSettings.pitch = 1.1;
        this.voiceSettings.emphasis = 'strong';
        break;
      case 'calm':
        this.voiceSettings.rate = 0.9;
        this.voiceSettings.pitch = 0.95;
        this.voiceSettings.pauseDuration = 'long';
        break;
      case 'authoritative':
        this.voiceSettings.rate = 0.95;
        this.voiceSettings.pitch = 0.9;
        this.voiceSettings.emphasis = 'strong';
        break;
      case 'friendly':
        this.voiceSettings.rate = 1.0;
        this.voiceSettings.pitch = 1.05;
        this.voiceSettings.emotionalRange = 'expressive';
        break;
    }
    
    // Adjust for age style
    if (this.currentProfile.ageStyle === 'elderly') {
      this.voiceSettings.rate *= 0.9;
      this.voiceSettings.pauseDuration = 'long';
    }
  }
  
  // Find best matching voice
  private findBestVoice(): SpeechSynthesisVoice | null {
    if (this.availableVoices.length === 0) return null;
    
    console.log('🔍 Finding voice for language:', this.currentLanguage);
    console.log('📋 Available voices:', this.availableVoices.map(v => `${v.name} (${v.lang})`));
    
    // First priority: Match language exactly
    const languagePrefix = this.currentLanguage.split('-')[0]; // e.g., 'ar' from 'ar-SA'
    
    let bestVoice = this.availableVoices.find(voice => 
      voice.lang.toLowerCase().startsWith(languagePrefix.toLowerCase())
    );
    
    if (bestVoice) {
      console.log('✅ Found language match:', bestVoice.name, bestVoice.lang);
      return bestVoice;
    }
    
    // Second priority: Voice selection logic based on profile
    const preferences = this.getVoicePreferences();
    
    bestVoice = this.availableVoices.find(voice => 
      preferences.some(pref => 
        voice.name.toLowerCase().includes(pref.toLowerCase()) ||
        voice.lang.toLowerCase().includes(pref.toLowerCase())
      )
    );
    
    // Fallback to default
    if (!bestVoice) {
      bestVoice = this.availableVoices.find(voice => voice.default) || this.availableVoices[0];
    }
    
    console.log('🎵 Selected voice:', bestVoice?.name, bestVoice?.lang);
    return bestVoice;
  }
  
  private getVoicePreferences(): string[] {
    const preferences: string[] = [];
    
    // Add gender preferences
    if (this.currentProfile.voiceRange === 'female') {
      preferences.push('female', 'woman', 'samantha', 'alex', 'victoria');
    } else if (this.currentProfile.voiceRange === 'male') {
      preferences.push('male', 'man', 'daniel', 'thomas', 'fred');
    }
    
    // Add accent preferences
    switch (this.currentProfile.accent) {
      case 'uk':
        preferences.push('en-gb', 'british', 'uk', 'daniel', 'kate');
        break;
      case 'aus':
        preferences.push('en-au', 'australian', 'karen', 'lee');
        break;
      case 'indian':
        preferences.push('en-in', 'indian', 'rishi', 'lekha');
        break;
      case 'us':
      default:
        preferences.push('en-us', 'american', 'samantha', 'alex');
        break;
    }
    
    return preferences;
  }
  
  // Enhanced speak method with profile application
  async speak(text: string, options?: {
    interrupt?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (error: any) => void;
  }): Promise<void> {
    if (!this.speechSynthesis) {
      console.warn('❌ Speech synthesis not available');
      options?.onError?.(new Error('Speech synthesis not available'));
      return Promise.resolve();
    }

    console.log('🗣️ VoiceEngine.speak called with text:', text.substring(0, 50) + '...');

    // Always cancel any existing speech first
    this.speechSynthesis.cancel();
    
    // Small delay to ensure cancellation completes
    await new Promise(resolve => setTimeout(resolve, 50));

    return new Promise((resolve, reject) => {
      // Process text based on profile
      const processedText = this.processTextForProfile(text);
      console.log('📝 Processed text:', processedText.substring(0, 50) + '...');
      
      // Create utterance
      const utterance = new SpeechSynthesisUtterance(processedText);
      
      // Apply voice selection
      const selectedVoice = this.findBestVoice();
      if (selectedVoice) {
        utterance.voice = selectedVoice;
        console.log('🎵 Selected voice:', selectedVoice.name);
      } else {
        console.log('⚠️ No voice selected, using default');
      }
      
      // Apply voice settings
      utterance.rate = this.voiceSettings.rate;
      utterance.pitch = this.voiceSettings.pitch;
      utterance.volume = this.voiceSettings.volume;
      
      console.log('⚙️ Voice settings:', {
        rate: utterance.rate,
        pitch: utterance.pitch,
        volume: utterance.volume
      });
      
      // Event handlers
      utterance.onstart = () => {
        console.log('✅ Speech synthesis started');
        options?.onStart?.();
      };
      
      utterance.onend = () => {
        console.log('✅ Speech synthesis ended');
        options?.onEnd?.();
        resolve();
      };
      
      utterance.onerror = (error) => {
        console.error('❌ Speech synthesis error:', error);
        options?.onError?.(error);
        reject(error);
      };
      
      // Speak
      console.log('🚀 Starting speech synthesis...');
      this.speechSynthesis!.speak(utterance);
    });
  }
  
  private processTextForProfile(text: string): string {
    let processedText = text;
    
    // Adjust vocabulary level
    if (this.currentProfile.vocabularyLevel === 'simple') {
      processedText = this.simplifyLanguage(processedText);
    } else if (this.currentProfile.vocabularyLevel === 'technical') {
      processedText = this.enhanceTechnicalLanguage(processedText);
    }
    
    // Add pauses based on settings
    if (this.voiceSettings.pauseDuration === 'long') {
      processedText = processedText.replace(/\./g, '... ');
      processedText = processedText.replace(/,/g, ', ');
    }
    
    // Add emphasis markers
    if (this.voiceSettings.emphasis === 'strong') {
      processedText = this.addEmphasisMarkers(processedText);
    }
    
    return processedText;
  }
  
  private simplifyLanguage(text: string): string {
    // Simple word replacements for accessibility
    const replacements: Record<string, string> = {
      'utilize': 'use',
      'demonstrate': 'show',
      'facilitate': 'help',
      'implement': 'do',
      'comprehensive': 'complete'
    };
    
    let simplified = text;
    Object.entries(replacements).forEach(([complex, simple]) => {
      simplified = simplified.replace(new RegExp(complex, 'gi'), simple);
    });
    
    return simplified;
  }
  
  private enhanceTechnicalLanguage(text: string): string {
    // Add technical precision where appropriate
    return text.replace(/\bapp\b/gi, 'application')
               .replace(/\bAPI\b/g, 'Application Programming Interface')
               .replace(/\bUI\b/g, 'User Interface');
  }
  
  private addEmphasisMarkers(text: string): string {
    // Add SSML-like emphasis (browser support varies)
    return text.replace(/\b(important|critical|essential|key)\b/gi, '<emphasis level="strong">$1</emphasis>');
  }
  
  // Voice profile management
  getAvailableProfiles(): string[] {
    return Object.keys(VOICE_PROFILES);
  }
  
  getCurrentProfile(): VoiceProfile {
    return this.currentProfile;
  }
  
  getVoiceSettings(): VoiceSettings {
    return this.voiceSettings;
  }
  
  updateSettings(newSettings: Partial<VoiceSettings>): void {
    this.voiceSettings = { ...this.voiceSettings, ...newSettings };
  }
  
  // Stop current speech
  stop(): void {
    if (this.speechSynthesis) {
      this.speechSynthesis.cancel();
    }
  }
  
  // Check if speaking
  isSpeaking(): boolean {
    return this.speechSynthesis ? this.speechSynthesis.speaking : false;
  }
}