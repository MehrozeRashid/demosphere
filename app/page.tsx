'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './components/Avatar';
import ChatPanel from './components/ChatPanel';
import AIConfigSelector from './components/AIConfigSelector';
import ModeSelector, { ConversationMode } from './components/ModeSelector';
import VoiceProfileSelector from './components/VoiceProfileSelector';
import KnowledgeBaseManager from './components/KnowledgeBaseManager';
import LanguageSelector from './components/LanguageSelector';
import useSpeechRecognition from './hooks/useSpeechRecognition';
import { getSessionManager } from './lib/sessionManager';
import { VoiceEngine } from './lib/voiceEngine';
import { getKnowledgeBase } from './lib/knowledgeBase';
import { sendChatMessage } from './lib/apiClient';
import { getLanguageConfig } from './lib/languageConfig';

export type Message = {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export type DemoStatus = 'idle' | 'listening' | 'processing' | 'speaking';

export default function Home() {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<DemoStatus>('idle');
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);
  const [aiConfig, setAiConfig] = useState('default');
  const [conversationMode, setConversationMode] = useState<ConversationMode>('voice-avatar');
  const [voiceProfile, setVoiceProfile] = useState('customerService');
  const [sessionManager] = useState(() => getSessionManager());
  const [voiceEngine, setVoiceEngine] = useState<VoiceEngine | null>(null);
  const [knowledgeBaseContent, setKnowledgeBaseContent] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en-US');

  // Initialize voice engine on client side only
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const engine = new VoiceEngine();
      engine.setProfile(voiceProfile);
      engine.setLanguage(selectedLanguage);
      setVoiceEngine(engine);
      
      // Load knowledge base
      updateKnowledgeBase();
    }
  }, []);

  // Update voice engine language when language changes
  useEffect(() => {
    if (voiceEngine) {
      voiceEngine.setLanguage(selectedLanguage);
      console.log('🌍 Updated voice engine language to:', selectedLanguage);
    }
  }, [selectedLanguage, voiceEngine]);

  const updateKnowledgeBase = () => {
    const kb = getKnowledgeBase();
    // Use optimized version (max 8000 chars)
    const content = kb.getOptimizedKnowledgeBase(8000);
    setKnowledgeBaseContent(content);
    console.log('📚 Knowledge base updated, optimized length:', content.length);
  };

  // Handle voice profile changes
  const handleVoiceProfileChange = (profileName: string) => {
    setVoiceProfile(profileName);
    if (voiceEngine) {
      voiceEngine.setProfile(profileName);
    }
  };
  const { startListening, stopListening, isListening } = useSpeechRecognition({
    onResult: handleSpeechResult,
    onError: (error) => {
      console.error('Speech recognition error:', error);
      setStatus('listening');
    },
    lang: selectedLanguage // Use selected language for speech recognition
  });

  // Cleanup effect when demo becomes inactive
  useEffect(() => {
    if (!isActive) {
      // Ensure everything is stopped when demo is not active
      stopListening();
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        setCurrentAudio(null);
      }
      speechSynthesis.cancel();
    }
  }, [isActive]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      stopListening();
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      }
      speechSynthesis.cancel();
    };
  }, []);

  async function handleSpeechResult(transcript: string) {
    if (!transcript.trim() || !isActive) return;

    console.log('🎤 User said:', transcript);
    
    // Add user message
    const userMessage: Message = {
      role: 'user',
      content: transcript,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    
    // Stop listening and process
    stopListening();
    setStatus('processing');

    try {
      console.log('📡 Calling API with retry logic...');
      
      // Use optimized API client with retry and caching
      const data = await sendChatMessage(
        transcript, 
        aiConfig, 
        knowledgeBaseContent,
        selectedLanguage // Pass selected language
      );
      
      console.log('📨 API Response:', { text: data.text, hasAudio: !!data.audio });
      
      // Add AI message
      const aiMessage: Message = {
        role: 'assistant',
        content: data.text,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);

      // Play audio - use browser TTS if no audio returned
      if (data.audio && data.audio.length > 0) {
        console.log('🔊 Playing Groq audio...');
        await playAudioResponse(data.audio);
      } else {
        console.log('🗣️ Using browser TTS...');
        await speakWithBrowserTTS(data.text);
      }

    } catch (error: any) {
      console.error('❌ Error processing speech:', error);
      
      // User-friendly error messages
      let errorMessage = "I'm sorry, I encountered an error. Please try again.";
      
      if (error.status === 429) {
        errorMessage = "I'm experiencing high demand right now. Please wait a moment and try again.";
      } else if (error.message?.includes('network')) {
        errorMessage = "I'm having trouble connecting. Please check your internet and try again.";
      }
      
      const aiMessage: Message = {
        role: 'assistant',
        content: errorMessage,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      
      await speakWithBrowserTTS(errorMessage);
    }
  }

  async function playAudioResponse(audioBase64: string) {
    setStatus('speaking');

    return new Promise<void>((resolve) => {
      try {
        // Stop any current audio
        if (currentAudio) {
          currentAudio.pause();
          currentAudio.currentTime = 0;
        }

        const audio = new Audio(`data:audio/mp3;base64,${audioBase64}`);
        setCurrentAudio(audio);

        audio.onended = () => {
          console.log('Audio playback ended');
          setCurrentAudio(null);
          // Add a small delay before restarting listening
          setTimeout(() => {
            console.log('🎤 Attempting to restart speech recognition... isActive:', isActive);
            setStatus('listening');
            startListening();
          }, 500);
          resolve();
        };

        audio.onerror = () => {
          console.error('Audio playback error');
          setCurrentAudio(null);
          setTimeout(() => {
            console.log('🎤 Attempting to restart after audio error... isActive:', isActive);
            setStatus('listening');
            startListening();
          }, 500);
          resolve();
        };

        audio.play();
      } catch (error) {
        console.error('Error playing audio:', error);
        setCurrentAudio(null);
        setTimeout(() => {
          console.log('🎤 Attempting to restart after catch error... isActive:', isActive);
          setStatus('listening');
          startListening();
        }, 500);
        resolve();
      }
    });
  }

  async function speakWithBrowserTTS(text: string) {
    console.log('🗣️ Starting browser TTS for:', text.substring(0, 50) + '...');
    setStatus('speaking');

    // Cancel any existing speech first
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    // Try VoiceEngine first
    if (!voiceEngine) {
      console.error('❌ Voice engine not initialized, using basic TTS');
      return speakWithBasicTTS(text);
    }

    try {
      let hasCompleted = false;
      
      await voiceEngine.speak(text, {
        interrupt: true,
        onStart: () => {
          console.log('✅ Voice engine started speaking');
        },
        onEnd: () => {
          if (hasCompleted) return; // Prevent double execution
          hasCompleted = true;
          console.log('✅ Voice engine finished speaking');
          setTimeout(() => {
            console.log('🎤 Restarting speech recognition...');
            setStatus('listening');
            startListening();
          }, 500);
        },
        onError: (error) => {
          if (hasCompleted) return; // Prevent double execution
          hasCompleted = true;
          console.error('❌ Voice engine error:', error);
          // Don't call fallback here, just restart listening
          setTimeout(() => {
            console.log('🎤 Restarting after voice error...');
            setStatus('listening');
            startListening();
          }, 500);
        }
      });
    } catch (error) {
      console.error('❌ Voice engine exception:', error);
      // Use basic TTS as fallback
      await speakWithBasicTTS(text);
    }
  }

  // Separate basic TTS function
  async function speakWithBasicTTS(text: string) {
    return new Promise<void>((resolve) => {
      console.log('🔄 Using basic browser TTS');
      
      // Cancel any existing speech
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 0.8;
      
      // Try to find a voice for the selected language
      const voices = speechSynthesis.getVoices();
      const languagePrefix = selectedLanguage.split('-')[0]; // e.g., 'ar' from 'ar-SA'
      const matchingVoice = voices.find(voice => 
        voice.lang.toLowerCase().startsWith(languagePrefix.toLowerCase())
      );
      
      if (matchingVoice) {
        utterance.voice = matchingVoice;
        utterance.lang = selectedLanguage;
        console.log('✅ Using voice:', matchingVoice.name, matchingVoice.lang);
      } else {
        utterance.lang = selectedLanguage;
        console.log('⚠️ No matching voice found, using default with lang:', selectedLanguage);
      }
      
      utterance.onstart = () => {
        console.log('✅ Basic TTS started');
      };
      
      utterance.onend = () => {
        console.log('✅ Basic TTS ended');
        setTimeout(() => {
          console.log('🎤 Restarting speech recognition...');
          setStatus('listening');
          startListening();
        }, 500);
        resolve();
      };
      
      utterance.onerror = (error) => {
        console.error('❌ Basic TTS error:', error);
        setTimeout(() => {
          console.log('🎤 Restarting after TTS error...');
          setStatus('listening');
          startListening();
        }, 500);
        resolve();
      };
      
      speechSynthesis.speak(utterance);
    });
  }

  async function startDemo() {
    try {
      // Request microphone permission
      await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Initialize session with framework
      const sessionId = await sessionManager.startSession();
      await sessionManager.setMode(conversationMode);
      
      setIsActive(true);
      setStatus('speaking');

      // Get language-specific greeting
      const langConfig = getLanguageConfig(selectedLanguage);
      let greeting = "Hi there! I'm your AI assistant.";
      
      if (selectedLanguage.startsWith('ar')) {
        greeting = "مرحباً! أنا مساعدك الذكي. كيف يمكنني مساعدتك؟";
      } else if (selectedLanguage.startsWith('es')) {
        greeting = "¡Hola! Soy tu asistente de IA. ¿Cómo puedo ayudarte?";
      } else if (selectedLanguage.startsWith('fr')) {
        greeting = "Bonjour! Je suis votre assistant IA. Comment puis-je vous aider?";
      } else if (selectedLanguage.startsWith('de')) {
        greeting = "Hallo! Ich bin dein KI-Assistent. Wie kann ich dir helfen?";
      } else if (selectedLanguage.startsWith('zh')) {
        greeting = "你好！我是你的AI助手。我能帮你什么？";
      } else if (selectedLanguage.startsWith('ja')) {
        greeting = "こんにちは！私はあなたのAIアシスタントです。";
      } else if (selectedLanguage.startsWith('hi')) {
        greeting = "नमस्ते! मैं आपका AI सहायक हूं।";
      } else {
        // English greetings based on mode
        switch (conversationMode) {
          case 'voice-only':
            greeting = "Welcome to voice-only mode! I'll respond with just audio. Ask me anything!";
            break;
          case 'voice-avatar':
            greeting = "Hi there! I'm your AI assistant with full avatar interaction. Ask me anything!";
            break;
          case 'presentation':
            greeting = "Welcome to presentation mode! I can guide you through demos and presentations.";
            break;
          case 'expert':
            greeting = "Expert mode activated! I'm ready for detailed technical discussions.";
            break;
        }
      }

      const greetingMessage: Message = {
        role: 'assistant',
        content: greeting,
        timestamp: new Date()
      };
      setMessages([greetingMessage]);

      // Speak greeting
      await speakWithBrowserTTS(greeting);

    } catch (error) {
      console.error('Error starting demo:', error);
      alert('Microphone access is required for this demo. Please grant permission and try again.');
    }
  }

  function endDemo() {
    stopListening();
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }
    speechSynthesis.cancel();
    
    // End framework session
    sessionManager.endSession();
    
    setIsActive(false);
    setMessages([]);
    setStatus('idle');
    setCurrentAudio(null);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {!isActive ? (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-center max-w-2xl"
          >
            {/* Free Demo Badge */}
            <div className="inline-block mb-6">
              <span className="glass px-4 py-2 rounded-full text-sm font-medium">
                ✨ Free Demo - No Credit Card Required
              </span>
            </div>

            {/* Title */}
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-300 bg-clip-text text-transparent">
              AI Avatar Demo
            </h1>

            {/* Description */}
            <p className="text-xl text-white/80 mb-8">
              Experience real-time voice conversations with an AI-powered animated avatar.
              Just click start and begin talking!
            </p>

            {/* Feature Badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <span className="glass px-4 py-2 rounded-lg">🎙️ Voice Input</span>
              <span className="glass px-4 py-2 rounded-lg">🤖 AI Powered</span>
              <span className="glass px-4 py-2 rounded-lg">👾 Animated Avatar</span>
            </div>

            {/* Mode Selection */}
            <div className="mb-8">
              <ModeSelector
                currentMode={conversationMode}
                onModeChange={setConversationMode}
              />
            </div>

            {/* AI Configuration Selector */}
            <div className="mb-6">
              <div className="text-sm text-white/60 mb-3">Choose AI Personality:</div>
              <AIConfigSelector 
                currentConfig={aiConfig}
                onConfigChange={setAiConfig}
              />
            </div>

            {/* Voice Profile Selector */}
            <div className="mb-8">
              <div className="text-sm text-white/60 mb-3">Select Voice Profile:</div>
              <VoiceProfileSelector
                currentProfile={voiceProfile}
                onProfileChange={handleVoiceProfileChange}
              />
            </div>

            {/* Language Selector */}
            <div className="mb-8">
              <div className="text-sm text-white/60 mb-3">Select Language:</div>
              <LanguageSelector
                currentLanguage={selectedLanguage}
                onLanguageChange={setSelectedLanguage}
              />
            </div>

            {/* Knowledge Base Manager */}
            <div className="mb-8">
              <div className="text-sm text-white/60 mb-3">Upload Training Documents:</div>
              <KnowledgeBaseManager onUpdate={updateKnowledgeBase} />
              {knowledgeBaseContent && (
                <div className="mt-2 text-xs text-green-400 flex items-center gap-2">
                  <span>✓</span>
                  <span>AI trained on your documents - Ready to answer questions</span>
                </div>
              )}
            </div>

            {/* Start Button */}
            <button
              onClick={startDemo}
              className="glass px-12 py-4 rounded-full text-xl font-semibold hover:bg-white/20 transition-colors"
            >
              Start Demo
            </button>

            {/* Debug Test Button */}
            <button
              onClick={async () => {
                console.log('🧪 Testing TTS...');
                if (voiceEngine) {
                  await voiceEngine.speak('This is a test of the text to speech system.', {
                    interrupt: true,
                    onStart: () => console.log('✅ Test TTS started'),
                    onEnd: () => console.log('✅ Test TTS ended'),
                    onError: (error) => console.error('❌ Test TTS error:', error)
                  });
                } else {
                  console.log('🔄 Testing fallback TTS...');
                  const utterance = new SpeechSynthesisUtterance('This is a test of the fallback text to speech system.');
                  speechSynthesis.speak(utterance);
                }
              }}
              className="glass px-6 py-2 rounded-full text-sm font-medium hover:bg-white/20 transition-colors mt-4"
            >
              🧪 Test Audio
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="demo"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-7xl h-[90vh] flex flex-col"
          >
            {/* Mode Indicator */}
            <div className="mb-4 text-center flex items-center justify-center gap-4">
              <span className="glass px-4 py-2 rounded-full text-sm">
                {conversationMode === 'voice-only' && '🎤 Voice Only Mode'}
                {conversationMode === 'voice-avatar' && '🎭 Voice + Avatar Mode'}
                {conversationMode === 'presentation' && '📊 Presentation Mode'}
                {conversationMode === 'expert' && '🎓 Expert Mode'}
              </span>
              {knowledgeBaseContent && (
                <span className="glass px-4 py-2 rounded-full text-sm bg-green-500/20 border-green-400/30">
                  📚 AI Trained
                </span>
              )}
            </div>

            {/* Dynamic Layout Based on Mode */}
            {conversationMode === 'voice-only' ? (
              // Voice Only Layout - Minimal UI
              <div className="flex-1 flex flex-col items-center justify-center">
                <div className="glass rounded-3xl p-12 text-center max-w-2xl">
                  <div className="text-6xl mb-6">🎤</div>
                  <div className="text-2xl font-semibold mb-4">
                    {status === 'idle' && 'Ready'}
                    {status === 'listening' && 'Listening...'}
                    {status === 'processing' && 'Processing...'}
                    {status === 'speaking' && 'Speaking...'}
                  </div>
                  <div className="text-white/60 mb-8">
                    Pure voice interaction - no visual distractions
                  </div>
                  
                  {/* End Call Button */}
                  <button
                    onClick={endDemo}
                    className="glass px-6 py-3 rounded-full font-semibold hover:bg-red-500/20 transition-colors"
                  >
                    End Session
                  </button>
                </div>
              </div>
            ) : conversationMode === 'presentation' ? (
              // Presentation Layout
              <div className="flex-1 flex gap-6">
                <div className="flex-1 glass rounded-3xl p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">📊</div>
                    <h3 className="text-2xl font-semibold mb-4">Presentation Mode</h3>
                    <p className="text-white/60 mb-6">
                      Interactive presentations with AI guidance
                    </p>
                    <div className="glass px-4 py-2 rounded-lg">
                      Slide 1 of 5: Introduction
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <ChatPanel messages={messages} status={status} />
                </div>
              </div>
            ) : (
              // Default Voice + Avatar Layout
              <div className="flex-1 flex flex-col lg:flex-row gap-6">
                {/* Left Side - Avatar */}
                <div className="flex-1 flex flex-col">
                  <Avatar status={status} />
                  
                  {/* End Call Button */}
                  <button
                    onClick={endDemo}
                    className="mt-4 glass px-6 py-3 rounded-full font-semibold hover:bg-red-500/20 transition-colors flex items-center justify-center gap-2"
                  >
                    <span className="text-2xl">✕</span>
                    End Call
                  </button>
                </div>

                {/* Right Side - Chat Panel */}
                <div className="flex-1">
                  <ChatPanel messages={messages} status={status} />
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
