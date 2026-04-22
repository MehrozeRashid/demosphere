# Custom Avatar Images

This folder is for storing custom avatar images that can be used in the AI Avatar Demo.

## How to Use

### Option 1: Upload via UI (Recommended)
1. Go to the demo landing page
2. Find the "Custom Avatar Image" section
3. Click "Upload Image" and select your imagethere's a platform called karumi.ai they have a chat bot i want to know how it works because i want ot create same like that

4. The image will be stored in your browser's localStorage
5. Start the demo to see your custom avatar in action

### Option 2: Place Images in This Folder
You can also place images directly in this folder and reference them in your code:

```typescript
// Example: Use an image from this folder
const avatarImage = '/avatars/my-avatar.png';
```

## Image Requirements

- **Formats**: JPG, PNG, GIF, WebP
- **Max Size**: 5MB
- **Recommended**: Square images (1:1 aspect ratio) work best
- **Recommended Size**: 512x512px or larger for best quality

## Tips for Best Results

1. **Use square images** - They display better in the circular avatar frame
2. **High contrast** - Images with clear subjects work best
3. **Centered subject** - Make sure the main subject is centered
4. **Good lighting** - Well-lit images look more professional
5. **Simple backgrounds** - Avoid busy backgrounds for clarity

## Examples

Good avatar images:
- Professional headshots
- Company logos
- Product images
- Character illustrations
- Brand mascots

## Storage

- Images uploaded via UI are stored in browser localStorage (base64)
- Images in this folder are served as static assets
- localStorage images persist until cleared by the user

## Removing Custom Images

To remove a custom avatar image:
1. Click the "Remove" button in the Custom Avatar Image section
2. Or clear your browser's localStorage
3. The demo will fall back to the generated avatar

## Technical Details

- Images are converted to base64 when uploaded via UI
- Maximum localStorage size varies by browser (typically 5-10MB)
- Images in this folder are publicly accessible at `/avatars/filename.ext`
