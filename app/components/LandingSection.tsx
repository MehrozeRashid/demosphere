'use client';

import HeroSection from './HeroSection';
import UseCaseCards from './UseCaseCards';
import PricingSection from './PricingSection';
import ContactForm from './ContactForm';
import DemoWidget from './DemoWidget';
import { ConversationMode } from './ModeSelector';
import { Zap, Target, BarChart3 } from 'lucide-react';

interface LandingSectionProps {
  conversationMode: ConversationMode;
  onModeChange: (mode: ConversationMode) => void;
  onStartDemo: () => void;
  onOpenSettings: () => void;
  knowledgeBaseActive: boolean;
  browserDemoActive: boolean;
}

export default function LandingSection({
  conversationMode,
  onModeChange,
  onStartDemo,
  onOpenSettings,
  knowledgeBaseActive,
  browserDemoActive
}: LandingSectionProps) {
  return (
    <div className="relative">
      {/* Demo Widget */}
      <DemoWidget onStartDemo={onStartDemo} />

      {/* Hero Section - Hook */}
      <HeroSection 
        onStartDemo={onStartDemo}
        onOpenSettings={onOpenSettings}
      />

      {/* Use Case Cards - Demo Selection */}
      <UseCaseCards
        currentMode={conversationMode}
        onModeChange={onModeChange}
      />

      {/* Pricing Section */}
      <PricingSection onStartDemo={onStartDemo} />

      {/* Features Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-white to-teal-100 bg-clip-text text-transparent">
                Everything You Need to Scale
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-solid p-8 rounded-2xl border border-white/10 hover:border-teal-400/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Deployment</h3>
              <p className="text-white/60">Go live in minutes with our plug-and-play solution. No coding required.</p>
            </div>

            {/* Feature 2 */}
            <div className="glass-solid p-8 rounded-2xl border border-white/10 hover:border-cyan-400/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Personalization</h3>
              <p className="text-white/60">AI adapts to each user's needs, language, and preferences automatically.</p>
            </div>

            {/* Feature 3 */}
            <div className="glass-solid p-8 rounded-2xl border border-white/10 hover:border-blue-400/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Analytics</h3>
              <p className="text-white/60">Track engagement, conversions, and ROI with detailed insights.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Final CTA Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-solid p-12 rounded-3xl border border-teal-400/30">
            <h2 className="text-4xl font-bold mb-4">
              <span className="bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
                Ready to Transform Your Business?
              </span>
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Join 10,000+ companies using AI avatars to scale their operations
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={onStartDemo}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full font-semibold text-lg hover:scale-105 transition-transform"
              >
                Start Free Demo
              </button>
              <button
                onClick={() => {
                  const pricingSection = document.getElementById('pricing');
                  pricingSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 glass rounded-full font-semibold text-lg hover:bg-white/10 transition-all border border-white/20"
              >
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
