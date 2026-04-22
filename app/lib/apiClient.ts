// API Client with retry logic, rate limiting, and error handling

interface RequestQueueItem {
  request: () => Promise<any>;
  resolve: (value: any) => void;
  reject: (error: any) => void;
  retries: number;
}

class APIClient {
  private queue: RequestQueueItem[] = [];
  private processing = false;
  private requestsInProgress = 0;
  private maxConcurrent = 3; // Max concurrent requests
  private retryDelay = 1000; // Initial retry delay in ms
  private maxRetries = 3;

  // Add request to queue
  async queueRequest<T>(requestFn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push({
        request: requestFn,
        resolve,
        reject,
        retries: 0
      });
      this.processQueue();
    });
  }

  // Process queued requests
  private async processQueue() {
    if (this.processing || this.queue.length === 0) return;
    if (this.requestsInProgress >= this.maxConcurrent) return;

    this.processing = true;
    const item = this.queue.shift();

    if (!item) {
      this.processing = false;
      return;
    }

    this.requestsInProgress++;

    try {
      const result = await this.executeWithRetry(item);
      item.resolve(result);
    } catch (error) {
      item.reject(error);
    } finally {
      this.requestsInProgress--;
      this.processing = false;
      // Process next item
      setTimeout(() => this.processQueue(), 100);
    }
  }

  // Execute request with exponential backoff retry
  private async executeWithRetry(item: RequestQueueItem): Promise<any> {
    try {
      return await item.request();
    } catch (error: any) {
      // Check if it's a rate limit error
      const isRateLimit = 
        error.status === 429 || 
        error.message?.includes('rate limit') ||
        error.message?.includes('too many requests');

      // Check if it's a network error
      const isNetworkError = 
        error.message?.includes('fetch') ||
        error.message?.includes('network');

      if ((isRateLimit || isNetworkError) && item.retries < this.maxRetries) {
        item.retries++;
        const delay = this.retryDelay * Math.pow(2, item.retries - 1); // Exponential backoff
        
        console.log(`⏳ Retry ${item.retries}/${this.maxRetries} after ${delay}ms`);
        
        await new Promise(resolve => setTimeout(resolve, delay));
        return this.executeWithRetry(item);
      }

      throw error;
    }
  }

  // Get queue status
  getQueueStatus() {
    return {
      queued: this.queue.length,
      inProgress: this.requestsInProgress,
      maxConcurrent: this.maxConcurrent
    };
  }
}

// Singleton instance
let apiClientInstance: APIClient | null = null;

export function getAPIClient(): APIClient {
  if (!apiClientInstance) {
    apiClientInstance = new APIClient();
  }
  return apiClientInstance;
}

// Chat API wrapper with caching
const responseCache = new Map<string, { response: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

export async function sendChatMessage(
  message: string,
  aiConfig: string,
  knowledgeBase: string,
  language: string = 'en-US',
  enableBrowserDemo: boolean = false
): Promise<{ text: string; audio: string; browserActions?: string[] }> {
  const client = getAPIClient();

  // Create cache key (hash of inputs)
  const cacheKey = `${message}-${aiConfig}-${language}-${knowledgeBase.substring(0, 100)}-${enableBrowserDemo}`;
  
  // Check cache
  const cached = responseCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    console.log('📦 Using cached response');
    return cached.response;
  }

  // Queue the request
  const response = await client.queueRequest(async () => {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message, 
        aiConfig, 
        knowledgeBase,
        language,
        enableBrowserDemo
      })
    });

    if (!res.ok) {
      const error: any = new Error(`API request failed: ${res.status}`);
      error.status = res.status;
      throw error;
    }

    return res.json();
  });

  // Cache the response
  responseCache.set(cacheKey, {
    response,
    timestamp: Date.now()
  });

  // Clean old cache entries
  if (responseCache.size > 50) {
    const now = Date.now();
    const entries = Array.from(responseCache.entries());
    for (const [key, value] of entries) {
      if (now - value.timestamp > CACHE_TTL) {
        responseCache.delete(key);
      }
    }
  }

  return response;
}
