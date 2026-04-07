'use client';

import { motion } from 'framer-motion';

interface AudioWavesProps {
  isActive: boolean;
  isSpeaking: boolean;
}

export default function AudioWaves({ isActive, isSpeaking }: AudioWavesProps) {
  const bars = [0, 1, 2, 3, 4];

  return (
    <div className="flex items-center justify-center gap-2 h-16">
      {bars.map((index) => (
        <motion.div
          key={index}
          className={`w-2 rounded-full ${
            isSpeaking ? 'bg-pink-400' : 'bg-green-400'
          }`}
          animate={{
            height: isActive ? [20, 40, 20] : 20,
            opacity: isActive ? 1 : 0.3,
          }}
          transition={{
            duration: 0.6,
            repeat: isActive ? Infinity : 0,
            delay: index * 0.1,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
