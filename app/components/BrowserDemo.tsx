'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, X, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';
import { getBrowserAutomation, BrowserAction } from '../lib/browserAutomation';

interface BrowserDemoProps {
  isActive: boolean;
  sessionId?: string;
  onClose?: () => void;
}

export default function BrowserDemo({ isActive, sessionId: propSessionId, onClose }: BrowserDemoProps) {
  const [sessionId, setSessionId] = useState<string>(propSessionId || '');
  const [screenshot, setScreenshot] = useState<string>('');
  const [currentUrl, setCurrentUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [demoUrl, setDemoUrl] = useState('https://example.com');

  const browserAutomation = getBrowserAutomation();

  // Update sessionId when prop changes
  useEffect(() => {
    if (propSessionId) {
      setSessionId(propSessionId);
    }
  }, [propSessionId]);

  useEffect(() => {
    if (isActive && !sessionId && !propSessionId) {
      startSession();
    }

    return () => {
      if (sessionId && !propSessionId) {
        cleanupSession();
      }
    };
  }, [isActive, propSessionId]);

  const startSession = async () => {
    const id = browserAutomation.createSession(demoUrl);
    setSessionId(id);
    
    // Navigate to initial URL
    await executeAction({ type: 'navigate', url: demoUrl });
  };

  const cleanupSession = async () => {
    if (!sessionId) return;
    
    try {
      await fetch('/api/browser/execute', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId })
      });
    } catch (error) {
      console.error('Error cleaning up session:', error);
    }
  };

  const executeAction = async (action: BrowserAction) => {
    if (!sessionId) return;
    
    setIsLoading(true);
    try {
      const newScreenshot = await browserAutomation.executeAction(sessionId, action);
      if (newScreenshot) {
        setScreenshot(newScreenshot);
      }
    } catch (error) {
      console.error('Failed to execute action:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Execute actions from AI instructions
  const executeInstructions = async (instructions: string) => {
    const actions = browserAutomation.parseInstructions(instructions, currentUrl);
    
    for (const action of actions) {
      await executeAction(action);
      // Small delay between actions
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  if (!isActive) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="glass rounded-2xl p-6 max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-neural-purple/20">
                <Monitor className="w-6 h-6 text-neural-purple" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Live Product Demo</h2>
                <p className="text-sm text-white/60">AI-controlled browser demonstration</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="btn-secondary px-4 py-2 flex items-center gap-2"
            >
              <X className="w-4 h-4" />
              Close
            </button>
          </div>

          {/* URL Bar */}
          <div className="glass p-3 rounded-lg mb-4 flex items-center gap-2">
            <Monitor className="w-5 h-5 text-white/60" />
            <input
              type="text"
              value={demoUrl}
              onChange={(e) => setDemoUrl(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  executeAction({ type: 'navigate', url: demoUrl });
                }
              }}
              className="flex-1 bg-transparent outline-none text-sm"
              placeholder="Enter URL to demonstrate..."
            />
            <button
              onClick={() => executeAction({ type: 'navigate', url: demoUrl })}
              disabled={isLoading}
              className="glass px-3 py-1 rounded text-sm hover:bg-white/20 transition-all duration-300 disabled:opacity-50"
            >
              Go
            </button>
          </div>

          {/* Browser View */}
          <div className="flex-1 glass rounded-lg overflow-hidden relative">
            {isLoading && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                <div className="glass px-6 py-3 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Executing action...</span>
                  </div>
                </div>
              </div>
            )}

            {screenshot ? (
              <img
                src={`data:image/png;base64,${screenshot}`}
                alt="Browser screenshot"
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/40">
                <div className="text-center">
                  <Monitor className="w-24 h-24 mx-auto mb-4 opacity-30" />
                  <p>Browser demo will appear here</p>
                  <p className="text-sm mt-2">AI will control the browser and show you the product</p>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-4 flex gap-2 flex-wrap">
            <button
              onClick={() => executeInstructions('scroll down')}
              disabled={isLoading}
              className="glass px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
            >
              <ChevronDown className="w-4 h-4" />
              Scroll Down
            </button>
            <button
              onClick={() => executeInstructions('scroll up')}
              disabled={isLoading}
              className="glass px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
            >
              <ChevronUp className="w-4 h-4" />
              Scroll Up
            </button>
            <button
              onClick={() => executeAction({ type: 'screenshot' })}
              disabled={isLoading}
              className="glass px-4 py-2 rounded-lg text-sm hover:bg-white/20 transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
          </div>

          {/* Info */}
          <div className="mt-4 text-xs text-white/50 text-center">
            The AI can navigate, click, type, and demonstrate your product in real-time
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
