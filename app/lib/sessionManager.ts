'use client';

import { ConversationFramework, DEFAULT_FRAMEWORK_CONFIG, FrameworkConfig } from './framework';

export class SessionManager {
  private framework: ConversationFramework;
  private sessionId: string | null = null;
  private isActive: boolean = false;
  
  constructor(config?: Partial<FrameworkConfig>) {
    const fullConfig = {
      ...DEFAULT_FRAMEWORK_CONFIG,
      ...config
    };
    
    this.framework = new ConversationFramework(fullConfig);
  }
  
  async startSession(userId?: string): Promise<string> {
    try {
      this.sessionId = await this.framework.startSession(userId);
      this.isActive = true;
      
      console.log('Session started:', this.sessionId);
      return this.sessionId;
    } catch (error) {
      console.error('Failed to start session:', error);
      throw error;
    }
  }
  
  async endSession(): Promise<void> {
    if (!this.isActive || !this.sessionId) return;
    
    try {
      await this.framework.endSession();
      this.isActive = false;
      this.sessionId = null;
      
      console.log('Session ended');
    } catch (error) {
      console.error('Failed to end session:', error);
    }
  }
  
  async setMode(mode: 'voice-only' | 'voice-avatar' | 'presentation' | 'expert'): Promise<void> {
    if (!this.isActive) {
      throw new Error('Session not active');
    }
    
    await this.framework.setMode(mode);
    console.log('Mode set to:', mode);
  }
  
  async processMessage(message: string, aiConfig?: string): Promise<{
    response: string;
    actions?: any[];
    nextSteps?: string[];
  }> {
    if (!this.isActive) {
      throw new Error('Session not active');
    }
    
    // Process through framework
    const result = await this.framework.processMessage(message);
    
    // Log for analytics
    this.logInteraction(message, result.response);
    
    return result;
  }
  
  getSessionInfo() {
    return {
      sessionId: this.sessionId,
      isActive: this.isActive,
      startTime: this.isActive ? new Date() : null
    };
  }
  
  private logInteraction(userMessage: string, aiResponse: string) {
    // Analytics logging
    console.log('Interaction logged:', {
      sessionId: this.sessionId,
      userMessage: userMessage.substring(0, 50) + '...',
      aiResponse: aiResponse.substring(0, 50) + '...',
      timestamp: new Date()
    });
  }
}

// Global session manager instance
let globalSessionManager: SessionManager | null = null;

export function getSessionManager(config?: Partial<FrameworkConfig>): SessionManager {
  if (!globalSessionManager) {
    globalSessionManager = new SessionManager(config);
  }
  return globalSessionManager;
}

export function resetSessionManager(): void {
  if (globalSessionManager) {
    globalSessionManager.endSession();
    globalSessionManager = null;
  }
}