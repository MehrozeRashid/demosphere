import { NextRequest, NextResponse } from 'next/server';
import { groq, CHAT_MODEL } from '@/app/lib/groq';
import { generateSystemPrompt, getAIConfig, CUSTOM_CONFIGS } from '@/app/lib/aiConfig';
import { getLanguageInstruction } from '@/app/lib/languageConfig';

// Simple in-memory cache for responses
const responseCache = new Map<string, { response: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    const { message, aiConfig = 'default', knowledgeBase = '', language = 'en-US' } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Validate message length
    if (message.length > 500) {
      return NextResponse.json(
        { error: 'Message too long. Please keep it under 500 characters.' },
        { status: 400 }
      );
    }

    // Create cache key
    const cacheKey = `${message.toLowerCase().trim()}-${aiConfig}-${language}-${knowledgeBase.substring(0, 100)}`;
    
    // Check cache
    const cached = responseCache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      console.log('📦 Returning cached response');
      return NextResponse.json(cached.response);
    }

    console.log('Processing message:', message, 'with config:', aiConfig, 'language:', language);
    console.log('Knowledge base length:', knowledgeBase.length);

    // Get the appropriate AI configuration
    const configKey = aiConfig as keyof typeof CUSTOM_CONFIGS;
    const selectedConfig = getAIConfig(configKey);
    let systemPrompt = generateSystemPrompt(selectedConfig);

    // Add language instruction
    const languageInstruction = getLanguageInstruction(language);
    systemPrompt = `${languageInstruction}\n\n${systemPrompt}`;

    // Add knowledge base to system prompt if available
    if (knowledgeBase && knowledgeBase.trim().length > 0) {
      systemPrompt = `${languageInstruction}

You are an AI assistant trained on the following reference material. Use this information as your knowledge base to understand the context, products, services, and procedures.

=== REFERENCE MATERIAL ===
${knowledgeBase}
=== END REFERENCE MATERIAL ===

INSTRUCTIONS:
1. You have been trained on the reference material above - understand it thoroughly
2. Use this knowledge to answer questions naturally and conversationally
3. You can elaborate, explain, and provide helpful context beyond what's written
4. If asked about topics in the reference material, answer confidently using your understanding
5. You can make reasonable inferences and provide related information
6. If asked about something completely unrelated to the reference material, politely redirect to topics you're trained on
7. Be helpful, friendly, and knowledgeable about the subject matter
8. Answer as if you're an expert who has studied this material
9. Keep responses concise and under 150 words

Your goal is to be a knowledgeable assistant about the topics covered in the reference material, using your AI capabilities to provide comprehensive, natural answers.`;
    }

    // Get AI response from Groq Chat with timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          {
            role: 'user',
            content: message,
          },
        ],
        model: CHAT_MODEL,
        temperature: 0.7,
        max_tokens: 150,
      });

      clearTimeout(timeout);

      const aiText = chatCompletion.choices[0]?.message?.content || 'I apologize, I could not generate a response.';
      console.log('AI response:', aiText);
      console.log('Request took:', Date.now() - startTime, 'ms');

      const response = {
        text: aiText,
        audio: '', // Empty audio - client will use browser TTS
      };

      // Cache the response
      responseCache.set(cacheKey, {
        response,
        timestamp: Date.now()
      });

      // Clean old cache entries (keep max 100 entries)
      if (responseCache.size > 100) {
        const now = Date.now();
        const entries = Array.from(responseCache.entries());
        for (const [key, value] of entries) {
          if (now - value.timestamp > CACHE_TTL) {
            responseCache.delete(key);
          }
        }
      }

      return NextResponse.json(response);

    } catch (apiError: any) {
      clearTimeout(timeout);
      
      // Handle rate limiting
      if (apiError.status === 429 || apiError.message?.includes('rate limit')) {
        console.error('⚠️ Rate limit hit');
        return NextResponse.json(
          { error: 'Service is busy. Please try again in a moment.' },
          { status: 429 }
        );
      }
      
      throw apiError;
    }

  } catch (error: any) {
    console.error('API error:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to process request',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
