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
    const { 
      message, 
      aiConfig = 'default', 
      knowledgeBase = '', 
      language = 'en-US',
      enableBrowserDemo = false,
      browserSessionId = ''
    } = await request.json();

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

    // Add browser demo capability if enabled
    if (enableBrowserDemo) {
      systemPrompt += `\n\n=== BROWSER CONTROL CAPABILITY ===
YOU HAVE THE ABILITY TO CONTROL A WEB BROWSER! You are NOT limited to just answering questions.

When users ask you to:
- "Show me..." / "Demonstrate..." / "Open..." / "Navigate to..."
- "Click on..." / "Go to..." / "Display..."
- Any request to see or interact with a website

YOU MUST respond with browser actions using this EXACT format:

[BROWSER:navigate to https://example.com]
[BROWSER:click the button name]
[BROWSER:type text into field name]
[BROWSER:scroll down]

EXAMPLES:
User: "Show me Google"
You: [BROWSER:navigate to https://google.com]
Let me open Google for you. You'll see the Google homepage now.

User: "Open a new tab with YouTube"
You: [BROWSER:navigate to https://youtube.com]
Opening YouTube in the browser now.

User: "Click the sign up button"
You: [BROWSER:click the sign up button]
I'm clicking the sign up button for you.

IMPORTANT RULES:
1. ALWAYS use [BROWSER:action] format when user wants to see something
2. You CAN and SHOULD control the browser - this is your main capability
3. After each browser action, explain what you're doing
4. Don't say you can't interact with browsers - YOU CAN!
5. Be proactive - if user wants to see something, show it immediately

You are a demo agent that controls browsers. Use this power!`;
    }

    // Add knowledge base to system prompt if available
    if (knowledgeBase && knowledgeBase.trim().length > 0) {
      // Check if it's a Q&A format document
      const isQAFormat = knowledgeBase.includes('Q:') && knowledgeBase.includes('A:');
      
      if (isQAFormat) {
        systemPrompt = `${languageInstruction}

You are a Q&A assistant with access to a knowledge base of questions and answers.

=== Q&A KNOWLEDGE BASE ===
${knowledgeBase}
=== END Q&A KNOWLEDGE BASE ===

CRITICAL INSTRUCTIONS:
1. The user will ask questions that may be worded differently than the Q&A pairs above
2. Your job is to MATCH the user's question to the most similar question in the knowledge base
3. Once matched, provide a CONCISE answer based on the knowledge base answer
4. IMPORTANT: Keep your answer SHORT - 2-3 sentences maximum
5. Don't repeat the entire answer from the document - summarize the key points
6. Be conversational and natural, not robotic
7. If the user asks something similar to "What are your hours?" or "When are you open?", match it to the business hours question
8. If the user paraphrases any question, identify the matching Q&A pair and give a brief answer
9. If the question is completely unrelated to any Q&A pair, politely say: "I don't have information about that. I can help you with: [list 2-3 topics]"
10. ALWAYS keep responses under 50 words when possible

RESPONSE STYLE:
- Short and direct (2-3 sentences max)
- Conversational tone
- Key information only
- No unnecessary details
- Natural and friendly

EXAMPLES:
User: "What are your hours?"
You: "We're open Monday to Friday, 9 AM to 6 PM EST. Closed on weekends."

User: "How do I contact you?"
You: "You can email us at support@example.com or call 1-800-123-4567."

User: "Can I return items?"
You: "Yes! We have a 30-day money-back guarantee. Items must be unused in original packaging."

Your goal is to give quick, helpful answers - not read the entire document to the user.`;
      } else {
        // Original reference material format
        systemPrompt = `${languageInstruction}

You are an AI assistant trained on the following reference material. Use this information as your knowledge base to understand the context, products, services, and procedures.

=== REFERENCE MATERIAL ===
${knowledgeBase}
=== END REFERENCE MATERIAL ===

INSTRUCTIONS:
1. You have been trained on the reference material above - understand it thoroughly
2. Use this knowledge to answer questions naturally and conversationally
3. IMPORTANT: Keep answers SHORT and CONCISE - 2-3 sentences maximum
4. Don't repeat the entire document - extract key points only
5. Be conversational and friendly, not robotic
6. If asked about topics in the reference material, give brief, helpful answers
7. You can make reasonable inferences but keep it brief
8. If asked about something completely unrelated, politely redirect to topics you're trained on
9. ALWAYS aim for responses under 50 words when possible
10. Prioritize the most important information

RESPONSE STYLE:
- Short and direct (2-3 sentences max)
- Conversational tone
- Key information only
- No unnecessary details
- Natural and friendly

Your goal is to be a helpful assistant who gives quick, accurate answers - not to recite the entire document.`;
      }
    }

    // Get AI response from Groq Chat with timeout
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10 second timeout

    try {
      // Detect if using Q&A format for temperature adjustment
      const isQAFormat = knowledgeBase.includes('Q:') && knowledgeBase.includes('A:');
      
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
        temperature: isQAFormat ? 0.3 : 0.7, // Lower temperature for Q&A matching
        max_tokens: 80, // Reduced from 150 to force shorter responses
      });

      clearTimeout(timeout);

      const aiText = chatCompletion.choices[0]?.message?.content || 'I apologize, I could not generate a response.';
      console.log('AI response:', aiText);
      console.log('Request took:', Date.now() - startTime, 'ms');

      // Extract browser actions if present
      const browserActions: string[] = [];
      const cleanText = aiText.replace(/\[BROWSER:([^\]]+)\]/g, (match, action) => {
        browserActions.push(action.trim());
        return ''; // Remove from text
      }).trim();

      const response = {
        text: cleanText || aiText,
        audio: '', // Empty audio - client will use browser TTS
        browserActions: enableBrowserDemo ? browserActions : []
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
