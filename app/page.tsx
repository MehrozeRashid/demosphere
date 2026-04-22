'use client';

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingSection from './components/LandingSection';
import ActiveSession from './components/ActiveSession';
import ConfigPanel from './components/ConfigPanel';
import { ConversationMode } from './components/ModeSelector';
import useSpeechRecognition from './hooks/useSpeechRecognition';
import { getSessionManager } from './lib/sessionManager';
import { VoiceEngine } from './lib/voiceEngine';
import { getKnowledgeBase } from './lib/knowledgeBase';
import { sendChatMessage } from './lib/apiClient';
import { getLanguageConfig } from './lib/languageConfig';
import { AvatarAppearance, AVATAR_PROFILES } from './lib/avatarEngine';
import { getBrowserAutomation } from './lib/browserAutomation';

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
  const [avatarAppearance, setAvatarAppearance] = useState<AvatarAppearance>(
    AVATAR_PROFILES.friendlySupport
  );
  const [customAvatarImage, setCustomAvatarImage] = useState<string>('');
  const [enableBrowserDemo, setEnableBrowserDemo] = useState(false);
  const [showBrowserDemo, setShowBrowserDemo] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  
  // Use ref to track active state for callbacks
  const isActiveRef = useRef(false);
  
  // Sync ref with state
  useEffect(() => {
    isActiveRef.current = isActive;
    console.log('🔄 isActive changed to:', isActive);
  }, [isActive]);

  // Initialize voice engine on client side only
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const engine = new VoiceEngine();
      engine.setProfile(voiceProfile);
      engine.setLanguage(selectedLanguage);
      setVoiceEngine(engine);
      
      // Load knowledge base
      updateKnowledgeBase();
      
      // Load custom avatar image from localStorage
      const savedImage = localStorage.getItem('custom_avatar_image');
      if (savedImage) {
        setCustomAvatarImage(savedImage);
      }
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

  // Execute browser action
  const executeBrowserAction = async (actionText: string) => {
    console.log('🎬 Executing browser action:', actionText);
    
    try {
      const browserAutomation = getBrowserAutomation();
      
      // Create session if not exists
      if (!sessionId) {
        const newSessionId = browserAutomation.createSession('https://example.com');
        setSessionId(newSessionId);
      }
      
      // Parse and execute action
      const actions = browserAutomation.parseInstructions(actionText, '');
      
      for (const action of actions) {
        await browserAutomation.executeAction(sessionId || '', action);
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      console.error('❌ Browser action failed:', error);
    }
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

  // Keep speech recognition active during demo
  useEffect(() => {
    if (isActive && status === 'listening' && !isListening) {
      console.log('🔄 Status is listening but recognition not active, restarting...');
      const timer = setTimeout(() => {
        if (isActive && status === 'listening' && !isListening) {
          startListening();
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isActive, status, isListening, startListening]);

  // Handle interruption when user starts speaking while AI is speaking
  useEffect(() => {
    if (isListening && status === 'speaking') {
      console.log('🛑 User interrupted AI - stopping speech');
      
      // Stop current audio immediately
      if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        setCurrentAudio(null);
      }
      
      // Cancel speech synthesis immediately
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      
      // Update status to listening
      setStatus('listening');
    }
  }, [isListening, status, currentAudio]);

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
  }, [isActive, currentAudio, stopListening]);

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
    if (!transcript.trim() || !isActiveRef.current) return;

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
        selectedLanguage, // Pass selected language
        enableBrowserDemo // Pass browser demo flag
      );
      
      console.log('📨 API Response:', { text: data.text, hasAudio: !!data.audio });
      
      // Add AI message
      const aiMessage: Message = {
        role: 'assistant',
        content: data.text,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);

      // Execute browser actions if present
      if (data.browserActions && data.browserActions.length > 0) {
        console.log('🌐 Browser actions detected:', data.browserActions);
        setShowBrowserDemo(true);
        
        // Execute each browser action
        for (const action of data.browserActions) {
          await executeBrowserAction(action);
        }
      }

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
          console.log('✅ Audio playback ended, isActive:', isActiveRef.current);
          setCurrentAudio(null);
          
          // Check if demo is still active
          if (!isActiveRef.current) {
            console.log('⚠️ Demo not active, not restarting');
            resolve();
            return;
          }
          
          // Add a small delay before restarting listening
          setTimeout(() => {
            console.log('🎤 Attempting to restart speech recognition... isActive:', isActiveRef.current);
            if (isActiveRef.current) {
              setStatus('listening');
              startListening();
              console.log('✅ Speech recognition restart initiated');
            }
          }, 500);
          resolve();
        };

        audio.onerror = () => {
          console.error('❌ Audio playback error');
          setCurrentAudio(null);
          
          // Check if demo is still active
          if (!isActiveRef.current) {
            console.log('⚠️ Demo not active, not restarting');
            resolve();
            return;
          }
          
          setTimeout(() => {
            console.log('🎤 Attempting to restart after audio error... isActive:', isActiveRef.current);
            if (isActiveRef.current) {
              setStatus('listening');
              startListening();
              console.log('✅ Speech recognition restart after error initiated');
            }
          }, 500);
          resolve();
        };

        audio.play();
      } catch (error) {
        console.error('❌ Error playing audio:', error);
        setCurrentAudio(null);
        
        // Check if demo is still active
        if (!isActiveRef.current) {
          console.log('⚠️ Demo not active, not restarting');
          resolve();
          return;
        }
        
        setTimeout(() => {
          console.log('🎤 Attempting to restart after catch error... isActive:', isActiveRef.current);
          if (isActiveRef.current) {
            setStatus('listening');
            startListening();
            console.log('✅ Speech recognition restart after catch initiated');
          }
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
      let timeoutId: NodeJS.Timeout;
      
      // Fallback timeout - force restart if speech doesn't end in reasonable time
      const estimatedDuration = (text.length / 15) * 1000; // ~15 chars per second
      const maxDuration = Math.max(estimatedDuration * 2, 10000); // At least 10 seconds
      
      timeoutId = setTimeout(() => {
        if (!hasCompleted) {
          console.warn('⚠️ Speech timeout reached, forcing restart');
          hasCompleted = true;
          speechSynthesis.cancel();
          
          if (isActiveRef.current) {
            setStatus('listening');
            startListening();
            console.log('✅ Forced speech recognition restart after timeout');
          }
        }
      }, maxDuration);
      
      await voiceEngine.speak(text, {
        interrupt: true,
        onStart: () => {
          console.log('✅ Voice engine started speaking');
        },
        onEnd: () => {
          clearTimeout(timeoutId);
          if (hasCompleted) {
            console.log('⚠️ onEnd already called, skipping');
            return;
          }
          hasCompleted = true;
          console.log('✅ Voice engine finished speaking, isActive:', isActiveRef.current);
          
          // Check if demo is still active before restarting
          if (!isActiveRef.current) {
            console.log('⚠️ Demo not active, not restarting speech recognition');
            return;
          }
          
          setTimeout(() => {
            console.log('🎤 Restarting speech recognition... isActive:', isActiveRef.current);
            if (isActiveRef.current) {
              setStatus('listening');
              startListening();
              console.log('✅ Speech recognition restart initiated');
            }
          }, 500);
        },
        onError: (error) => {
          clearTimeout(timeoutId);
          if (hasCompleted) {
            console.log('⚠️ onError already handled, skipping');
            return;
          }
          hasCompleted = true;
          console.error('❌ Voice engine error:', error);
          
          // Check if demo is still active
          if (!isActiveRef.current) {
            console.log('⚠️ Demo not active, not restarting');
            return;
          }
          
          setTimeout(() => {
            console.log('🎤 Restarting after voice error... isActive:', isActiveRef.current);
            if (isActiveRef.current) {
              setStatus('listening');
              startListening();
              console.log('✅ Speech recognition restart after error initiated');
            }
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
      
      let hasEnded = false;
      let timeoutId: NodeJS.Timeout;
      
      // Fallback timeout
      const estimatedDuration = (text.length / 15) * 1000;
      const maxDuration = Math.max(estimatedDuration * 2, 10000);
      
      timeoutId = setTimeout(() => {
        if (!hasEnded) {
          console.warn('⚠️ Basic TTS timeout reached, forcing restart');
          hasEnded = true;
          speechSynthesis.cancel();
          
          if (isActiveRef.current) {
            setStatus('listening');
            startListening();
            console.log('✅ Forced restart after basic TTS timeout');
          }
          resolve();
        }
      }, maxDuration);
      
      // Cancel any existing speech
      speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 0.8;
      
      // Try to find a voice for the selected language
      const voices = speechSynthesis.getVoices();
      const languagePrefix = selectedLanguage.split('-')[0];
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
        clearTimeout(timeoutId);
        if (hasEnded) {
          console.log('⚠️ Basic TTS onend already handled');
          return;
        }
        hasEnded = true;
        console.log('✅ Basic TTS ended, isActive:', isActiveRef.current);
        
        if (!isActiveRef.current) {
          console.log('⚠️ Demo not active, not restarting');
          resolve();
          return;
        }
        
        setTimeout(() => {
          console.log('🎤 Restarting speech recognition after basic TTS... isActive:', isActiveRef.current);
          if (isActiveRef.current) {
            setStatus('listening');
            startListening();
            console.log('✅ Speech recognition restart initiated');
          }
        }, 500);
        resolve();
      };
      
      utterance.onerror = (error) => {
        clearTimeout(timeoutId);
        if (hasEnded) {
          console.log('⚠️ Basic TTS onerror already handled');
          return;
        }
        hasEnded = true;
        console.error('❌ Basic TTS error:', error);
        
        if (!isActiveRef.current) {
          console.log('⚠️ Demo not active, not restarting');
          resolve();
          return;
        }
        
        setTimeout(() => {
          console.log('🎤 Restarting after TTS error... isActive:', isActiveRef.current);
          if (isActiveRef.current) {
            setStatus('listening');
            startListening();
            console.log('✅ Speech recognition restart after error initiated');
          }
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
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <Header 
        isActive={isActive} 
        onSettingsClick={() => setShowConfigPanel(true)}
      />

      {/* Configuration Panel */}
      <ConfigPanel
        isOpen={showConfigPanel}
        onClose={() => setShowConfigPanel(false)}
        aiConfig={aiConfig}
        onAiConfigChange={setAiConfig}
        voiceProfile={voiceProfile}
        onVoiceProfileChange={handleVoiceProfileChange}
        selectedLanguage={selectedLanguage}
        onLanguageChange={setSelectedLanguage}
        customAvatarImage={customAvatarImage}
        onAvatarImageChange={setCustomAvatarImage}
        enableBrowserDemo={enableBrowserDemo}
        onBrowserDemoChange={setEnableBrowserDemo}
        knowledgeBaseContent={knowledgeBaseContent}
        onKnowledgeBaseUpdate={updateKnowledgeBase}
      />

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {!isActive ? (
          <LandingSection
            key="landing"
            conversationMode={conversationMode}
            onModeChange={setConversationMode}
            onStartDemo={startDemo}
            onOpenSettings={() => setShowConfigPanel(true)}
            knowledgeBaseActive={!!knowledgeBaseContent}
            browserDemoActive={enableBrowserDemo}
          />
        ) : (
          <ActiveSession
            key="session"
            conversationMode={conversationMode}
            messages={messages}
            status={status}
            avatarAppearance={avatarAppearance}
            customAvatarImage={customAvatarImage}
            onAvatarAppearanceChange={setAvatarAppearance}
            onEndDemo={endDemo}
            knowledgeBaseContent={knowledgeBaseContent}
            enableBrowserDemo={enableBrowserDemo}
            showBrowserDemo={showBrowserDemo}
            onToggleBrowserDemo={() => setShowBrowserDemo(!showBrowserDemo)}
            sessionId={sessionId}
          />
        )}
      </AnimatePresence>

      {/* Footer - Only show when not in active session */}
      {!isActive && <Footer />}
    </main>
  );
}
