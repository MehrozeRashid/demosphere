# Browser Automation Feature Guide

## Overview

Your AI Avatar Demo now includes **browser automation** capability, allowing the AI to control a real web browser and demonstrate products in real-time - just like Karumi.ai!

## What It Does

The AI can now:
- 🌐 Navigate to any website
- 👆 Click buttons and links
- ⌨️ Fill out forms
- 📜 Scroll pages
- 📸 Take screenshots
- 🎯 Demonstrate product features live

## How It Works

### Architecture

```
User speaks → AI understands → Generates browser actions → Playwright executes → Screenshot shown
```

1. **User asks** to see something (e.g., "Show me how to sign up")
2. **AI generates** browser commands (e.g., "navigate to signup page, click button")
3. **Playwright** executes commands in a real Chrome browser
4. **Screenshot** is captured and shown to user
5. **AI explains** what it's doing

### Components Created

1. **`app/lib/browserAutomation.ts`** - Client-side automation manager
   - Manages browser sessions
   - Parses AI instructions into actions
   - Communicates with server

2. **`app/api/browser/execute/route.ts`** - Server-side browser controller
   - Launches Playwright/Chromium
   - Executes browser actions
   - Returns screenshots

3. **`app/components/BrowserDemo.tsx`** - UI component
   - Displays browser screenshots
   - Shows URL bar
   - Quick action buttons

4. **Updated `app/api/chat/route.ts`** - AI integration
   - AI can suggest browser actions
   - Extracts [BROWSER:action] commands
   - Returns actions to client

## How to Use

### For Users

1. **Enable Browser Demo**
   - On landing page, check "Enable Browser Demo"
   - Start the demo

2. **Ask AI to demonstrate**
   - "Show me your homepage"
   - "Demonstrate the sign-up process"
   - "Navigate to the pricing page"
   - "Click the login button"

3. **AI will control browser**
   - Browser opens automatically
   - AI navigates and clicks
   - You see live screenshots
   - AI explains each step

### For Developers

**Example: Demo your product**

```typescript
// AI will understand natural language
User: "Show me how to create an account"

// AI generates:
[BROWSER:navigate to https://your-product.com/signup]
[BROWSER:click the Sign Up button]
[BROWSER:type demo@example.com into email field]
[BROWSER:type password123 into password field]
[BROWSER:click the Create Account button]

// Each action is executed and screenshot shown
```

**Supported Actions:**

```typescript
// Navigate
{ type: 'navigate', url: 'https://example.com' }

// Click
{ type: 'click', selector: 'button:has-text("Sign Up")' }

// Type
{ type: 'type', selector: 'input[name="email"]', value: 'test@example.com' }

// Scroll
{ type: 'scroll', value: 'down' } // or 'up'

// Wait
{ type: 'wait', duration: 2000 } // milliseconds

// Screenshot
{ type: 'screenshot' }
```

## Configuration

### Environment Variables

No additional environment variables needed! Uses existing setup.

### Browser Settings

Edit `app/api/browser/execute/route.ts`:

```typescript
const browser = await chromium.launch({
  headless: true, // false to see browser window
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});

const page = await browser.newPage({
  viewport: { width: 1280, height: 720 } // Adjust resolution
});
```

### Timeout Settings

```typescript
page.setDefaultTimeout(10000); // 10 seconds
```

## AI Instructions

The AI is trained to recognize demo requests:

**Trigger phrases:**
- "Show me..."
- "Demonstrate..."
- "Navigate to..."
- "Click on..."
- "How do I..."
- "Walk me through..."

**AI Response Format:**
```
[BROWSER:navigate to https://example.com]
Let me show you our homepage. I'm navigating there now.

[BROWSER:click the Features button]
Now I'll click on Features to show you what we offer.
```

## Customization

### Add Custom Demo Flows

Edit `app/lib/browserAutomation.ts`:

```typescript
parseInstructions(instructions: string): BrowserAction[] {
  // Add your custom patterns
  if (instructions.includes('demo signup')) {
    return [
      { type: 'navigate', url: 'https://your-site.com/signup' },
      { type: 'click', selector: 'button.signup' },
      { type: 'type', selector: 'input[name="email"]', value: 'demo@example.com' },
      { type: 'screenshot' }
    ];
  }
}
```

### Improve Selector Detection

```typescript
private guessSelector(target: string): string {
  // Add your product-specific selectors
  if (target.includes('dashboard')) {
    return 'a[href="/dashboard"]';
  }
  
  if (target.includes('settings')) {
    return 'button#settings-btn';
  }
  
  // Fallback to text search
  return `*:has-text("${target}")`;
}
```

## Security Considerations

### Important Notes

1. **Sandboxed Execution** - Browser runs in isolated environment
2. **No User Data** - Demo uses test data only
3. **Rate Limiting** - Limit concurrent browser sessions
4. **Timeout Protection** - Sessions auto-close after inactivity
5. **URL Whitelist** - Consider restricting to your domains

### Production Recommendations

```typescript
// Add URL whitelist
const ALLOWED_DOMAINS = [
  'your-product.com',
  'demo.your-product.com'
];

if (!ALLOWED_DOMAINS.some(domain => action.url?.includes(domain))) {
  throw new Error('URL not allowed');
}

// Add rate limiting
const MAX_SESSIONS_PER_USER = 3;
const MAX_ACTIONS_PER_MINUTE = 20;

// Add session cleanup
setInterval(() => {
  cleanupOldSessions();
}, 300000); // Every 5 minutes
```

## Performance

### Resource Usage

- **Memory**: ~200MB per browser session
- **CPU**: Moderate during actions
- **Network**: Depends on pages loaded

### Optimization Tips

1. **Use headless mode** - Faster, less resources
2. **Limit viewport size** - Smaller screenshots
3. **Cache screenshots** - Reduce redundant actions
4. **Close sessions** - Clean up after demos
5. **Use CDN** - Serve screenshots from CDN

### Scaling

For production with many users:

```typescript
// Use Redis for session management
import Redis from 'ioredis';
const redis = new Redis();

// Store session data
await redis.set(`session:${sessionId}`, JSON.stringify(sessionData));

// Use browser pool
import { BrowserPool } from 'browser-pool';
const pool = new BrowserPool({ max: 10 });
```

## Troubleshooting

### Browser won't start

```bash
# Install Chromium
npx playwright install chromium

# Check permissions
chmod +x node_modules/.bin/playwright
```

### Actions failing

```typescript
// Increase timeout
page.setDefaultTimeout(30000);

// Add wait for selector
await page.waitForSelector('button', { timeout: 5000 });

// Use more specific selectors
await page.click('button[data-testid="signup"]');
```

### Screenshots not showing

```typescript
// Check screenshot encoding
const buffer = await page.screenshot({ 
  fullPage: false,
  type: 'png' 
});
const base64 = buffer.toString('base64');
```

## Examples

### Example 1: Product Tour

```typescript
User: "Give me a tour of your product"

AI Actions:
1. Navigate to homepage
2. Scroll to features section
3. Click "See Demo" button
4. Navigate through demo pages
5. Show pricing
```

### Example 2: Sign-up Flow

```typescript
User: "Show me how to create an account"

AI Actions:
1. Navigate to /signup
2. Fill email field
3. Fill password field
4. Click "Create Account"
5. Show success page
```

### Example 3: Feature Demo

```typescript
User: "Demonstrate the dashboard"

AI Actions:
1. Navigate to /dashboard
2. Click through different sections
3. Show key features
4. Explain functionality
```

## Next Steps

1. ✅ Browser automation working
2. 🔄 Test with your product
3. 📝 Create demo scripts
4. 🎨 Customize UI
5. 🚀 Deploy to production

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Browser Automation Best Practices](https://playwright.dev/docs/best-practices)
- [Karumi.ai Demo Video](https://www.loom.com/share/e7f7e00f2284478e8335f8f4d4dac6bd)

---

**You now have browser automation like Karumi.ai!** 🎉

The AI can control a real browser, demonstrate your product, and provide interactive demos 24/7.
