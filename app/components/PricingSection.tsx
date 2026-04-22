'use client';

import { motion } from 'framer-motion';
import { Check, Zap, Crown, Building2, ArrowRight, Clock, TrendingUp, AlertCircle, Flame } from 'lucide-react';
import { useState, useEffect } from 'react';

interface PricingSectionProps {
  onStartDemo: () => void;
}

export default function PricingSection({ onStartDemo }: PricingSectionProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  // Initialize countdown timer with localStorage persistence
  useEffect(() => {
    const STORAGE_KEY = 'pricing_timer_start';
    const TIMER_DURATION = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

    // Get or set the initial visit time
    let startTime = localStorage.getItem(STORAGE_KEY);
    if (!startTime) {
      startTime = Date.now().toString();
      localStorage.setItem(STORAGE_KEY, startTime);
    }

    const updateTimer = () => {
      const elapsed = Date.now() - parseInt(startTime!);
      const remaining = Math.max(0, TIMER_DURATION - elapsed);

      const hours = Math.floor(remaining / (60 * 60 * 1000));
      const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
      const seconds = Math.floor((remaining % (60 * 1000)) / 1000);

      setTimeLeft({ hours, minutes, seconds });

      // Reset timer after 24 hours
      if (remaining === 0) {
        localStorage.removeItem(STORAGE_KEY);
      }
    };

    // Update immediately
    updateTimer();

    // Update every second
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      originalPrice: '99',
      price: '49',
      discount: '50',
      period: 'month',
      description: 'Perfect for small teams getting started with AI avatars',
      savings: '$600/year',
      features: [
        '1,000 conversations/month',
        '1 AI avatar',
        'Voice & text interactions',
        'Basic customization',
        'Email support',
        '5 languages',
        'Standard analytics',
        'API access',
      ],
      cta: 'Claim 50% OFF Now',
      popular: false,
      gradient: 'from-teal-500 to-cyan-500',
      urgency: '3 spots left at this price',
    },
    {
      name: 'Professional',
      icon: Crown,
      originalPrice: '399',
      price: '199',
      discount: '50',
      period: 'month',
      description: 'For growing businesses scaling customer interactions',
      savings: '$2,400/year',
      features: [
        '10,000 conversations/month',
        '5 AI avatars',
        'Advanced voice synthesis',
        'Full customization',
        'Priority support',
        '20+ languages',
        'Advanced analytics',
        'API access',
        'Custom training',
        'Browser automation',
        'White-label options',
      ],
      cta: 'Lock In 50% OFF Forever',
      popular: true,
      gradient: 'from-purple-500 to-pink-500',
      urgency: 'Only 2 spots remaining',
    },
    {
      name: 'Enterprise',
      icon: Building2,
      originalPrice: 'Custom',
      price: 'Custom',
      discount: '40',
      period: '',
      description: 'Unlimited scale for large organizations',
      savings: 'Save $50K+/year',
      features: [
        'Unlimited conversations',
        'Unlimited avatars',
        'Enterprise voice models',
        'Complete customization',
        'Dedicated support',
        'All languages',
        'Custom analytics',
        'Dedicated API',
        'Custom AI training',
        'On-premise deployment',
        'SLA guarantee',
        'Security compliance',
      ],
      cta: 'Get 40% OFF Quote',
      popular: false,
      gradient: 'from-blue-500 to-indigo-500',
      urgency: 'Limited availability',
    },
  ];

  return (
    <section className="relative py-20 px-6" id="pricing">
      <div className="max-w-7xl mx-auto">
        {/* Urgency Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 glass-solid border-2 border-red-500/50 rounded-2xl p-6 bg-gradient-to-r from-red-500/10 to-orange-500/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-red-500/20 animate-pulse">
                <Flame className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <div className="font-bold text-xl mb-1">🔥 Limited Time Offer - 50% OFF All Plans!</div>
                <div className="text-sm text-white/70">Lock in this price forever. No price increases. Ever.</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs text-white/60">Hours</div>
              </div>
              <div className="text-2xl text-white/40">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-white/60">Minutes</div>
              </div>
              <div className="text-2xl text-white/40">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-white/60">Seconds</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
            <TrendingUp className="w-4 h-4 text-teal-400" />
            <span className="text-sm font-medium">Join 10,000+ Companies Saving Millions</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-teal-100 bg-clip-text text-transparent">
              Invest in Growth, Not Overhead
            </span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto mb-4">
            Start your 14-day free trial. No credit card required. Cancel anytime.
          </p>
          <div className="inline-flex items-center gap-2 text-teal-400 font-semibold">
            <AlertCircle className="w-5 h-5" />
            <span>Price increases to regular rate in 24 hours</span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className={`
                  relative glass-solid rounded-3xl p-8 border transition-all duration-300
                  ${plan.popular 
                    ? 'border-2 border-purple-500 shadow-2xl shadow-purple-500/20 lg:scale-105' 
                    : 'border border-white/10 hover:border-white/30'
                  }
                `}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                      <Crown className="w-4 h-4" />
                      Best Value - Most Popular
                    </div>
                  </div>
                )}

                {/* Urgency Badge */}
                <div className="absolute -top-3 -right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse">
                  {plan.urgency}
                </div>

                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${plan.gradient} mb-6`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                {/* Plan Name */}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-white/60 text-sm mb-6">{plan.description}</p>

                {/* Discount Badge */}
                <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/50 px-3 py-1 rounded-full mb-4">
                  <TrendingUp className="w-4 h-4 text-green-400" />
                  <span className="text-sm font-bold text-green-400">Save {plan.discount}% Today</span>
                </div>

                {/* Price */}
                <div className="mb-2">
                  {plan.price === 'Custom' ? (
                    <div>
                      <div className="text-4xl font-bold mb-2">Custom Pricing</div>
                      <div className="text-teal-400 font-semibold">{plan.savings}</div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl text-white/40 line-through">${plan.originalPrice}</span>
                        <span className="text-5xl font-bold">${plan.price}</span>
                        <span className="text-white/60">/{plan.period}</span>
                      </div>
                      <div className="text-teal-400 font-semibold text-sm">{plan.savings} when paid annually</div>
                    </div>
                  )}
                </div>

                {/* Value Proposition */}
                <div className="glass p-3 rounded-lg mb-6 border-l-4 border-teal-400">
                  <div className="text-xs text-white/60 mb-1">ROI in first month:</div>
                  <div className="font-bold text-teal-400">
                    {plan.name === 'Starter' && '300% average return'}
                    {plan.name === 'Professional' && '500% average return'}
                    {plan.name === 'Enterprise' && '800% average return'}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={onStartDemo}
                  className={`
                    w-full py-4 px-6 rounded-xl font-bold transition-all duration-300 mb-6 relative overflow-hidden group
                    ${plan.popular
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/50'
                      : 'bg-gradient-to-r from-teal-500 to-cyan-500 hover:scale-105 hover:shadow-xl hover:shadow-teal-500/50'
                    }
                  `}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {plan.cta}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>

                {/* Money Back Guarantee */}
                <div className="text-center mb-6 text-xs text-white/50">
                  <Check className="w-4 h-4 inline mr-1 text-green-400" />
                  30-day money-back guarantee
                </div>

                {/* Features */}
                <div className="space-y-3">
                  <div className="text-sm font-semibold text-white/80 mb-4">Everything included:</div>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className={`mt-0.5 p-0.5 rounded-full bg-gradient-to-br ${plan.gradient}`}>
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm text-white/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Social Proof Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-6 rounded-2xl mb-16 border border-teal-400/30"
        >
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-teal-400 mb-1">10,000+</div>
              <div className="text-sm text-white/60">Active Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400 mb-1">$50M+</div>
              <div className="text-sm text-white/60">Customer Savings</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400 mb-1">99.9%</div>
              <div className="text-sm text-white/60">Uptime SLA</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-purple-400 mb-1">4.9/5</div>
              <div className="text-sm text-white/60">Customer Rating</div>
            </div>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h3 className="text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-white to-teal-100 bg-clip-text text-transparent">
              Questions? We've Got Answers
            </span>
          </h3>

          <div className="space-y-4">
            {[
              {
                q: 'Is this really 50% off forever?',
                a: 'Yes! Lock in this price today and it never increases. This is a limited-time founder\'s rate.',
              },
              {
                q: 'What happens after my trial ends?',
                a: 'Your card is charged automatically. Cancel anytime during trial with zero charges. No questions asked.',
              },
              {
                q: 'Can I really get a refund?',
                a: 'Absolutely. 30-day money-back guarantee. If you\'re not seeing ROI, we\'ll refund every penny.',
              },
              {
                q: 'How fast can I see results?',
                a: 'Most customers see positive ROI within the first week. Average payback period is 18 days.',
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-xl border border-white/10 hover:border-teal-400/30 transition-all duration-300"
              >
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <ArrowRight className="w-4 h-4 text-teal-400" />
                  {faq.q}
                </h4>
                <p className="text-white/60 text-sm pl-6">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Final Urgency CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center glass-solid p-8 rounded-2xl border-2 border-red-500/50 bg-gradient-to-r from-red-500/10 to-orange-500/10"
        >
          <Clock className="w-12 h-12 mx-auto mb-4 text-red-400 animate-pulse" />
          <h3 className="text-2xl font-bold mb-2">Don't Miss Out - Price Increases in 24 Hours</h3>
          <p className="text-white/60 mb-6">
            Join the 10,000+ companies who locked in this rate. This offer expires soon.
          </p>
          <button
            onClick={onStartDemo}
            className="bg-gradient-to-r from-red-500 to-orange-500 px-12 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl shadow-red-500/50"
          >
            Claim My 50% Discount Now
          </button>
          <div className="mt-4 text-sm text-white/50">
            <Check className="w-4 h-4 inline mr-1 text-green-400" />
            No credit card required • Cancel anytime • 30-day guarantee
          </div>
        </motion.div>
      </div>
    </section>
  );
}
