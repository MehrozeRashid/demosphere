# Neural Interface Theme - Icon Mapping

## Lucide Icons to Replace Emojis

### Import Statement
```typescript
import { 
  Sparkles, Mic, Bot, User, Headphones, Globe, 
  BookOpen, Play, Settings, X, ChevronDown, ChevronUp,
  Camera, Upload, Check, AlertCircle, Loader2,
  Monitor, MousePointer, Scroll, RefreshCw
} from 'lucide-react';
```

### Icon Replacements

| Old Emoji | New Icon | Usage | Size |
|-----------|----------|-------|------|
| ✨ | `<Sparkles />` | Free Demo badge | 16px |
| 🎙️ | `<Mic />` | Voice Input, Listening | 20px |
| 🤖 | `<Bot />` | AI Powered, AI responses | 20px |
| 👾 | `<User />` | Animated Avatar, User | 20px |
| 🎧 | `<Headphones />` | Voice profiles | 20px |
| 🌐 | `<Globe />` | Language selector, Browser | 20px |
| 📚 | `<BookOpen />` | Knowledge base | 20px |
| ▶️ | `<Play />` | Start Demo | 24px |
| ⚙️ | `<Settings />` | Expert mode, Settings | 20px |
| ✕ | `<X />` | Close, End Call | 20px |
| ▼ | `<ChevronDown />` | Dropdown closed | 16px |
| ▲ | `<ChevronUp />` | Dropdown open | 16px |
| 📸 | `<Camera />` | Screenshot, Photo | 20px |
| 📤 | `<Upload />` | Upload files | 20px |
| ✓ | `<Check />` | Success, Checked | 16px |
| ⚠️ | `<AlertCircle />` | Warning, Error | 20px |
| 🔄 | `<Loader2 />` | Loading (animated) | 20px |
| 🖥️ | `<Monitor />` | Browser demo | 20px |
| 👆 | `<MousePointer />` | Click action | 16px |
| 📜 | `<Scroll />` | Scroll action | 16px |
| 🔃 | `<RefreshCw />` | Refresh | 16px |

### Component-Specific Updates

#### Landing Page (page.tsx)
- Free Demo Badge: `<Sparkles className="w-4 h-4" />`
- Voice Input: `<Mic className="w-5 h-5" />`
- AI Powered: `<Bot className="w-5 h-5" />`
- Animated Avatar: `<User className="w-5 h-5" />`
- Start Button: `<Play className="w-6 h-6" />`

#### Mode Selector
- Voice Only: `<Mic className="w-6 h-6" />`
- Voice + Avatar: `<User className="w-6 h-6" />`
- Presentation: `<Monitor className="w-6 h-6" />`
- Expert: `<Settings className="w-6 h-6" />`

#### Voice Profile Selector
- Icon: `<Headphones className="w-12 h-12" />`

#### Language Selector
- Icon: `<Globe className="w-12 h-12" />`

#### Knowledge Base Manager
- Icon: `<BookOpen className="w-12 h-12" />`
- Upload: `<Upload className="w-5 h-5" />`

#### Custom Avatar Uploader
- Icon: `<Camera className="w-6 h-6" />`

#### Browser Demo
- Icon: `<Monitor className="w-6 h-6" />`
- Scroll Down: `<ChevronDown className="w-5 h-5" />`
- Scroll Up: `<ChevronUp className="w-5 h-5" />`
- Refresh: `<RefreshCw className="w-5 h-5" />`

#### Chat Panel
- Status dots remain as CSS elements with animations

### Color Classes

Replace emoji colors with theme colors:
- Primary action: `text-[#00D4AA]` (electric accent)
- Secondary: `text-[#7B61FF]` (neural purple)
- Text: `text-[#F0F4F8]` (crisp white)
- Muted: `text-[#F0F4F8]/60`

### Gradient Classes

- Primary gradient: `bg-gradient-to-r from-[#00D4AA] to-[#00B894]`
- Neural gradient: `bg-gradient-to-r from-[#7B61FF] to-[#00D4AA]`
- Subtle gradient: `bg-gradient-to-r from-[#7B61FF]/20 to-[#00D4AA]/20`
