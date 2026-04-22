// Browser Automation System
// Allows AI to control a browser and demonstrate products

export interface BrowserAction {
  type: 'navigate' | 'click' | 'type' | 'scroll' | 'wait' | 'screenshot';
  selector?: string;
  value?: string;
  url?: string;
  duration?: number;
}

export interface BrowserSession {
  id: string;
  url: string;
  screenshot?: string;
  actions: BrowserAction[];
  createdAt: Date;
}

class BrowserAutomationManager {
  private sessions: Map<string, BrowserSession> = new Map();

  // Create a new browser session
  createSession(url: string): string {
    const sessionId = Date.now().toString();
    const session: BrowserSession = {
      id: sessionId,
      url,
      screenshot: '',
      actions: [],
      createdAt: new Date()
    };
    
    this.sessions.set(sessionId, session);
    console.log('🌐 Created browser session:', sessionId);
    return sessionId;
  }

  // Get session
  getSession(sessionId: string): BrowserSession | undefined {
    return this.sessions.get(sessionId);
  }

  // Execute browser action
  async executeAction(sessionId: string, action: BrowserAction): Promise<string> {
    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new Error('Session not found');
    }

    session.actions.push(action);

    // Call server-side API to execute action
    try {
      const response = await fetch('/api/browser/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, action })
      });

      if (!response.ok) {
        throw new Error('Failed to execute browser action');
      }

      const data = await response.json();
      
      // Update screenshot if returned
      if (data.screenshot) {
        session.screenshot = data.screenshot;
      }

      return data.screenshot || '';
    } catch (error) {
      console.error('Browser action error:', error);
      throw error;
    }
  }

  // Parse AI instructions into browser actions
  parseInstructions(instructions: string, currentUrl: string): BrowserAction[] {
    const actions: BrowserAction[] = [];
    const lower = instructions.toLowerCase();

    // Navigate
    if (lower.includes('go to') || lower.includes('navigate to') || lower.includes('open')) {
      const urlMatch = instructions.match(/(?:go to|navigate to|open)\s+([^\s,]+)/i);
      if (urlMatch) {
        actions.push({ type: 'navigate', url: urlMatch[1] });
      }
    }

    // Click
    if (lower.includes('click')) {
      const clickMatch = instructions.match(/click\s+(?:on\s+)?(?:the\s+)?["']?([^"']+)["']?/i);
      if (clickMatch) {
        const target = clickMatch[1].trim();
        actions.push({ type: 'click', selector: this.guessSelector(target) });
      }
    }

    // Type/Fill
    if (lower.includes('type') || lower.includes('enter') || lower.includes('fill')) {
      const typeMatch = instructions.match(/(?:type|enter|fill)\s+["']([^"']+)["']/i);
      const intoMatch = instructions.match(/(?:into|in)\s+(?:the\s+)?["']?([^"']+)["']?/i);
      
      if (typeMatch && intoMatch) {
        actions.push({
          type: 'type',
          selector: this.guessSelector(intoMatch[1]),
          value: typeMatch[1]
        });
      }
    }

    // Scroll
    if (lower.includes('scroll')) {
      actions.push({ type: 'scroll', value: lower.includes('down') ? 'down' : 'up' });
    }

    // Wait
    if (lower.includes('wait')) {
      const waitMatch = instructions.match(/wait\s+(\d+)/i);
      actions.push({ type: 'wait', duration: waitMatch ? parseInt(waitMatch[1]) : 2000 });
    }

    // Always take screenshot at the end
    actions.push({ type: 'screenshot' });

    return actions;
  }

  // Guess CSS selector from natural language
  private guessSelector(target: string): string {
    const lower = target.toLowerCase().trim();

    // Common button patterns
    if (lower.includes('button') || lower.includes('btn')) {
      const text = lower.replace(/button|btn/gi, '').trim();
      return `button:has-text("${text}")`;
    }

    // Input fields
    if (lower.includes('email')) return 'input[type="email"], input[name*="email"]';
    if (lower.includes('password')) return 'input[type="password"]';
    if (lower.includes('search')) return 'input[type="search"], input[placeholder*="search"]';
    if (lower.includes('name')) return 'input[name*="name"]';

    // Links
    if (lower.includes('link')) {
      const text = lower.replace(/link/gi, '').trim();
      return `a:has-text("${text}")`;
    }

    // Generic - try to find by text
    return `*:has-text("${target}")`;
  }

  // Clean up old sessions
  cleanupSessions(maxAge: number = 3600000) { // 1 hour
    const now = Date.now();
    for (const [id, session] of this.sessions.entries()) {
      if (now - session.createdAt.getTime() > maxAge) {
        this.sessions.delete(id);
        console.log('🗑️ Cleaned up session:', id);
      }
    }
  }

  // Get all sessions
  getAllSessions(): BrowserSession[] {
    return Array.from(this.sessions.values());
  }
}

// Singleton instance
let browserAutomationInstance: BrowserAutomationManager | null = null;

export function getBrowserAutomation(): BrowserAutomationManager {
  if (!browserAutomationInstance) {
    browserAutomationInstance = new BrowserAutomationManager();
  }
  return browserAutomationInstance;
}
