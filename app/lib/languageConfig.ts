// Language Configuration System
// Supports multiple languages for speech recognition and AI responses

export interface LanguageConfig {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  speechRecognitionCode: string;
  voiceGender: 'male' | 'female';
  rtl: boolean; // Right-to-left text direction
}

export const SUPPORTED_LANGUAGES: Record<string, LanguageConfig> = {
  'en-US': {
    code: 'en-US',
    name: 'English (US)',
    nativeName: 'English',
    flag: '🇺🇸',
    speechRecognitionCode: 'en-US',
    voiceGender: 'female',
    rtl: false
  },
  'en-GB': {
    code: 'en-GB',
    name: 'English (UK)',
    nativeName: 'English',
    flag: '🇬🇧',
    speechRecognitionCode: 'en-GB',
    voiceGender: 'female',
    rtl: false
  },
  'ar-SA': {
    code: 'ar-SA',
    name: 'Arabic (Saudi)',
    nativeName: 'العربية',
    flag: '🇸🇦',
    speechRecognitionCode: 'ar-SA',
    voiceGender: 'male',
    rtl: true
  },
  'ar-AE': {
    code: 'ar-AE',
    name: 'Arabic (UAE)',
    nativeName: 'العربية',
    flag: '🇦🇪',
    speechRecognitionCode: 'ar-AE',
    voiceGender: 'male',
    rtl: true
  },
  'es-ES': {
    code: 'es-ES',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    speechRecognitionCode: 'es-ES',
    voiceGender: 'female',
    rtl: false
  },
  'fr-FR': {
    code: 'fr-FR',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    speechRecognitionCode: 'fr-FR',
    voiceGender: 'female',
    rtl: false
  },
  'de-DE': {
    code: 'de-DE',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    speechRecognitionCode: 'de-DE',
    voiceGender: 'female',
    rtl: false
  },
  'zh-CN': {
    code: 'zh-CN',
    name: 'Chinese (Simplified)',
    nativeName: '中文',
    flag: '🇨🇳',
    speechRecognitionCode: 'zh-CN',
    voiceGender: 'female',
    rtl: false
  },
  'ja-JP': {
    code: 'ja-JP',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    speechRecognitionCode: 'ja-JP',
    voiceGender: 'female',
    rtl: false
  },
  'hi-IN': {
    code: 'hi-IN',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    flag: '🇮🇳',
    speechRecognitionCode: 'hi-IN',
    voiceGender: 'female',
    rtl: false
  }
};

export function getLanguageConfig(code: string): LanguageConfig {
  return SUPPORTED_LANGUAGES[code] || SUPPORTED_LANGUAGES['en-US'];
}

export function getLanguageList(): LanguageConfig[] {
  return Object.values(SUPPORTED_LANGUAGES);
}

// Get system prompt instruction for language
export function getLanguageInstruction(languageCode: string): string {
  const config = getLanguageConfig(languageCode);
  
  if (config.code.startsWith('ar')) {
    return `IMPORTANT: Respond in Arabic (العربية). Use proper Arabic grammar and script. Be culturally appropriate for Arabic-speaking users.`;
  } else if (config.code.startsWith('es')) {
    return `IMPORTANT: Respond in Spanish (Español). Use proper Spanish grammar.`;
  } else if (config.code.startsWith('fr')) {
    return `IMPORTANT: Respond in French (Français). Use proper French grammar.`;
  } else if (config.code.startsWith('de')) {
    return `IMPORTANT: Respond in German (Deutsch). Use proper German grammar.`;
  } else if (config.code.startsWith('zh')) {
    return `IMPORTANT: Respond in Simplified Chinese (中文). Use proper Chinese characters.`;
  } else if (config.code.startsWith('ja')) {
    return `IMPORTANT: Respond in Japanese (日本語). Use proper Japanese characters.`;
  } else if (config.code.startsWith('hi')) {
    return `IMPORTANT: Respond in Hindi (हिन्दी). Use proper Hindi script.`;
  } else {
    return `IMPORTANT: Respond in English. Use clear, professional language.`;
  }
}
