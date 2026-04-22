'use client';

import { motion } from 'framer-motion';
import { X, Mic, Bot, Monitor, BookOpen, User, Activity, Zap, TrendingUp } from 'lucide-react';
import { Message, DemoStatus } from '../page';
import { ConversationMode } from './ModeSelector';
import ChatPanel from './ChatPanel';
import AudioWaves from './AudioWaves';
import AvatarDisplay from './AvatarDisplay';
import AvatarCustomizer from './AvatarCustomizer';
import BrowserDemo from './BrowserDemo';
import { AvatarAppearance } from '../lib/avatarEngine';

interface ActiveSessionProps {
  conversationMode: ConversationMode;
  messages: Message[];
  status: DemoStatus;
  avatarAppearance: AvatarAppearance;
  customAvatarImage: string;
  onAvatarAppearanceChange: (appearance: AvatarAppearance) => void;
  onEndDemo: () => void;
  knowledgeBaseContent: string;
  enableBrowserDemo: boolean;
  showBrowserDemo: boolean;
  onToggleBrowserDemo: () => void;
  sessionId: string;
}

export default function ActiveSession({
  conversationMode,
  messages,
  status,
  avatarAppearance,
  customAvatarImage,
  onAvatarAppearanceChange,
  onEndDemo,
  knowledgeBaseContent,
  enableBrowserDemo,
  showBrowserDemo,
  onToggleBrowserDemo,
  sessionId
}: ActiveSessionProps) {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Atmospheric Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#0D1B2A] to-[#1B263B] z-0" />
      <div className="absolute inset-0 bg-gradient-radial from-teal-500/10 via-transparent to-transparent opacity-30 z-0" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex flex-col p-6">
        {/* Enhanced Status Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 glass-solid rounded-2xl p-4 border border-white/10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Left: Mode & Status */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 glass px-4 py-2 rounded-full">
                {conversationMode === 'voice-only' && <><Mic className="w-4 h-4 text-teal-400" /> Voice Only</>}
                {conversationMode === 'voice-avatar' && <><User className="w-4 h-4 text-cyan-400" /> Voice + Avatar</>}
                {conversationMode === 'presentation' && <><Monitor className="w-4 h-4 text-blue-400" /> Presentation</>}
                {conversationMode === 'expert' && <><Bot className="w-4 h-4 text-purple-400" /> Expert Mode</>}
              </div>

              {/* Live Status */}
              <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm font-medium">Live Session</span>
              </div>

              {/* Activity Indicator */}
              <div className="flex items-center gap-2 glass px-4 py-2 rounded-full">
                <Activity className="w-4 h-4 text-teal-400" />
                <span className="text-sm">{messages.length} interactions</span>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-3">
              {knowledgeBaseContent && (
                <div className="glass px-4 py-2 rounded-full text-sm bg-green-500/10 border-green-500/30 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-green-400" />
                  AI Trained
                </div>
              )}
              
              {enableBrowserDemo && (
                <button
                  onClick={onToggleBrowserDemo}
                  className="glass px-4 py-2 rounded-full text-sm hover:bg-white/10 transition-all duration-300 flex items-center gap-2"
                >
                  <Monitor className="w-4 h-4" />
                  {showBrowserDemo ? 'Hide Browser' : 'Show Browser'}
                </button>
              )}

              <button
                onClick={onEndDemo}
                className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-2 rounded-full font-medium flex items-center gap-2 hover:scale-105 transition-transform"
              >
                <X className="w-5 h-5" />
                End Session
              </button>
            </div>
          </div>
        </motion.div>

        {/* Browser Demo Modal */}
        <BrowserDemo 
          isActive={showBrowserDemo}
          sessionId={sessionId}
          onClose={onToggleBrowserDemo}
        />

        {/* Main Content */}
        <div className="flex-1 min-h-0">
          {conversationMode === 'voice-only' ? (
            <VoiceOnlyView status={status} />
          ) : conversationMode === 'presentation' ? (
            <PresentationView messages={messages} status={status} />
          ) : (
            <VoiceAvatarView
              messages={messages}
              status={status}
              avatarAppearance={avatarAppearance}
              customAvatarImage={customAvatarImage}
              onAvatarAppearanceChange={onAvatarAppearanceChange}
            />
          )}
        </div>

        {/* Performance Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 glass-solid rounded-2xl p-4 border border-white/10"
        >
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-teal-400" />
                <span className="text-2xl font-bold text-teal-400">
                  {status === 'speaking' ? '0.8s' : '—'}
                </span>
              </div>
              <div className="text-xs text-white/60">Response Time</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <span className="text-2xl font-bold text-cyan-400">98%</span>
              </div>
              <div className="text-xs text-white/60">Accuracy</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Activity className="w-4 h-4 text-blue-400" />
                <span className="text-2xl font-bold text-blue-400">
                  {status === 'listening' ? 'Active' : 'Ready'}
                </span>
              </div>
              <div className="text-xs text-white/60">Status</div>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-1">
                <Bot className="w-4 h-4 text-purple-400" />
                <span className="text-2xl font-bold text-purple-400">{messages.length}</span>
              </div>
              <div className="text-xs text-white/60">Messages</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Voice Only View
function VoiceOnlyView({ status }: { status: DemoStatus }) {
  return (
    <div className="h-full flex items-center justify-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-solid rounded-3xl p-12 text-center max-w-2xl border border-white/10"
      >
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center">
              <Mic className="w-16 h-16 text-white" />
            </div>
            {status === 'listening' && (
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full bg-teal-500/30 blur-xl"
              />
            )}
          </div>
        </div>
        
        <div className="text-4xl font-bold mb-4">
          {status === 'idle' && 'Ready to Listen'}
          {status === 'listening' && 'Listening...'}
          {status === 'processing' && 'Processing...'}
          {status === 'speaking' && 'Speaking...'}
        </div>
        
        <div className="text-white/60 mb-8 text-lg">
          Pure voice interaction - minimal distractions
        </div>
        
        <AudioWaves 
          isActive={status === 'speaking' || status === 'listening'} 
          isSpeaking={status === 'speaking'} 
        />
      </motion.div>
    </div>
  );
}

// Presentation View
function PresentationView({ messages, status }: { messages: Message[]; status: DemoStatus }) {
  return (
    <div className="h-full flex gap-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 glass-solid rounded-3xl p-8 flex items-center justify-center border border-white/10"
      >
        <div className="text-center">
          <div className="mb-6 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
              <Monitor className="w-16 h-16 text-white" />
            </div>
          </div>
          <h3 className="text-3xl font-bold mb-4">Presentation Mode</h3>
          <p className="text-white/60 mb-6 text-lg">
            Interactive presentations with AI guidance
          </p>
          <div className="glass px-6 py-3 rounded-lg inline-block">
            Slide 1 of 5: Introduction
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1"
      >
        <ChatPanel messages={messages} status={status} />
      </motion.div>
    </div>
  );
}

// Voice + Avatar View
function VoiceAvatarView({
  messages,
  status,
  avatarAppearance,
  customAvatarImage,
  onAvatarAppearanceChange
}: {
  messages: Message[];
  status: DemoStatus;
  avatarAppearance: AvatarAppearance;
  customAvatarImage: string;
  onAvatarAppearanceChange: (appearance: AvatarAppearance) => void;
}) {
  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      {/* Avatar Section */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 flex flex-col min-h-0"
      >
        <div className="glass-solid rounded-3xl p-8 flex flex-col items-center justify-center flex-1 border border-white/10">
          {/* Avatar Customizer */}
          <div className="w-full mb-6">
            <AvatarCustomizer
              currentAppearance={avatarAppearance}
              onAppearanceChange={onAvatarAppearanceChange}
              disabled={status !== 'idle'}
            />
          </div>

          {/* Avatar Display */}
          <div className="relative mb-6">
            <AvatarDisplay
              customImage={customAvatarImage}
              appearance={avatarAppearance}
              isListening={status === 'listening'}
              isSpeaking={status === 'speaking'}
              size={320}
            />
          </div>

          {/* Audio Waves */}
          <AudioWaves 
            isActive={status === 'speaking' || status === 'listening'} 
            isSpeaking={status === 'speaking'} 
          />

          {/* Status Text */}
          <motion.div
            key={status}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-center"
          >
            <div className="text-2xl font-semibold mb-2 flex items-center justify-center gap-2">
              {status === 'idle' && 'Ready'}
              {status === 'listening' && <><Mic className="w-6 h-6 text-teal-400" /> Listening...</>}
              {status === 'processing' && <><Bot className="w-6 h-6 text-cyan-400" /> Processing...</>}
              {status === 'speaking' && <><Bot className="w-6 h-6 text-teal-400" /> Speaking...</>}
            </div>
            <div className="text-sm text-white/60">
              {status === 'listening' && 'Speak now, I\'m listening'}
              {status === 'processing' && 'Analyzing your question'}
              {status === 'speaking' && 'Playing response'}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Chat Panel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex-1 min-h-0"
      >
        <ChatPanel messages={messages} status={status} />
      </motion.div>
    </div>
  );
}
