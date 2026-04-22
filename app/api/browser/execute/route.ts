import { NextRequest, NextResponse } from 'next/server';
import { chromium, Browser, Page } from 'playwright';

// Store browser instances (in production, use Redis or similar)
const browserSessions = new Map<string, { browser: Browser; page: Page }>();

export async function POST(request: NextRequest) {
  try {
    const { sessionId, action } = await request.json();

    if (!sessionId || !action) {
      return NextResponse.json(
        { error: 'Session ID and action are required' },
        { status: 400 }
      );
    }

    console.log('🎬 Executing browser action:', action.type, 'for session:', sessionId);

    // Get or create browser session
    let session = browserSessions.get(sessionId);
    
    if (!session) {
      console.log('🌐 Creating new browser instance...');
      const browser = await chromium.launch({
        headless: true, // Run in headless mode for server
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      const page = await browser.newPage({
        viewport: { width: 1280, height: 720 }
      });
      
      session = { browser, page };
      browserSessions.set(sessionId, session);
      
      // Set default timeout
      page.setDefaultTimeout(10000);
    }

    const { page } = session;
    let screenshot = '';

    // Execute action based on type
    switch (action.type) {
      case 'navigate':
        if (action.url) {
          console.log('🔗 Navigating to:', action.url);
          await page.goto(action.url, { waitUntil: 'networkidle' });
        }
        break;

      case 'click':
        if (action.selector) {
          console.log('👆 Clicking:', action.selector);
          try {
            await page.click(action.selector, { timeout: 5000 });
            await page.waitForTimeout(1000); // Wait for any animations
          } catch (error) {
            console.error('Click failed, trying alternative selector');
            // Try to find by text content
            const elements = await page.locator(`text=${action.selector}`).all();
            if (elements.length > 0) {
              await elements[0].click();
            }
          }
        }
        break;

      case 'type':
        if (action.selector && action.value) {
          console.log('⌨️ Typing into:', action.selector);
          try {
            await page.fill(action.selector, action.value);
          } catch (error) {
            console.error('Type failed:', error);
          }
        }
        break;

      case 'scroll':
        console.log('📜 Scrolling:', action.value);
        const scrollAmount = action.value === 'down' ? 500 : -500;
        await page.evaluate((amount) => {
          window.scrollBy(0, amount);
        }, scrollAmount);
        await page.waitForTimeout(500);
        break;

      case 'wait':
        console.log('⏳ Waiting:', action.duration, 'ms');
        await page.waitForTimeout(action.duration || 2000);
        break;

      case 'screenshot':
        console.log('📸 Taking screenshot');
        const buffer = await page.screenshot({ fullPage: false });
        screenshot = buffer.toString('base64');
        break;

      default:
        console.warn('Unknown action type:', action.type);
    }

    // Always take a screenshot after action (unless it was a screenshot action)
    if (action.type !== 'screenshot') {
      const buffer = await page.screenshot({ fullPage: false });
      screenshot = buffer.toString('base64');
    }

    // Get current URL
    const currentUrl = page.url();

    return NextResponse.json({
      success: true,
      screenshot,
      currentUrl,
      sessionId
    });

  } catch (error: any) {
    console.error('❌ Browser automation error:', error);
    return NextResponse.json(
      { 
        error: 'Browser automation failed',
        details: error.message 
      },
      { status: 500 }
    );
  }
}

// Cleanup endpoint
export async function DELETE(request: NextRequest) {
  try {
    const { sessionId } = await request.json();
    
    const session = browserSessions.get(sessionId);
    if (session) {
      await session.browser.close();
      browserSessions.delete(sessionId);
      console.log('🗑️ Closed browser session:', sessionId);
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Error closing session:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// Cleanup old sessions periodically
setInterval(() => {
  console.log('🧹 Cleaning up browser sessions...');
  // In production, implement proper session management
}, 300000); // Every 5 minutes
