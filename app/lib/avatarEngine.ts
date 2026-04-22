// Avatar appearance configuration
export interface AvatarAppearance {
  skinTone: string;
  hairStyle: string;
  hairColor: string;
  eyeColor: string;
  outfit: string;
  accessories: string[];
  expression: string;
  background: string;
}

// Brand alignment configuration
export interface BrandAlignment {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  brandPersonality: 'professional' | 'friendly' | 'energetic' | 'calm';
  industry: string;
  targetAudience: string;
}

// Predefined avatar profiles
export const AVATAR_PROFILES: Record<string, AvatarAppearance> = {
  friendlySupport: {
    skinTone: '#f4c2a0',
    hairStyle: 'short',
    hairColor: '#4a3728',
    eyeColor: '#6b4423',
    outfit: 'business-casual',
    accessories: ['glasses'],
    expression: 'friendly',
    background: 'gradient-blue',
  },
  professionalAdvisor: {
    skinTone: '#d4a574',
    hairStyle: 'professional',
    hairColor: '#2c1810',
    eyeColor: '#3d2817',
    outfit: 'formal',
    accessories: [],
    expression: 'confident',
    background: 'gradient-gray',
  },
  creativeExpert: {
    skinTone: '#e8b896',
    hairStyle: 'modern',
    hairColor: '#8b4513',
    eyeColor: '#4a7c59',
    outfit: 'creative',
    accessories: ['earrings'],
    expression: 'enthusiastic',
    background: 'gradient-purple',
  },
  techSpecialist: {
    skinTone: '#c68642',
    hairStyle: 'tech',
    hairColor: '#1a1a1a',
    eyeColor: '#2e4057',
    outfit: 'tech-casual',
    accessories: ['headset'],
    expression: 'focused',
    background: 'gradient-teal',
  },
};

// Avatar animation engine
export class AvatarEngine {
  private appearance: AvatarAppearance;
  private brandAlignment?: BrandAlignment;
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private animationFrame: number | null = null;
  private currentAnimation: 'idle' | 'listening' | 'speaking' = 'idle';
  private animationTime = 0;

  constructor(appearance: AvatarAppearance, brandAlignment?: BrandAlignment) {
    this.appearance = appearance;
    this.brandAlignment = brandAlignment;
  }

  initializeCanvas(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.startAnimation();
  }

  setAppearance(appearance: AvatarAppearance) {
    this.appearance = appearance;
    this.render();
  }

  setBrandAlignment(brandAlignment: BrandAlignment) {
    this.brandAlignment = brandAlignment;
    this.render();
  }

  animate(type: 'idle' | 'listening' | 'speaking') {
    this.currentAnimation = type;
  }

  private startAnimation() {
    const loop = () => {
      this.animationTime += 0.016; // ~60fps
      this.render();
      this.animationFrame = requestAnimationFrame(loop);
    };
    loop();
  }

  stopAnimation() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
      this.animationFrame = null;
    }
  }

  private render() {
    if (!this.ctx || !this.canvas) return;

    const { width, height } = this.canvas;
    this.ctx.clearRect(0, 0, width, height);

    // Draw background
    this.drawBackground();

    // Draw avatar body
    this.drawBody();

    // Draw head
    this.drawHead();

    // Draw facial features
    this.drawFace();

    // Draw hair
    this.drawHair();

    // Draw accessories
    this.drawAccessories();

    // Apply animation effects
    this.applyAnimationEffects();
  }

  private drawBackground() {
    if (!this.ctx || !this.canvas) return;

    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    
    // Use brand colors if available
    if (this.brandAlignment) {
      gradient.addColorStop(0, this.brandAlignment.primaryColor + '40');
      gradient.addColorStop(1, this.brandAlignment.secondaryColor + '40');
    } else {
      // Default gradient based on background setting
      switch (this.appearance.background) {
        case 'gradient-blue':
          gradient.addColorStop(0, '#3498db40');
          gradient.addColorStop(1, '#2c3e5040');
          break;
        case 'gradient-teal':
          gradient.addColorStop(0, '#14b8a640');
          gradient.addColorStop(1, '#0d9e8840');
          break;
        case 'gradient-purple':
          gradient.addColorStop(0, '#9b59b640');
          gradient.addColorStop(1, '#8e44ad40');
          break;
        default:
          gradient.addColorStop(0, '#95a5a640');
          gradient.addColorStop(1, '#7f8c8d40');
      }
    }

    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
  }

  private drawBody() {
    if (!this.ctx || !this.canvas) return;

    const centerX = this.canvas.width / 2;
    const bodyY = this.canvas.height * 0.6;

    // Draw shoulders/torso
    this.ctx.fillStyle = this.getOutfitColor();
    this.ctx.beginPath();
    this.ctx.ellipse(centerX, bodyY, 80, 60, 0, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private drawHead() {
    if (!this.ctx || !this.canvas) return;

    const centerX = this.canvas.width / 2;
    const headY = this.canvas.height * 0.35;

    // Add subtle animation based on state
    let offsetY = 0;
    if (this.currentAnimation === 'speaking') {
      offsetY = Math.sin(this.animationTime * 8) * 2;
    } else if (this.currentAnimation === 'listening') {
      offsetY = Math.sin(this.animationTime * 2) * 1;
    }

    // Draw head
    this.ctx.fillStyle = this.appearance.skinTone;
    this.ctx.beginPath();
    this.ctx.ellipse(centerX, headY + offsetY, 60, 70, 0, 0, Math.PI * 2);
    this.ctx.fill();

    // Draw neck
    this.ctx.fillStyle = this.appearance.skinTone;
    this.ctx.fillRect(centerX - 20, headY + 50 + offsetY, 40, 30);
  }

  private drawFace() {
    if (!this.ctx || !this.canvas) return;

    const centerX = this.canvas.width / 2;
    const headY = this.canvas.height * 0.35;

    // Draw eyes
    const eyeY = headY - 10;
    const eyeSpacing = 25;

    // Left eye
    this.ctx.fillStyle = '#ffffff';
    this.ctx.beginPath();
    this.ctx.ellipse(centerX - eyeSpacing, eyeY, 12, 15, 0, 0, Math.PI * 2);
    this.ctx.fill();

    // Right eye
    this.ctx.beginPath();
    this.ctx.ellipse(centerX + eyeSpacing, eyeY, 12, 15, 0, 0, Math.PI * 2);
    this.ctx.fill();

    // Pupils
    this.ctx.fillStyle = this.appearance.eyeColor;
    this.ctx.beginPath();
    this.ctx.arc(centerX - eyeSpacing, eyeY, 6, 0, Math.PI * 2);
    this.ctx.fill();
    this.ctx.beginPath();
    this.ctx.arc(centerX + eyeSpacing, eyeY, 6, 0, Math.PI * 2);
    this.ctx.fill();

    // Draw mouth based on expression and animation
    this.drawMouth(centerX, headY + 20);

    // Draw nose
    this.ctx.strokeStyle = this.appearance.skinTone;
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(centerX, headY);
    this.ctx.lineTo(centerX - 3, headY + 10);
    this.ctx.stroke();
  }

  private drawMouth(x: number, y: number) {
    if (!this.ctx) return;

    this.ctx.strokeStyle = '#8b4513';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();

    if (this.currentAnimation === 'speaking') {
      // Animated mouth for speaking
      const openAmount = Math.abs(Math.sin(this.animationTime * 8)) * 10;
      this.ctx.ellipse(x, y, 15, 5 + openAmount, 0, 0, Math.PI);
    } else {
      // Smile for other states
      this.ctx.arc(x, y - 5, 15, 0.2, Math.PI - 0.2);
    }
    
    this.ctx.stroke();
  }

  private drawHair() {
    if (!this.ctx || !this.canvas) return;

    const centerX = this.canvas.width / 2;
    const headY = this.canvas.height * 0.35;

    this.ctx.fillStyle = this.appearance.hairColor;

    // Simple hair shape based on style
    switch (this.appearance.hairStyle) {
      case 'short':
        this.ctx.beginPath();
        this.ctx.ellipse(centerX, headY - 50, 65, 40, 0, 0, Math.PI * 2);
        this.ctx.fill();
        break;
      case 'professional':
        this.ctx.beginPath();
        this.ctx.ellipse(centerX, headY - 55, 70, 45, 0, 0, Math.PI * 2);
        this.ctx.fill();
        break;
      case 'modern':
        this.ctx.beginPath();
        this.ctx.ellipse(centerX, headY - 50, 68, 42, 0.1, 0, Math.PI * 2);
        this.ctx.fill();
        break;
      case 'tech':
        this.ctx.beginPath();
        this.ctx.ellipse(centerX, headY - 48, 62, 38, 0, 0, Math.PI * 2);
        this.ctx.fill();
        break;
    }
  }

  private drawAccessories() {
    if (!this.ctx || !this.canvas) return;

    const centerX = this.canvas.width / 2;
    const headY = this.canvas.height * 0.35;

    this.appearance.accessories.forEach(accessory => {
      switch (accessory) {
        case 'glasses':
          this.drawGlasses(centerX, headY - 10);
          break;
        case 'earrings':
          this.drawEarrings(centerX, headY + 10);
          break;
        case 'headset':
          this.drawHeadset(centerX, headY);
          break;
      }
    });
  }

  private drawGlasses(x: number, y: number) {
    if (!this.ctx) return;

    this.ctx.strokeStyle = '#333333';
    this.ctx.lineWidth = 2;

    // Left lens
    this.ctx.beginPath();
    this.ctx.arc(x - 25, y, 15, 0, Math.PI * 2);
    this.ctx.stroke();

    // Right lens
    this.ctx.beginPath();
    this.ctx.arc(x + 25, y, 15, 0, Math.PI * 2);
    this.ctx.stroke();

    // Bridge
    this.ctx.beginPath();
    this.ctx.moveTo(x - 10, y);
    this.ctx.lineTo(x + 10, y);
    this.ctx.stroke();
  }

  private drawEarrings(x: number, y: number) {
    if (!this.ctx) return;

    this.ctx.fillStyle = '#ffd700';

    // Left earring
    this.ctx.beginPath();
    this.ctx.arc(x - 60, y, 4, 0, Math.PI * 2);
    this.ctx.fill();

    // Right earring
    this.ctx.beginPath();
    this.ctx.arc(x + 60, y, 4, 0, Math.PI * 2);
    this.ctx.fill();
  }

  private drawHeadset(x: number, y: number) {
    if (!this.ctx) return;

    this.ctx.strokeStyle = '#333333';
    this.ctx.lineWidth = 3;

    // Headband
    this.ctx.beginPath();
    this.ctx.arc(x, y - 50, 70, 0.3, Math.PI - 0.3);
    this.ctx.stroke();

    // Left earpiece
    this.ctx.fillStyle = '#444444';
    this.ctx.fillRect(x - 75, y - 5, 15, 20);

    // Right earpiece
    this.ctx.fillRect(x + 60, y - 5, 15, 20);
  }

  private applyAnimationEffects() {
    if (!this.ctx || !this.canvas) return;

    // Add glow effect when speaking
    if (this.currentAnimation === 'speaking') {
      const centerX = this.canvas.width / 2;
      const headY = this.canvas.height * 0.35;
      
      const gradient = this.ctx.createRadialGradient(
        centerX, headY, 50,
        centerX, headY, 120
      );
      
      const alpha = Math.abs(Math.sin(this.animationTime * 4)) * 0.3;
      gradient.addColorStop(0, `rgba(20, 184, 166, ${alpha})`);
      gradient.addColorStop(1, 'rgba(20, 184, 166, 0)');
      
      this.ctx.fillStyle = gradient;
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }

  private getOutfitColor(): string {
    switch (this.appearance.outfit) {
      case 'business-casual':
        return '#4a90e2';
      case 'formal':
        return '#2c3e50';
      case 'creative':
        return '#9b59b6';
      case 'tech-casual':
        return '#16a085';
      default:
        return '#7f8c8d';
    }
  }
}
