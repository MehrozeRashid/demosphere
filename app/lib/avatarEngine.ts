// Layer 2 - Avatar Engine Implementation
// Advanced avatar customization and brand alignment system

export interface AvatarAppearance {
  // Avatar Appearance
  avatarType: 'male' | 'female' | 'gender-neutral';
  
  // Skin Tones
  skinTone: 'light' | 'medium' | 'dark' | 'custom';
  customSkinColor?: string;
  
  // Hair Styles
  hairStyle: 'short' | 'medium' | 'long' | 'bald' | 'custom';
  hairColor: 'blonde' | 'brown' | 'black' | 'red' | 'gray' | 'custom';
  customHairColor?: string;
  
  // Clothing Style
  clothingStyle: 'business-suit' | 'blazer' | 'branded-tshirt' | 'casual' | 'uniform' | 'custom';
  clothingColor: string;
  brandLogo?: string;
  
  // Facial Details
  facialDetails: {
    beard: 'none' | 'light' | 'full' | 'goatee' | 'mustache';
    glasses: 'none' | 'reading' | 'sunglasses' | 'designer';
    accessories: string[]; // earrings, necklace, etc.
  };
  
  // Expression Style
  expressionStyle: 'neutral' | 'friendly' | 'confident' | 'professional' | 'energetic';
  
  // Custom Sales Avatar
  customSalesAvatar?: {
    enabled: boolean;
    basedOnRealPerson: boolean;
    photoReference?: string;
    personalityTraits: string[];
  };
}

export interface AvatarAnimations {
  // Basic Animations
  idle: string;
  speaking: string;
  listening: string;
  thinking: string;
  
  // Gesture Animations
  gestures: {
    greeting: string;
    pointing: string;
    explaining: string;
    agreeing: string;
    disagreeing: string;
  };
  
  // Emotional Expressions
  emotions: {
    happy: string;
    concerned: string;
    excited: string;
    focused: string;
    empathetic: string;
  };
}

export interface BrandAlignment {
  // Brand Colors
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  
  // Brand Personality
  brandPersonality: 'professional' | 'friendly' | 'premium' | 'casual' | 'innovative';
  
  // Industry Alignment
  industry: 'finance' | 'healthcare' | 'technology' | 'retail' | 'education' | 'consulting';
  
  // Target Audience
  targetAudience: 'executives' | 'consumers' | 'students' | 'professionals' | 'general';
}

// Predefined Avatar Profiles
export const AVATAR_PROFILES: Record<string, AvatarAppearance> = {
  // Professional Avatars
  corporateExecutive: {
    avatarType: 'male',
    skinTone: 'light',
    hairStyle: 'short',
    hairColor: 'gray',
    clothingStyle: 'business-suit',
    clothingColor: '#1a1a2e',
    facialDetails: {
      beard: 'none',
      glasses: 'reading',
      accessories: []
    },
    expressionStyle: 'confident'
  },
  
  professionalConsultant: {
    avatarType: 'female',
    skinTone: 'medium',
    hairStyle: 'medium',
    hairColor: 'brown',
    clothingStyle: 'blazer',
    clothingColor: '#2c3e50',
    facialDetails: {
      beard: 'none',
      glasses: 'designer',
      accessories: ['earrings']
    },
    expressionStyle: 'professional'
  },
  
  // Customer Service Avatars
  friendlySupport: {
    avatarType: 'female',
    skinTone: 'light',
    hairStyle: 'medium',
    hairColor: 'blonde',
    clothingStyle: 'branded-tshirt',
    clothingColor: '#3498db',
    facialDetails: {
      beard: 'none',
      glasses: 'none',
      accessories: []
    },
    expressionStyle: 'friendly'
  },
  
  technicalExpert: {
    avatarType: 'male',
    skinTone: 'medium',
    hairStyle: 'short',
    hairColor: 'black',
    clothingStyle: 'casual',
    clothingColor: '#34495e',
    facialDetails: {
      beard: 'light',
      glasses: 'reading',
      accessories: []
    },
    expressionStyle: 'neutral'
  },
  
  // Sales Avatars
  salesRepresentative: {
    avatarType: 'male',
    skinTone: 'medium',
    hairStyle: 'medium',
    hairColor: 'brown',
    clothingStyle: 'business-suit',
    clothingColor: '#2c3e50',
    facialDetails: {
      beard: 'none',
      glasses: 'none',
      accessories: []
    },
    expressionStyle: 'energetic'
  },
  
  // Healthcare Avatars
  healthcareProvider: {
    avatarType: 'female',
    skinTone: 'dark',
    hairStyle: 'short',
    hairColor: 'black',
    clothingStyle: 'uniform',
    clothingColor: '#ffffff',
    facialDetails: {
      beard: 'none',
      glasses: 'none',
      accessories: []
    },
    expressionStyle: 'professional'
  },
  
  // Educational Avatars
  educator: {
    avatarType: 'gender-neutral',
    skinTone: 'medium',
    hairStyle: 'medium',
    hairColor: 'brown',
    clothingStyle: 'casual',
    clothingColor: '#8e44ad',
    facialDetails: {
      beard: 'none',
      glasses: 'reading',
      accessories: []
    },
    expressionStyle: 'friendly'
  },
  
  // International Avatars
  globalConsultant: {
    avatarType: 'male',
    skinTone: 'dark',
    hairStyle: 'short',
    hairColor: 'black',
    clothingStyle: 'business-suit',
    clothingColor: '#1a1a2e',
    facialDetails: {
      beard: 'light',
      glasses: 'designer',
      accessories: []
    },
    expressionStyle: 'confident'
  }
};

export class AvatarEngine {
  private currentAppearance: AvatarAppearance;
  private brandAlignment: BrandAlignment;
  private animations: AvatarAnimations;
  private canvasContext: CanvasRenderingContext2D | null = null;
  private animationFrame: number | null = null;
  
  constructor(
    appearance: AvatarAppearance = AVATAR_PROFILES.friendlySupport,
    brandAlignment?: BrandAlignment
  ) {
    this.currentAppearance = appearance;
    this.brandAlignment = brandAlignment || this.getDefaultBrandAlignment();
    this.animations = this.getDefaultAnimations();
  }
  
  private getDefaultBrandAlignment(): BrandAlignment {
    return {
      primaryColor: '#3498db',
      secondaryColor: '#2c3e50',
      accentColor: '#e74c3c',
      brandPersonality: 'friendly',
      industry: 'technology',
      targetAudience: 'general'
    };
  }
  
  private getDefaultAnimations(): AvatarAnimations {
    return {
      idle: 'subtle-breathing',
      speaking: 'mouth-movement',
      listening: 'attentive-pose',
      thinking: 'contemplative',
      gestures: {
        greeting: 'wave-hand',
        pointing: 'index-finger',
        explaining: 'open-palms',
        agreeing: 'nod-head',
        disagreeing: 'shake-head'
      },
      emotions: {
        happy: 'smile-eyes-bright',
        concerned: 'furrowed-brow',
        excited: 'wide-smile',
        focused: 'concentrated-look',
        empathetic: 'soft-expression'
      }
    };
  }
  
  // Set avatar appearance
  setAppearance(appearance: AvatarAppearance): void {
    this.currentAppearance = appearance;
    this.updateAvatarDisplay();
  }
  
  // Set predefined profile
  setProfile(profileName: string): void {
    if (AVATAR_PROFILES[profileName]) {
      this.currentAppearance = AVATAR_PROFILES[profileName];
      this.updateAvatarDisplay();
    }
  }
  
  // Set brand alignment
  setBrandAlignment(brandAlignment: BrandAlignment): void {
    this.brandAlignment = brandAlignment;
    this.applyBrandAlignment();
  }
  
  private applyBrandAlignment(): void {
    // Apply brand colors to clothing
    this.currentAppearance.clothingColor = this.brandAlignment.primaryColor;
    
    // Adjust expression based on brand personality
    switch (this.brandAlignment.brandPersonality) {
      case 'professional':
        this.currentAppearance.expressionStyle = 'professional';
        break;
      case 'friendly':
        this.currentAppearance.expressionStyle = 'friendly';
        break;
      case 'premium':
        this.currentAppearance.expressionStyle = 'confident';
        break;
      case 'casual':
        this.currentAppearance.expressionStyle = 'neutral';
        break;
      case 'innovative':
        this.currentAppearance.expressionStyle = 'energetic';
        break;
    }
    
    this.updateAvatarDisplay();
  }
  
  // Initialize canvas rendering
  initializeCanvas(canvas: HTMLCanvasElement): void {
    if (typeof window === 'undefined') return;
    
    this.canvasContext = canvas.getContext('2d');
    if (this.canvasContext) {
      this.renderAvatar();
    }
  }
  
  // Render avatar on canvas
  private renderAvatar(): void {
    if (!this.canvasContext) return;
    
    const ctx = this.canvasContext;
    const canvas = ctx.canvas;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set up drawing parameters
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const scale = Math.min(canvas.width, canvas.height) / 300;
    
    // Draw avatar components
    this.drawHead(ctx, centerX, centerY - 40 * scale, scale);
    this.drawHair(ctx, centerX, centerY - 40 * scale, scale);
    this.drawFacialFeatures(ctx, centerX, centerY - 40 * scale, scale);
    this.drawClothing(ctx, centerX, centerY + 20 * scale, scale);
    this.drawAccessories(ctx, centerX, centerY - 40 * scale, scale);
  }
  
  private drawHead(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    // Draw head shape
    ctx.beginPath();
    ctx.ellipse(x, y, 60 * scale, 70 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = this.getSkinColor();
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  
  private drawHair(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    if (this.currentAppearance.hairStyle === 'bald') return;
    
    ctx.beginPath();
    
    // Different hair styles
    switch (this.currentAppearance.hairStyle) {
      case 'short':
        ctx.ellipse(x, y - 20 * scale, 65 * scale, 40 * scale, 0, Math.PI, Math.PI * 2);
        break;
      case 'medium':
        ctx.ellipse(x, y - 15 * scale, 70 * scale, 50 * scale, 0, Math.PI, Math.PI * 2);
        break;
      case 'long':
        ctx.ellipse(x, y - 10 * scale, 75 * scale, 60 * scale, 0, Math.PI, Math.PI * 2);
        break;
    }
    
    ctx.fillStyle = this.getHairColor();
    ctx.fill();
  }
  
  private drawFacialFeatures(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    // Eyes
    this.drawEyes(ctx, x, y, scale);
    
    // Nose
    ctx.beginPath();
    ctx.ellipse(x, y + 5 * scale, 3 * scale, 8 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = this.getSkinColor();
    ctx.fill();
    
    // Mouth (expression-based)
    this.drawMouth(ctx, x, y + 20 * scale, scale);
    
    // Beard if applicable
    if (this.currentAppearance.facialDetails.beard !== 'none') {
      this.drawBeard(ctx, x, y, scale);
    }
    
    // Glasses if applicable
    if (this.currentAppearance.facialDetails.glasses !== 'none') {
      this.drawGlasses(ctx, x, y, scale);
    }
  }
  
  private drawEyes(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    // Left eye
    ctx.beginPath();
    ctx.ellipse(x - 20 * scale, y - 10 * scale, 8 * scale, 6 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Left pupil
    ctx.beginPath();
    ctx.arc(x - 20 * scale, y - 10 * scale, 3 * scale, 0, Math.PI * 2);
    ctx.fillStyle = 'black';
    ctx.fill();
    
    // Right eye
    ctx.beginPath();
    ctx.ellipse(x + 20 * scale, y - 10 * scale, 8 * scale, 6 * scale, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    // Right pupil
    ctx.beginPath();
    ctx.arc(x + 20 * scale, y - 10 * scale, 3 * scale, 0, Math.PI * 2);
    ctx.fillStyle = 'black';
    ctx.fill();
  }
  
  private drawMouth(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    ctx.beginPath();
    
    switch (this.currentAppearance.expressionStyle) {
      case 'friendly':
        // Smile
        ctx.arc(x, y - 5 * scale, 15 * scale, 0.2, Math.PI - 0.2);
        break;
      case 'confident':
        // Slight smile
        ctx.arc(x, y - 2 * scale, 12 * scale, 0.3, Math.PI - 0.3);
        break;
      case 'professional':
        // Neutral
        ctx.moveTo(x - 10 * scale, y);
        ctx.lineTo(x + 10 * scale, y);
        break;
      case 'energetic':
        // Wide smile
        ctx.arc(x, y - 8 * scale, 18 * scale, 0.1, Math.PI - 0.1);
        break;
      default:
        // Neutral
        ctx.moveTo(x - 8 * scale, y);
        ctx.lineTo(x + 8 * scale, y);
    }
    
    ctx.strokeStyle = '#8B4513';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
  }
  
  private drawBeard(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    ctx.beginPath();
    
    switch (this.currentAppearance.facialDetails.beard) {
      case 'light':
        ctx.ellipse(x, y + 35 * scale, 25 * scale, 15 * scale, 0, 0, Math.PI);
        break;
      case 'full':
        ctx.ellipse(x, y + 40 * scale, 35 * scale, 25 * scale, 0, 0, Math.PI);
        break;
      case 'goatee':
        ctx.ellipse(x, y + 30 * scale, 15 * scale, 20 * scale, 0, 0, Math.PI);
        break;
    }
    
    ctx.fillStyle = this.getHairColor();
    ctx.fill();
  }
  
  private drawGlasses(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    // Left lens
    ctx.beginPath();
    ctx.ellipse(x - 20 * scale, y - 10 * scale, 12 * scale, 10 * scale, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
    
    // Right lens
    ctx.beginPath();
    ctx.ellipse(x + 20 * scale, y - 10 * scale, 12 * scale, 10 * scale, 0, 0, Math.PI * 2);
    ctx.stroke();
    
    // Bridge
    ctx.beginPath();
    ctx.moveTo(x - 8 * scale, y - 10 * scale);
    ctx.lineTo(x + 8 * scale, y - 10 * scale);
    ctx.stroke();
  }
  
  private drawClothing(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    ctx.beginPath();
    
    switch (this.currentAppearance.clothingStyle) {
      case 'business-suit':
        // Suit jacket
        ctx.rect(x - 50 * scale, y, 100 * scale, 80 * scale);
        ctx.fillStyle = this.currentAppearance.clothingColor;
        ctx.fill();
        
        // Tie
        ctx.beginPath();
        ctx.rect(x - 8 * scale, y, 16 * scale, 60 * scale);
        ctx.fillStyle = this.brandAlignment.accentColor;
        ctx.fill();
        break;
        
      case 'blazer':
        ctx.rect(x - 45 * scale, y, 90 * scale, 75 * scale);
        ctx.fillStyle = this.currentAppearance.clothingColor;
        ctx.fill();
        break;
        
      case 'branded-tshirt':
        ctx.rect(x - 40 * scale, y, 80 * scale, 70 * scale);
        ctx.fillStyle = this.currentAppearance.clothingColor;
        ctx.fill();
        
        // Brand logo placeholder
        ctx.beginPath();
        ctx.rect(x - 15 * scale, y + 20 * scale, 30 * scale, 20 * scale);
        ctx.fillStyle = this.brandAlignment.primaryColor;
        ctx.fill();
        break;
        
      case 'uniform':
        ctx.rect(x - 45 * scale, y, 90 * scale, 75 * scale);
        ctx.fillStyle = this.currentAppearance.clothingColor;
        ctx.fill();
        
        // Name tag
        ctx.beginPath();
        ctx.rect(x + 15 * scale, y + 15 * scale, 25 * scale, 10 * scale);
        ctx.fillStyle = 'white';
        ctx.fill();
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 1;
        ctx.stroke();
        break;
        
      default:
        ctx.rect(x - 40 * scale, y, 80 * scale, 70 * scale);
        ctx.fillStyle = this.currentAppearance.clothingColor;
        ctx.fill();
    }
  }
  
  private drawAccessories(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    this.currentAppearance.facialDetails.accessories.forEach(accessory => {
      switch (accessory) {
        case 'earrings':
          // Left earring
          ctx.beginPath();
          ctx.arc(x - 45 * scale, y, 3 * scale, 0, Math.PI * 2);
          ctx.fillStyle = '#FFD700';
          ctx.fill();
          
          // Right earring
          ctx.beginPath();
          ctx.arc(x + 45 * scale, y, 3 * scale, 0, Math.PI * 2);
          ctx.fillStyle = '#FFD700';
          ctx.fill();
          break;
      }
    });
  }
  
  private getSkinColor(): string {
    switch (this.currentAppearance.skinTone) {
      case 'light': return '#FDBCB4';
      case 'medium': return '#E1A95F';
      case 'dark': return '#8D5524';
      case 'custom': return this.currentAppearance.customSkinColor || '#FDBCB4';
      default: return '#FDBCB4';
    }
  }
  
  private getHairColor(): string {
    switch (this.currentAppearance.hairColor) {
      case 'blonde': return '#FAD5A5';
      case 'brown': return '#8B4513';
      case 'black': return '#2F1B14';
      case 'red': return '#A0522D';
      case 'gray': return '#808080';
      case 'custom': return this.currentAppearance.customHairColor || '#8B4513';
      default: return '#8B4513';
    }
  }
  
  // Animation methods
  animate(animationType: 'speaking' | 'listening' | 'thinking' | 'idle'): void {
    // Cancel previous animation
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
    
    // Start new animation
    this.startAnimation(animationType);
  }
  
  private startAnimation(type: string): void {
    if (typeof window === 'undefined') return;
    
    let frame = 0;
    
    const animateFrame = () => {
      frame++;
      
      // Apply animation effects based on type
      switch (type) {
        case 'speaking':
          this.applySpeakingAnimation(frame);
          break;
        case 'listening':
          this.applyListeningAnimation(frame);
          break;
        case 'thinking':
          this.applyThinkingAnimation(frame);
          break;
        default:
          this.applyIdleAnimation(frame);
      }
      
      this.renderAvatar();
      this.animationFrame = requestAnimationFrame(animateFrame);
    };
    
    animateFrame();
  }
  
  private applySpeakingAnimation(frame: number): void {
    // Mouth movement animation would be applied here
    // This is a simplified version
  }
  
  private applyListeningAnimation(frame: number): void {
    // Attentive pose animation
  }
  
  private applyThinkingAnimation(frame: number): void {
    // Contemplative animation
  }
  
  private applyIdleAnimation(frame: number): void {
    // Subtle breathing animation
  }
  
  private updateAvatarDisplay(): void {
    if (this.canvasContext) {
      this.renderAvatar();
    }
  }
  
  // Gesture methods
  performGesture(gesture: 'greeting' | 'pointing' | 'explaining' | 'agreeing' | 'disagreeing'): void {
    // Implement gesture animations
    console.log(`Performing gesture: ${gesture}`);
  }
  
  // Emotion methods
  showEmotion(emotion: 'happy' | 'concerned' | 'excited' | 'focused' | 'empathetic'): void {
    // Implement emotional expressions
    console.log(`Showing emotion: ${emotion}`);
  }
  
  // Getters
  getCurrentAppearance(): AvatarAppearance {
    return this.currentAppearance;
  }
  
  getBrandAlignment(): BrandAlignment {
    return this.brandAlignment;
  }
  
  getAvailableProfiles(): string[] {
    return Object.keys(AVATAR_PROFILES);
  }
  
  // Stop animations
  stopAnimation(): void {
    if (typeof window !== 'undefined' && this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
  }
}