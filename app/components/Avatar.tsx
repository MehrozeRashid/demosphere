'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AudioWaves from './AudioWaves';
import CustomizableAvatar from './CustomizableAvatar';
import AvatarCustomizer from './AvatarCustomizer';
import { DemoStatus } from '../page';
import { AvatarAppearance, AVATAR_PROFILES } from '../lib/avatarEngine';

interface AvatarProps {
  status: DemoStatus;
}

export default function Avatar({ status }: AvatarProps) {
  const [avatarAppearance, setAvatarAppearance] = useState<AvatarAppearance>(
    AVATAR_PROFILES.friendlySupport
  );
  
  const isSpeaking = status === 'speaking';
  const isListening = status === 'listening';

  return (
    <div className="glass rounded-3xl p-8 flex flex-col items-center justify-center h-full">
      {/* Avatar Customizer */}
      <div className="w-full mb-6">
        <AvatarCustomizer
          currentAppearance={avatarAppearance}
          onAppearanceChange={setAvatarAppearance}
          disabled={status !== 'idle'}
        />
      </div>

      {/* Avatar Container */}
      <div className="relative mb-6">
        <CustomizableAvatar
          appearance={avatarAppearance}
          isListening={isListening}
          isSpeaking={isSpeaking}
          size={320}
        />
      </div>

      {/* Audio Waves */}
      <AudioWaves isActive={isSpeaking || isListening} isSpeaking={isSpeaking} />

      {/* Status Text */}
      <motion.div
        key={status}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 text-center"
      >
        <div className="text-2xl font-semibold mb-2">
          {status === 'idle' && 'Ready'}
          {status === 'listening' && '🎤 Listening...'}
          {status === 'processing' && '⚡ Processing...'}
          {status === 'speaking' && '💬 Speaking...'}
        </div>
        <div className="text-sm text-white/60">
          {status === 'listening' && 'Speak now, I\'m listening'}
          {status === 'processing' && 'Thinking about your question'}
          {status === 'speaking' && 'Playing response'}
        </div>
      </motion.div>
    </div>
  );
}