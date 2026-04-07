import Groq from 'groq-sdk';
import { generateSystemPrompt, getAIConfig } from './aiConfig';

// Initialize Groq client
export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Generate system prompt from configuration
// You can change 'default' to 'customerService', 'tutor', or add your own
const AI_CONFIG_TYPE = 'default'; // Change this to switch AI personalities
export const SYSTEM_PROMPT = generateSystemPrompt(getAIConfig(AI_CONFIG_TYPE as any));

// Available models
export const CHAT_MODEL = 'llama-3.3-70b-versatile';
export const TTS_MODEL = 'playai-tts';
export const TTS_VOICE = 'Aaliyah-PlayAI';
