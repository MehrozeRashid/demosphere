'use client';

import { motion } from 'framer-motion';
import CustomizableAvatar from './CustomizableAvatar';
import { AvatarAppearance } from '../lib/avatarEngine';

interface AvatarDisplayProps {
  customImage?: string;
  appearance: AvatarAppearance;
  isListening: boolean;
  isSpeaking: boolean;
  size?: number;
}

export default function AvatarDisplay({
  customImage,
  appearance,
  isListening,
  isSpeaking,
  size = 320
}: AvatarDisplayProps) {
  // If custom image is provided, use it
  if (customImage) {
    return (
      <motion.div
        animate={{
          scale: isSpeaking ? [1, 1.05, 1] : isListening ? [1, 1.02, 1] : 1,
        }}
        transition={{
          duration: 0.5,
          repeat: (isSpeaking || isListening) ? Infinity : 0,
          ease: "easeInOut"
        }}
        className="relative"
        style={{ width: size, height: size }}
      >
        {/* Custom Image */}
        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
          <img
            src={customImage}
            alt="Custom avatar"
            className="w-full h-full object-cover"
          />
          
          {/* Overlay effects */}
          {isSpeaking && (
            <motion.div
              className="absolute inset-0 bg-blue-500/20"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          )}
          
          {isListening && (
            <motion.div
              className="absolute inset-0 bg-green-500/20"
              animate={{ opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          )}
        </div>

        {/* Glow effect */}
        {(isSpeaking || isListening) && (
          <motion.div
            className={`absolute inset-0 rounded-full blur-xl ${
              isSpeaking ? 'bg-blue-500/30' : 'bg-green-500/30'
            }`}
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 1, repeat: Infinity }}
            style={{ zIndex: -1 }}
          />
        )}
      </motion.div>
    );
  }

  // Otherwise, use the generated avatar
  return (
    <CustomizableAvatar
      appearance={appearance}
      isListening={isListening}
      isSpeaking={isSpeaking}
      size={size}
    />
  );
}
