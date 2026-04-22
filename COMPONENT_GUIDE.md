# Component Guide

## Component Hierarchy

```
App (page.tsx)
├── Header
│   ├── Logo & Branding
│   ├── Session Status
│   └── Settings Button
│
├── ConfigPanel (Slide-in)
│   ├── AI Configuration
│   ├── Voice Profile
│   ├── Language Selector
│   ├── Avatar Uploader
│   ├── Browser Demo Toggle
│   └── Knowledge Base Manager
│
├── Main Content (Conditional)
│   │
│   ├── LandingSection (when !isActive)
│   │   ├── Hero Section
│   │   ├── Feature Badges
│   │   ├── Mode Selector
│   │   └── Action Buttons
│   │
│   └── ActiveSession (when isActive)
│       ├── Status Bar
│       ├── Browser Demo Modal
│       └── Dynamic Layout
│           ├── Voice Only View
│           ├── Presentation View
│           └── Voice + Avatar View
│               ├── Avatar Section
│               │   ├── Avatar Customizer
│               │   ├── Avatar Display
│               │   ├── Audio Waves
│               │   └── Status Text
│               └── Chat Panel
│
└── Footer (when !isActive)
    ├── Branding
    ├── Links
    └── Version
```

## Component Props

### Header
```typescript
interface HeaderProps {
  isActive: boolean;
  onSettingsClick?: () => void;
}
```

### ConfigPanel
```typescript
interface ConfigPanelProps {
  isOpen: boolean;
  onClose: () => void;
  aiConfig: string;
  onAiConfigChange: (config: string) => void;
  voiceProfile: string;
  onVoiceProfileChange: (profile: string) => void;
  selectedLanguage: string;
  onLanguageChange: (lang: string) => void;
  customAvatarImage: string;
  onAvatarImageChange: (image: string) => void;
  enableBrowserDemo: boolean;
  onBrowserDemoChange: (enabled: boolean) => void;
  knowledgeBaseContent: string;
  onKnowledgeBaseUpdate: () => void;
}
```

### LandingSection
```typescript
interface LandingSectionProps {
  conversationMode: ConversationMode;
  onModeChange: (mode: ConversationMode) => void;
  onStartDemo: () => void;
  onOpenSettings: () => void;
  knowledgeBaseActive: boolean;
  browserDemoActive: boolean;
}
```

### ActiveSession
```typescript
interface ActiveSessionProps {
  conversationMode: ConversationMode;
  messages: Message[];
  status: DemoStatus;
  avatarAppearance: AvatarAppearance;
  customAvatarImage: string;
  onAvatarAppearanceChange: (appearance: AvatarAppearance) => void;
  onEndDemo: () => void;
  knowledgeBaseContent: string;
  enableBrowserDemo: boolean;
  showBrowserDemo: boolean;
  onToggleBrowserDemo: () => void;
  sessionId: string;
}
```

## State Management

### Main App State (page.tsx)
```typescript
// Session State
const [isActive, setIsActive] = useState(false);
const [messages, setMessages] = useState<Message[]>([]);
const [status, setStatus] = useState<DemoStatus>('idle');
const [sessionId, setSessionId] = useState<string>('');

// Configuration State
const [aiConfig, setAiConfig] = useState('default');
const [conversationMode, setConversationMode] = useState<ConversationMode>('voice-avatar');
const [voiceProfile, setVoiceProfile] = useState('customerService');
const [selectedLanguage, setSelectedLanguage] = useState('en-US');
const [avatarAppearance, setAvatarAppearance] = useState<AvatarAppearance>(AVATAR_PROFILES.friendlySupport);
const [customAvatarImage, setCustomAvatarImage] = useState<string>('');
const [enableBrowserDemo, setEnableBrowserDemo] = useState(false);
const [knowledgeBaseContent, setKnowledgeBaseContent] = useState('');

// UI State
const [showConfigPanel, setShowConfigPanel] = useState(false);
const [showBrowserDemo, setShowBrowserDemo] = useState(false);

// Audio State
const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);
const [voiceEngine, setVoiceEngine] = useState<VoiceEngine | null>(null);
```

## Component Responsibilities

### Header
- Display branding and logo
- Show session status when active
- Provide access to settings
- Maintain consistent navigation

### ConfigPanel
- Organize all configuration options
- Provide intuitive settings interface
- Handle settings changes
- Smooth slide-in/out animations

### LandingSection
- Welcome users with clear messaging
- Display feature highlights
- Allow mode selection
- Provide clear call-to-action

### ActiveSession
- Display active conversation
- Show status indicators
- Manage different view modes
- Provide session controls

### Footer
- Display branding information
- Provide useful links
- Show version information

## Styling Conventions

### Glass Effect
```css
.glass {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

### Solid Glass (for overlays)
```css
.glass-solid {
  background: rgba(10, 14, 26, 0.98);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

### Buttons
```css
.btn-primary {
  background: linear-gradient(135deg, #00D4AA 0%, #00B894 100%);
  /* Accent gradient */
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);
}
```

## Animation Patterns

### Page Transitions
```typescript
<AnimatePresence mode="wait">
  {condition ? <ComponentA key="a" /> : <ComponentB key="b" />}
</AnimatePresence>
```

### Slide-in Panel
```typescript
<motion.div
  initial={{ x: '100%' }}
  animate={{ x: 0 }}
  exit={{ x: '100%' }}
  transition={{ type: 'spring', damping: 25, stiffness: 200 }}
>
```

### Fade In
```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.1 }}
>
```

## Best Practices

1. **Component Composition**: Break down complex UIs into smaller, reusable components
2. **Props Over State**: Pass data down through props when possible
3. **Single Responsibility**: Each component should have one clear purpose
4. **Type Safety**: Use TypeScript interfaces for all props
5. **Accessibility**: Include ARIA labels and keyboard navigation
6. **Performance**: Use React.memo for expensive components
7. **Animations**: Keep animations smooth and purposeful
8. **Responsive**: Design mobile-first, enhance for desktop

## Adding New Features

### To add a new setting:
1. Add state in `page.tsx`
2. Add section in `ConfigPanel.tsx`
3. Pass props through the component tree
4. Update interfaces as needed

### To add a new mode:
1. Update `ConversationMode` type
2. Add mode in `ModeSelector.tsx`
3. Add view in `ActiveSession.tsx`
4. Handle mode logic in `page.tsx`

### To add a new component:
1. Create in `app/components/`
2. Follow naming conventions
3. Add TypeScript interfaces
4. Include proper animations
5. Ensure responsive design
