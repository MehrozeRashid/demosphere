'use client';

import { motion } from 'framer-motion';
import { Headphones, GraduationCap, ShoppingCart, Building2, Check } from 'lucide-react';
import { ConversationMode } from './ModeSelector';

interface UseCaseCardsProps {
  currentMode: ConversationMode;
  onModeChange: (mode: ConversationMode) => void;
}

export default function UseCaseCards({ currentMode, onModeChange }: UseCaseCardsProps) {
  const useCases = [
    {
      id: 'voice-avatar' as ConversationMode,
      icon: Headphones,
      title: 'Customer Support',
      description: 'Handle 1000s of inquiries simultaneously with AI-powered voice avatars',
      testimonial: '"Reduced support costs by 60% while improving satisfaction scores"',
      author: 'Sarah Chen, VP Customer Success',
      company: 'TechCorp',
      metrics: ['24/7 Availability', '3s Response Time', '95% Resolution Rate'],
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      id: 'expert' as ConversationMode,
      icon: GraduationCap,
      title: 'Training & Education',
      description: 'Personalized learning experiences with interactive AI tutors',
      testimonial: '"Students engage 4x longer with AI avatars than traditional content"',
      author: 'Dr. Michael Roberts',
      company: 'EduTech Institute',
      metrics: ['Personalized Learning', 'Instant Feedback', 'Multi-language'],
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      id: 'presentation' as ConversationMode,
      icon: ShoppingCart,
      title: 'Sales & Marketing',
      description: 'Convert visitors into customers with engaging product demonstrations',
      testimonial: '"Conversion rates increased 300% with AI product demos"',
      author: 'Lisa Anderson, CMO',
      company: 'RetailPro',
      metrics: ['300% Conversion', 'Personalized Demos', 'Lead Qualification'],
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 'voice-only' as ConversationMode,
      icon: Building2,
      title: 'Enterprise Solutions',
      description: 'Scale your operations with enterprise-grade AI voice technology',
      testimonial: '"Handles 10,000+ concurrent conversations without breaking a sweat"',
      author: 'James Wilson, CTO',
      company: 'Enterprise Inc',
      metrics: ['Unlimited Scale', 'API Integration', 'Custom Training'],
      gradient: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-teal-100 bg-clip-text text-transparent">
              Built for Every Use Case
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Choose your mode and see how AI avatars transform your business
          </p>
        </motion.div>

        {/* Use Case Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            const isSelected = currentMode === useCase.id;

            return (
              <motion.div
                key={useCase.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => onModeChange(useCase.id)}
                className={`
                  relative glass-solid rounded-2xl p-8 cursor-pointer transition-all duration-300
                  ${isSelected 
                    ? 'border-2 border-teal-400 shadow-2xl shadow-teal-500/20' 
                    : 'border border-white/10 hover:border-white/30'
                  }
                `}
                style={{
                  transform: isSelected ? 'perspective(1000px) rotateX(2deg)' : 'none',
                }}
              >
                {/* Selected Badge */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-3 -right-3 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full p-2"
                  >
                    <Check className="w-5 h-5 text-white" />
                  </motion.div>
                )}

                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${useCase.gradient} mb-6`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3">{useCase.title}</h3>
                <p className="text-white/70 mb-6">{useCase.description}</p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {useCase.metrics.map((metric, i) => (
                    <span
                      key={i}
                      className="glass px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Testimonial */}
                <div className="glass p-4 rounded-xl border-l-4 border-teal-400">
                  <p className="text-sm italic text-white/80 mb-3">{useCase.testimonial}</p>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${useCase.gradient}`} />
                    <div>
                      <div className="text-sm font-semibold">{useCase.author}</div>
                      <div className="text-xs text-white/50">{useCase.company}</div>
                    </div>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none`} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
