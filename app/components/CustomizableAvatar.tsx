'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AvatarAppearance, AvatarEngine } from '../lib/avatarEngine';

interface CustomizableAvatarProps {
  appearance: AvatarAppearance;
  isListening: boolean;
  isSpeaking: boolean;
  size?: number;
}

export default function CustomizableAvatar({ 
  appearance, 
  isListening, 
  isSpeaking, 
  size = 300 
}: CustomizableAvatarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const avatarEngineRef = useRef<AvatarEngine | null>(null);

  // Initialize avatar engine
  useEffect(() => {
    if (canvasRef.current) {
      avatarEngineRef.current = new AvatarEngine(appearance);
      avatarEngineRef.current.initializeCanvas(canvasRef.current);
    }

    return () => {
      if (avatarEngineRef.current) {
        avatarEngineRef.current.stopAnimation();
      }
    };
  }, []);

  // Update appearance when it changes
  useEffect(() => {
    if (avatarEngineRef.current) {
      avatarEngineRef.current.setAppearance(appearance);
    }
  }, [appearance]);

  // Handle animation states
  useEffect(() => {
    if (avatarEngineRef.current) {
      if (isSpeaking) {
        avatarEngineRef.current.animate('speaking');
      } else if (isListening) {
        avatarEngineRef.current.animate('listening');
      } else {
        avatarEngineRef.current.animate('idle');
      }
    }
  }, [isSpeaking, isListening]);

  return (
    <motion.div
      animate={{
        scale: isSpeaking ? 1.05 : isListening ? 1.02 : 1,
      }}
      transition={{ duration: 0.3 }}
      className="relative"
    >
      {/* Avatar Canvas */}
      <canvas
        ref={canvasRef}
        width={size}
        height={size * 1.2}
        className="rounded-2xl bg-gradient-to-b from-white/5 to-white/10 backdrop-blur-sm border border-white/20"
        style={{ 
          filter: isSpeaking ? 'brightness(1.1)' : isListening ? 'brightness(1.05)' : 'brightness(1)',
          transition: 'filter 0.3s ease'
        }}
      />

      {/* Status Indicator */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ 
          scale: isSpeaking || isListening ? 1 : 0,
          backgroundColor: isSpeaking ? '#10b981' : '#3b82f6'
        }}
        className="absolute top-4 right-4 w-4 h-4 rounded-full"
      />

      {/* Glow Effect */}
      {(isSpeaking || isListening) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          className={`
            absolute inset-0 rounded-2xl blur-xl -z-10
            ${isSpeaking ? 'bg-green-500/30' : 'bg-blue-500/30'}
          `}
        />
      )}
    </motion.div>
  );
}