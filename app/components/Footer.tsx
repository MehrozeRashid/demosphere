'use client';

import { Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-solid border-t border-white/10 px-6 py-4 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <div className="text-sm text-white/60 flex items-center gap-2">
          Made with <Heart className="w-4 h-4 text-accent" fill="currentColor" /> using Groq AI
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="text-sm text-white/60 hover:text-accent transition-colors"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-sm text-white/60 hover:text-accent transition-colors"
          >
            Terms
          </a>
          <a
            href="#"
            className="text-sm text-white/60 hover:text-accent transition-colors flex items-center gap-1"
          >
            Support <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Version */}
        <div className="text-xs text-white/40">
          v1.0.0
        </div>
      </div>
    </footer>
  );
}
