# Browser Demo Testing Guide

## How to Test Browser Automation

### Step 1: Enable Browser Demo

1. Start the app: `npm run dev`
2. Go to http://localhost:3000
3. On the landing page, check the box: **"🌐 Enable Browser Demo"**
4. Click **"Start Demo"**

### Step 2: Test Voice Commands

Once the demo is active, try these commands:

#### Basic Navigation
- **"Show me Google"**
- **"Open YouTube"**
- **"Navigate to Wikipedia"**
- **"Go to GitHub"**

#### With Full URLs
- **"Open https://example.com"**
- **"Show me https://google.com"**
- **"Navigate to https://youtube.com"**

#### Browser Actions
- **"Scroll down"**
- **"Scroll up"**
- **"Click the search button"** (on a page with a search button)
- **"Type hello into the search box"** (on a page with a search box)

### Step 3: Manual Browser Control

1. Click the **"🌐 Show Browser"** button (appears when browser demo is enabled)
2. You'll see a browser window overlay
3. Type a URL in the address bar
4. Click **"Go"** to navigate
5. Use quick action buttons:
   - **⬇️ Scroll Down**
   - **⬆️ Scroll Up**
   - **📸 Refresh**

### Expected Behavior

When you say "Show me Google":

1. ✅ AI responds: "Let me open Google for you..."
2. ✅ Browser demo window appears automatically
3. ✅ Browser navigates to google.com
4. ✅ Screenshot of Google homepage is displayed
5. ✅ AI explains what it's doing

### Troubleshooting

#### AI says it can't control browser

**Problem:** AI responds "I'm not capable of interacting with your browser..."

**Solution:** Make sure:
- ✅ "Enable Browser Demo" checkbox is checked
- ✅ You clicked "Start Demo" AFTER enabling it
- ✅ Restart the demo if you enabled it mid-session

#### Browser window doesn't appear

**Problem:** AI responds correctly but no browser window shows

**Solution:**
- Click the **"🌐 Show Browser"** button manually
- Check browser console for errors (F12)
- Make sure Playwright is installed: `npx playwright install chromium`

#### Actions not executing

**Problem:** Browser window shows but nothing happens

**Solution:**
- Check server console for errors
- Make sure the API route is working: http://localhost:3000/api/browser/execute
- Restart the dev server: `npm run dev`

#### Screenshots not showing

**Problem:** Browser window is blank

**Solution:**
- Wait a few seconds for the page to load
- Click **"📸 Refresh"** button
- Check if the URL is accessible
- Try a simpler URL like https://example.com

### Test Checklist

- [ ] Enable browser demo checkbox
- [ ] Start demo
- [ ] Say "Show me Google"
- [ ] Browser window appears
- [ ] Screenshot shows Google homepage
- [ ] Say "Scroll down"
- [ ] Screenshot updates showing scrolled page
- [ ] Click "🌐 Show Browser" button manually
- [ ] Type URL and click Go
- [ ] Screenshot updates with new page
- [ ] Close browser window
- [ ] Say "Open YouTube"
- [ ] Browser window reopens automatically

### Example Session

```
You: "Show me Google"
AI: [BROWSER:navigate to https://google.com]
    "Let me open Google for you. You'll see the Google homepage now."
    
[Browser window appears showing Google]

You: "Scroll down"
AI: [BROWSER:scroll down]
    "I'm scrolling down the page for you."
    
[Screenshot updates showing scrolled content]

You: "Now show me YouTube"
AI: [BROWSER:navigate to https://youtube.com]
    "Opening YouTube now."
    
[Screenshot updates showing YouTube]
```

### Advanced Testing

#### Test Form Filling
1. Say: "Open https://example.com"
2. Say: "Click the More information link"
3. Say: "Scroll down"

#### Test Multiple Actions
1. Say: "Show me Google, then scroll down, then scroll up"
2. AI should execute all actions in sequence

#### Test Error Handling
1. Say: "Open https://invalid-url-that-doesnt-exist.com"
2. Should handle gracefully

### Debug Mode

To see detailed logs:

1. Open browser console (F12)
2. Look for these logs:
   - `🌐 Browser actions detected:`
   - `🎬 Executing browser action:`
   - `📸 Taking screenshot`
   - `✅ Browser action completed`

3. Check server console for:
   - `🌐 Creating new browser instance...`
   - `🔗 Navigating to:`
   - `📸 Taking screenshot`

### Performance Notes

- First browser action takes 2-3 seconds (launching browser)
- Subsequent actions are faster (1-2 seconds)
- Screenshots are ~100-200KB each
- Browser sessions auto-cleanup after 1 hour

### Known Limitations

- Browser runs in headless mode (no visible window on server)
- Some websites may block automation
- Complex interactions may need better selectors
- Rate limited to prevent abuse

### Success Criteria

✅ Browser demo is working if:
1. AI responds with browser actions
2. Browser window appears
3. Screenshots update
4. Actions execute correctly
5. No console errors

---

**Ready to test!** Enable browser demo and say "Show me Google" to get started! 🚀
