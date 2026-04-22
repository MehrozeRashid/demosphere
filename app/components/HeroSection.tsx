'use client';

import { motion } from 'framer-motion';
import { Sparkles, Play, Settings, ArrowRight, Zap, Shield, Users } from 'lucide-react';

interface HeroSectionProps {
  onStartDemo: () => void;
  onOpenSettings: () => void;
}

export default function HeroSection({ onStartDemo, onOpenSettings }: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Atmospheric Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] via-[#0D1B2A] to-[#1B263B] z-0" />
      <div className="absolute inset-0 bg-gradient-radial from-teal-500/20 via-transparent to-transparent opacity-30 z-0" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Value Proposition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span className="text-sm font-medium">Trusted by 10,000+ businesses</span>
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-teal-400 to-cyan-400 border-2 border-[#0A1628]" />
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 border-2 border-[#0A1628]" />
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 border-2 border-[#0A1628]" />
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-white via-teal-100 to-cyan-100 bg-clip-text text-transparent">
                AI Voice Avatars
              </span>
              <br />
              <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                That Convert
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-white/70 mb-8 leading-relaxed"
            >
              Transform customer interactions with AI-powered voice avatars. 
              Increase engagement by 300%, reduce support costs by 60%, and scale infinitely.
            </motion.p>

            {/* Social Proof Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-6 mb-8"
            >
              <div className="glass p-4 rounded-xl">
                <div className="text-3xl font-bold text-teal-400 mb-1">300%</div>
                <div className="text-xs text-white/60">Engagement Boost</div>
              </div>
              <div className="glass p-4 rounded-xl">
                <div className="text-3xl font-bold text-cyan-400 mb-1">60%</div>
                <div className="text-xs text-white/60">Cost Reduction</div>
              </div>
              <div className="glass p-4 rounded-xl">
                <div className="text-3xl font-bold text-blue-400 mb-1">24/7</div>
                <div className="text-xs text-white/60">Availability</div>
              </div>
            </motion.div>

            {/* Dual CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <button
                onClick={onStartDemo}
                className="group relative px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Start Free Demo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              <button
                onClick={onOpenSettings}
                className="group px-8 py-4 glass rounded-full font-semibold text-lg hover:bg-white/10 transition-all duration-300 border border-white/20 hover:border-teal-400/50"
              >
                <span className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Customize
                </span>
              </button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-6 mt-8 text-sm text-white/50"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-teal-400" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Instant Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-400" />
                <span>24/7 Support</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Live Avatar Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative glass-solid rounded-3xl p-8 border border-white/10 hover:border-teal-400/30 transition-all duration-500 group">
              {/* Live Indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-2 glass px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
                <span className="text-xs font-medium">Live Demo</span>
              </div>

              {/* Avatar Preview Placeholder */}
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 flex items-center justify-center mb-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-transparent animate-pulse" />
                <div className="relative z-10 text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-teal-400 to-cyan-400 flex items-center justify-center">
                    <Sparkles className="w-16 h-16 text-white" />
                  </div>
                  <div className="text-lg font-semibold mb-2">AI Avatar Ready</div>
                  <div className="text-sm text-white/60">Click "Start Demo" to interact</div>
                </div>
              </div>

              {/* Voice Waveform Visualization */}
              <div className="flex items-center justify-center gap-1 h-16 mb-4">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-gradient-to-t from-teal-500 to-cyan-400 rounded-full"
                    animate={{
                      height: ['20%', '80%', '40%', '60%', '30%'],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.1,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-2">
                <span className="glass px-3 py-1 rounded-full text-xs">Real-time Voice</span>
                <span className="glass px-3 py-1 rounded-full text-xs">Natural Expressions</span>
                <span className="glass px-3 py-1 rounded-full text-xs">Multi-language</span>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-6 -right-6 glass p-4 rounded-xl"
            >
              <Zap className="w-6 h-6 text-teal-400" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-6 -left-6 glass p-4 rounded-xl"
            >
              <Sparkles className="w-6 h-6 text-cyan-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
