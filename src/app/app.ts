import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  signal,
  computed,
  effect
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

interface Scene {
  title: string;
  subtitle: string;
  narration: string;
  bubbleTextBoy: string;
  bubbleTextGirl: string;
  showBubbleBoy: boolean;
  showBubbleGirl: boolean;
  backgroundClass: string;

  startBoyExpression: 'idle' | 'smile' | 'blush' | 'kiss' | 'closed' | 'laugh' | 'shy';
  startGirlExpression: 'idle' | 'smile' | 'blush' | 'kiss' | 'closed' | 'laugh' | 'shy';
  startBoyArm: 'down' | 'ask' | 'hold-hand' | 'umbrella' | 'hug' | 'dance' | 'hold-swing';
  startGirlArm: 'down' | 'shy' | 'hold-hand' | 'hug' | 'dance' | 'hold-swing';
  startBoyOffset: number;
  startGirlOffset: number;
  startBoyRotation: number;
  startGirlRotation: number;

  interactiveAction: string;
  interactiveSuccessMessage: string;
  comicSoundFXText: string;

  interactiveBoyExpression: 'idle' | 'smile' | 'blush' | 'kiss' | 'closed' | 'laugh' | 'shy';
  interactiveGirlExpression: 'idle' | 'smile' | 'blush' | 'kiss' | 'closed' | 'laugh' | 'shy';
  interactiveBoyArm: 'down' | 'ask' | 'hold-hand' | 'umbrella' | 'hug' | 'dance' | 'hold-swing';
  interactiveGirlArm: 'down' | 'shy' | 'hold-hand' | 'hug' | 'dance' | 'hold-swing';
  interactiveBoyOffset: number;
  interactiveGirlOffset: number;
  interactiveBoyRotation: number;
  interactiveGirlRotation: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: 'heart' | 'petal' | 'sparkle' | 'rain' | 'lantern' | 'firework';
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  fadeSpeed: number;
  scale: number;
}

class RomanticSynth {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private musicInterval: ReturnType<typeof setInterval> | null = null;
  private chords = [
    [130.81, 164.81, 196.00, 246.94], // Cmaj7 (C3, E3, G3, B3)
    [174.61, 220.00, 261.63, 329.63], // Fmaj7 (F3, A3, C4, E4)
    [146.83, 174.61, 220.00, 261.63], // Dm7 (D3, F3, A3, C4)
    [196.00, 246.94, 293.66, 349.23], // G7 (G3, B3, D4, F4)
    [164.81, 196.00, 246.94, 293.66]  // Em7 (E3, G3, B3, D4)
  ];
  private currentChordIndex = 0;

  private init() {
    if (typeof window === 'undefined') return;
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as Window & typeof globalThis & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      this.ctx = new AudioContextClass();
    }
  }

  startMusic() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.playNextChord();
    this.musicInterval = setInterval(() => {
      if (this.isPlaying) {
        this.playNextChord();
      }
    }, 3500);
  }

  stopMusic() {
    this.isPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
    }
  }

  private playNextChord() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    const chord = this.chords[this.currentChordIndex];
    this.currentChordIndex = (this.currentChordIndex + 1) % this.chords.length;

    // Soft warm synth pad chord
    chord.forEach((freq) => {
      this.playTone(freq, 0.04, 3.2, 'sine', now);
    });

    // Gentle higher bell note (C pentatonic major)
    const melody = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
    const randomMelodyNote = melody[Math.floor(Math.random() * melody.length)];
    this.playTone(randomMelodyNote, 0.015, 2.0, 'triangle', now + 0.8);
    
    // Complementary ambient bell note
    if (Math.random() > 0.3) {
      const secondNote = melody[Math.floor(Math.random() * melody.length)];
      this.playTone(secondNote, 0.01, 1.8, 'sine', now + 2.0);
    }
  }

  private playTone(freq: number, startGain: number, duration: number, type: OscillatorType, startTime: number) {
    if (!this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(startGain, startTime + 0.4);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch {
      // Audio context error guard
    }
  }

  playKissSound() {
    this.init();
    if (!this.ctx) return;
    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(450, now);
      osc.frequency.exponentialRampToValueAtTime(1300, now + 0.08);
      osc.frequency.exponentialRampToValueAtTime(700, now + 0.2);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(650, now);
      osc2.frequency.exponentialRampToValueAtTime(1700, now + 0.06);
      osc2.frequency.exponentialRampToValueAtTime(900, now + 0.18);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.12, now + 0.04);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

      osc.connect(gainNode);
      osc2.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.32);
      osc2.stop(now + 0.32);
    } catch {
      // Audio context error guard
    }
  }

  playInteractionChime() {
    this.init();
    if (!this.ctx) return;
    try {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(1320, now + 0.1);
      osc.frequency.exponentialRampToValueAtTime(1760, now + 0.2);

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.06, now + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.6);
    } catch {
      // Audio context error guard
    }
  }
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [MatIconModule, NgTemplateOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('particleCanvas') particleCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('stageContainer') stageContainer!: ElementRef<HTMLDivElement>;

  scenes: Scene[] = [
    {
      title: "The Shy Greeting",
      subtitle: "Chapter 1: Looking at you",
      narration: "Under the cherry blossoms, their eyes meet. Shyness fills the air as they exchange quiet glances, hearts beating softly.",
      bubbleTextBoy: "I missed you...",
      bubbleTextGirl: "M-Me too... 👉👈",
      showBubbleBoy: true,
      showBubbleGirl: false,
      backgroundClass: "bg-gradient-to-b from-[#ffd1dc]/60 via-[#ffebf0]/50 to-[#ffccd5]/45",
      startBoyExpression: 'shy',
      startGirlExpression: 'shy',
      startBoyArm: 'down',
      startGirlArm: 'shy',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Hug Timidly 🤗",
      interactiveSuccessMessage: "He wraps his arms around her gently. Their hearts are racing!",
      comicSoundFXText: "HUG! 💖",
      interactiveBoyExpression: 'blush',
      interactiveGirlExpression: 'blush',
      interactiveBoyArm: 'hug',
      interactiveGirlArm: 'hug',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 6,
      interactiveGirlRotation: -6
    },
    {
      title: "The Warm Return",
      subtitle: "Chapter 2: Squeezing tighter",
      narration: "She smiles, wrapping her arms around him back. Both close their eyes in deep comfort as roses bloom in their hearts.",
      bubbleTextBoy: "So warm...",
      bubbleTextGirl: "Never let go... 🥰",
      showBubbleBoy: false,
      showBubbleGirl: true,
      backgroundClass: "bg-gradient-to-b from-[#fbcfe8]/50 via-[#f472b6]/30 to-[#fdf2f8]/45",
      startBoyExpression: 'smile',
      startGirlExpression: 'smile',
      startBoyArm: 'hug',
      startGirlArm: 'down',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Gently Hug Back ❤️",
      interactiveSuccessMessage: "A perfect warm hug. Floating hearts and flowers surround them!",
      comicSoundFXText: "WARM HUG! 🌸",
      interactiveBoyExpression: 'closed',
      interactiveGirlExpression: 'closed',
      interactiveBoyArm: 'hug',
      interactiveGirlArm: 'hug',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 6,
      interactiveGirlRotation: -6
    },
    {
      title: "Pure Reassurance",
      subtitle: "Chapter 3: Sweet forehead touch",
      narration: "They gently touch their foreheads together, feeling each other's warm breath as tiny golden stars sparkle in the soft flower garden.",
      bubbleTextBoy: "You make me feel safe.",
      bubbleTextGirl: "Always, with you... 👉👈",
      showBubbleBoy: true,
      showBubbleGirl: false,
      backgroundClass: "bg-gradient-to-b from-[#c8e6c9]/50 via-[#e0f2f1]/40 to-[#f8bbd0]/50",
      startBoyExpression: 'smile',
      startGirlExpression: 'smile',
      startBoyArm: 'hold-hand',
      startGirlArm: 'hold-hand',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Touch Foreheads 💖",
      interactiveSuccessMessage: "Their foreheads touch, closing their eyes in sweet security!",
      comicSoundFXText: "BA-DUMP! ✨",
      interactiveBoyExpression: 'closed',
      interactiveGirlExpression: 'closed',
      interactiveBoyArm: 'hold-hand',
      interactiveGirlArm: 'shy',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 6,
      interactiveGirlRotation: -6
    },
    {
      title: "The Sweet Forehead Kiss",
      subtitle: "Chapter 4: Under the fairy lights",
      narration: "He gently tilts her face up and plants a soft, warm kiss on her forehead. She blushes a deep rosy pink as hearts burst overhead.",
      bubbleTextBoy: "You are my precious...",
      bubbleTextGirl: "Mmh... *blush* 😳",
      showBubbleBoy: true,
      showBubbleGirl: false,
      backgroundClass: "bg-gradient-to-b from-[#ffeedd]/65 via-[#ffd1dc]/55 to-[#ffebf0]/45",
      startBoyExpression: 'smile',
      startGirlExpression: 'shy',
      startBoyArm: 'down',
      startGirlArm: 'shy',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Kiss Her Forehead 💋",
      interactiveSuccessMessage: "Smooch! A sweet kiss that makes her entire world glow!",
      comicSoundFXText: "MUAH! 😘",
      interactiveBoyExpression: 'kiss',
      interactiveGirlExpression: 'blush',
      interactiveBoyArm: 'umbrella',
      interactiveGirlArm: 'shy',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 6,
      interactiveGirlRotation: -2
    },
    {
      title: "Surprise Cheek Kiss",
      subtitle: "Chapter 5: At the retro cafe",
      narration: "She suddenly leans in and presses her soft lips against his cheek. He freezes, his face turning bright crimson red!",
      bubbleTextBoy: "W-What?! 😳 *frozen*",
      bubbleTextGirl: "Hehe~ 😘",
      showBubbleBoy: false,
      showBubbleGirl: true,
      backgroundClass: "bg-gradient-to-b from-[#ffe0b2]/50 via-[#fff9c4]/45 to-[#ffcdd2]/30",
      startBoyExpression: 'smile',
      startGirlExpression: 'smile',
      startBoyArm: 'down',
      startGirlArm: 'down',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Surprise Cheek Kiss 😘",
      interactiveSuccessMessage: "She kissed him! He is completely frozen and red with bliss!",
      comicSoundFXText: "SMOOCH! 🍰",
      interactiveBoyExpression: 'shy',
      interactiveGirlExpression: 'laugh',
      interactiveBoyArm: 'down',
      interactiveGirlArm: 'hold-hand',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 3,
      interactiveGirlRotation: -5
    },
    {
      title: "The Joyful Run",
      subtitle: "Chapter 6: Cherry blossom path",
      narration: "Both laugh together, holding hands tight. They run through the shower of drifting cherry blossom petals, happy and free.",
      bubbleTextBoy: "Run faster! 🌸",
      bubbleTextGirl: "Hold my hand tight! 🥰",
      showBubbleBoy: true,
      showBubbleGirl: true,
      backgroundClass: "bg-gradient-to-b from-[#fbcfe8]/65 via-[#ffd1dc]/45 to-[#ccfbf1]/30",
      startBoyExpression: 'laugh',
      startGirlExpression: 'laugh',
      startBoyArm: 'hold-hand',
      startGirlArm: 'hold-hand',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Run Together 🏃‍♂️💨",
      interactiveSuccessMessage: "They sprint together as cherry blossom petals shower the screen!",
      comicSoundFXText: "YAHOO! 🌸",
      interactiveBoyExpression: 'laugh',
      interactiveGirlExpression: 'laugh',
      interactiveBoyArm: 'hold-hand',
      interactiveGirlArm: 'hold-hand',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 5,
      interactiveGirlRotation: -5
    },
    {
      title: "Under the Moonlight",
      subtitle: "Chapter 7: Soft lakeside night",
      narration: "They sit side-by-side under the glowing crescent moon. She rests her head onto his shoulder as fireflies dance to soft piano.",
      bubbleTextBoy: "The sky is pretty...",
      bubbleTextGirl: "Mmh, but you're prettier... 😴",
      showBubbleBoy: false,
      showBubbleGirl: true,
      backgroundClass: "bg-gradient-to-b from-[#0a0f24]/90 via-[#1e1b4b]/80 to-[#311b92]/40",
      startBoyExpression: 'smile',
      startGirlExpression: 'smile',
      startBoyArm: 'down',
      startGirlArm: 'shy',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Lean on Shoulder 🌌",
      interactiveSuccessMessage: "She rests her head on his shoulder under the glowing starry canopy.",
      comicSoundFXText: "CUDDLE... 🌌",
      interactiveBoyExpression: 'blush',
      interactiveGirlExpression: 'closed',
      interactiveBoyArm: 'hold-hand',
      interactiveGirlArm: 'shy',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 0,
      interactiveGirlRotation: -10
    },
    {
      title: "Our Eternal Journey",
      subtitle: "Chapter 8: Written in the stars",
      narration: "Enfolded in a tight, protective embrace. A magical glowing red heart surrounds them, written in the eternal night sky.",
      bubbleTextBoy: "You mean the world to me.",
      bubbleTextGirl: "Every single moment... ❤️",
      showBubbleBoy: true,
      showBubbleGirl: true,
      backgroundClass: "bg-gradient-to-b from-[#1e1b4b]/95 via-[#4c1d95]/85 to-[#e11d48]/20",
      startBoyExpression: 'smile',
      startGirlExpression: 'smile',
      startBoyArm: 'hug',
      startGirlArm: 'shy',
      startBoyOffset: -64,
      startGirlOffset: 64,
      startBoyRotation: 0,
      startGirlRotation: 0,
      interactiveAction: "Hug Tightly Forever ✨",
      interactiveSuccessMessage: "A magical glowing heart embraces them! Their love is eternal!",
      comicSoundFXText: "FOREVER! 💖",
      interactiveBoyExpression: 'closed',
      interactiveGirlExpression: 'closed',
      interactiveBoyArm: 'hug',
      interactiveGirlArm: 'hug',
      interactiveBoyOffset: -34,
      interactiveGirlOffset: 34,
      interactiveBoyRotation: 6,
      interactiveGirlRotation: -6
    }
  ];

  // Application State Signals
  currentSceneIndex = signal<number>(0);
  isAutoPlaying = signal<boolean>(true);
  isMusicEnabled = signal<boolean>(true);
  kissCount = signal<number>(0);
  interactionState = signal<'idle' | 'walking' | 'questioning' | 'kissing' | 'success'>('idle');
  currentSubtitle = signal<string>("");
  interactiveText = signal<string>("");

  // Blinking, Breathing, and Narration Delay Signals
  isBlinking = signal<boolean>(false);
  showNarrationText = signal<boolean>(false);
  typedNarration = signal<string>("");
  private typewriterTimer: ReturnType<typeof setInterval> | null = null;

  // Transition Engine Signals
  isTransitioning = signal<boolean>(false);
  transitionType = signal<'page-flip' | 'cloud-wipe' | 'heart-burst' | 'sparkle' | 'petal' | 'bubble' | null>(null);

  // Animated Manga Comic Sound Effects
  comicSoundFX = signal<string>("");
  showComicFX = signal<boolean>(false);
  comicFXPos = signal<{ x: number; y: number }>({ x: 200, y: 150 });

  // Choreography values bound to active signals for fast rendering
  boyOffset = signal<number>(-38);
  girlOffset = signal<number>(38);
  boyExpression = signal<'idle' | 'smile' | 'blush' | 'kiss' | 'closed' | 'laugh' | 'shy'>('shy');
  girlExpression = signal<'idle' | 'smile' | 'blush' | 'kiss' | 'closed' | 'laugh' | 'shy'>('idle');
  boyArm = signal<'down' | 'ask' | 'hold-hand' | 'umbrella' | 'hug' | 'dance' | 'hold-swing'>('ask');
  girlArm = signal<'down' | 'shy' | 'hold-hand' | 'hug' | 'dance' | 'hold-swing'>('shy');
  boyRotation = signal<number>(0);
  girlRotation = signal<number>(0);

  // Dialog bubble visibility
  showBoyBubble = signal<boolean>(false);
  showGirlBubble = signal<boolean>(false);
  boyBubbleText = signal<string>("");
  girlBubbleText = signal<string>("");

  private synth = new RomanticSynth();
  private particles: Particle[] = [];
  private nextParticleId = 0;
  private animationFrameId: number | null = null;
  private autoPlayTimer: ReturnType<typeof setTimeout> | null = null;
  private blinkTimer: ReturnType<typeof setInterval> | null = null;

  // Track cursor press duration for long-press sparkles
  private pressStartTime = 0;
  private pressTimer: ReturnType<typeof setTimeout> | null = null;
  private touchStartX = 0;
  private touchStartY = 0;

  activeScene = computed(() => this.scenes[this.currentSceneIndex()]);

  constructor() {
    // Keep character signals synced when currentSceneIndex changes
    effect(() => {
      const scene = this.activeScene();
      this.resetSceneToDefaults(scene);
    });

    // Handle music starting/stopping based on signal
    effect(() => {
      if (this.isMusicEnabled()) {
        this.synth.startMusic();
      } else {
        this.synth.stopMusic();
      }
    });
  }

  ngAfterViewInit() {
    this.setupCanvas();
    this.startAnimationLoop();
    this.triggerSceneIntroChoreography();

    // Browser Autoplay Policy: Automatically start/resume the music on the very first tap/click/touch
    if (typeof window !== 'undefined') {
      const startAudio = () => {
        if (this.isMusicEnabled()) {
          this.synth.startMusic();
        }
        window.removeEventListener('click', startAudio);
        window.removeEventListener('touchstart', startAudio);
      };
      window.addEventListener('click', startAudio);
      window.addEventListener('touchstart', startAudio);
    }

    // Start natural blink sequence (blink for 160ms every 3.5 seconds)
    if (typeof window !== 'undefined') {
      this.blinkTimer = setInterval(() => {
        this.isBlinking.set(true);
        setTimeout(() => this.isBlinking.set(false), 160);
      }, 3500);
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', this.onResize);
    }
  }

  ngOnDestroy() {
    this.stopAnimationLoop();
    this.synth.stopMusic();
    if (this.autoPlayTimer) clearTimeout(this.autoPlayTimer);
    if (this.pressTimer) clearTimeout(this.pressTimer);
    if (this.blinkTimer) clearInterval(this.blinkTimer);
    if (this.typewriterTimer) clearInterval(this.typewriterTimer);
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onResize);
    }
  }

  triggerTypewriter(text: string) {
    if (this.typewriterTimer) {
      clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
    }
    this.typedNarration.set("");
    let index = 0;
    
    // Type character by character
    this.typewriterTimer = setInterval(() => {
      if (index < text.length) {
        this.typedNarration.set(text.substring(0, index + 1));
        index++;
      } else {
        if (this.typewriterTimer) {
          clearInterval(this.typewriterTimer);
          this.typewriterTimer = null;
        }
      }
    }, 25); // 25ms per character for snappy but beautiful narration
  }

  // Set character offsets and poses when switching scenes
  private resetSceneToDefaults(scene: Scene) {
    this.interactionState.set('idle');
    this.showNarrationText.set(false); // Hide narration immediately for delayed fade-in
    if (this.typewriterTimer) {
      clearInterval(this.typewriterTimer);
      this.typewriterTimer = null;
    }
    this.typedNarration.set("");
    
    this.boyOffset.set(scene.startBoyOffset);
    this.girlOffset.set(scene.startGirlOffset);
    this.boyExpression.set(scene.startBoyExpression);
    this.girlExpression.set(scene.startGirlExpression);
    this.boyArm.set(scene.startBoyArm);
    this.girlArm.set(scene.startGirlArm);
    this.boyRotation.set(scene.startBoyRotation);
    this.girlRotation.set(scene.startGirlRotation);
    
    this.showBoyBubble.set(false);
    this.showGirlBubble.set(false);
    this.boyBubbleText.set(scene.bubbleTextBoy);
    this.girlBubbleText.set(scene.bubbleTextGirl);

    this.triggerSceneIntroChoreography();
  }

  // Premium Comic Scene Transition Engine
  performSceneTransition(targetIndex: number) {
    if (this.isTransitioning()) return;
    this.isTransitioning.set(true);

    if (this.autoPlayTimer) {
      clearTimeout(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }

    const transitions: ('page-flip' | 'cloud-wipe' | 'heart-burst' | 'sparkle' | 'petal' | 'bubble')[] = [
      'heart-burst',
      'cloud-wipe',
      'sparkle',
      'petal',
      'bubble',
      'page-flip'
    ];
    const pickedType = transitions[targetIndex % transitions.length];
    this.transitionType.set(pickedType);

    // Swap scenes exactly midway when screen is fully covered (450ms)
    setTimeout(() => {
      this.currentSceneIndex.set(targetIndex);
    }, 450);

    // End transition (950ms)
    setTimeout(() => {
      this.isTransitioning.set(false);
      this.transitionType.set(null);
    }, 950);
  }

  // Animation sequences for scene introduction (Walking/Entering transition)
  private triggerSceneIntroChoreography() {
    const sceneIndex = this.currentSceneIndex();
    const scene = this.activeScene();
    this.interactionState.set('walking');

    // Super-cute enter: walk in from slightly wider bounds, safely within mobile bounds
    const enterBoy = Math.max(scene.startBoyOffset - 25, -75);
    const enterGirl = Math.min(scene.startGirlOffset + 25, 75);
    this.boyOffset.set(enterBoy);
    this.girlOffset.set(enterGirl);
    this.boyRotation.set(5);
    this.girlRotation.set(-5);

    setTimeout(() => {
      this.boyOffset.set(scene.startBoyOffset);
      this.girlOffset.set(scene.startGirlOffset);
      this.boyRotation.set(scene.startBoyRotation);
      this.girlRotation.set(scene.startGirlRotation);
      this.boyExpression.set(scene.startBoyExpression);
      this.girlExpression.set(scene.startGirlExpression);
      this.boyArm.set(scene.startBoyArm);
      this.girlArm.set(scene.startGirlArm);

      this.interactionState.set('idle');
      this.showNarrationText.set(true);
      this.triggerTypewriter(scene.narration);

      this.showBoyBubble.set(scene.showBubbleBoy);
      this.showGirlBubble.set(scene.showBubbleGirl);

      if (sceneIndex === 0) {
        this.spawnHeartRing(0.5);
      } else if (sceneIndex === 2) {
        this.spawnWildFlowers();
      }

      this.scheduleNextAutoPlayStep();
    }, 600);
  }

  // Trigger custom floating animated comic sound effect bubbles
  triggerComicFX(soundText: string) {
    if (typeof window === 'undefined') return;
    const rx = 50 + (-15 + Math.random() * 30);
    const ry = 40 + (-10 + Math.random() * 20);
    
    this.comicFXPos.set({ x: rx, y: ry });
    this.comicSoundFX.set(soundText);
    this.showComicFX.set(true);
    
    setTimeout(() => {
      this.showComicFX.set(false);
    }, 1400);
  }

  // Primary scene navigation
  prevScene() {
    const current = this.currentSceneIndex();
    if (current > 0) {
      this.performSceneTransition(current - 1);
      this.synth.playInteractionChime();
      this.triggerHapticFeedback();
    }
  }

  nextScene() {
    const current = this.currentSceneIndex();
    if (current < this.scenes.length - 1) {
      this.performSceneTransition(current + 1);
      this.synth.playInteractionChime();
      this.triggerHapticFeedback();
    }
  }

  goToScene(index: number) {
    if (index >= 0 && index < this.scenes.length) {
      this.performSceneTransition(index);
      this.synth.playInteractionChime();
      this.triggerHapticFeedback();
    }
  }

  // Auto Play Story Engine
  toggleAutoPlay() {
    const playing = !this.isAutoPlaying();
    this.isAutoPlaying.set(playing);
    
    if (playing) {
      this.synth.playInteractionChime();
      if (!this.isMusicEnabled()) {
        this.isMusicEnabled.set(true);
      }
      this.scheduleNextAutoPlayStep();
    } else {
      if (this.autoPlayTimer) {
        clearTimeout(this.autoPlayTimer);
        this.autoPlayTimer = null;
      }
    }
  }

  scheduleNextAutoPlayStep() {
    if (!this.isAutoPlaying()) return;
    if (this.autoPlayTimer) {
      clearTimeout(this.autoPlayTimer);
      this.autoPlayTimer = null;
    }

    const state = this.interactionState();
    if (state === 'idle') {
      this.autoPlayTimer = setTimeout(() => {
        if (this.isAutoPlaying() && this.interactionState() === 'idle') {
          this.triggerInteraction();
        }
      }, 4000);
    } else if (state === 'success') {
      this.autoPlayTimer = setTimeout(() => {
        if (this.isAutoPlaying() && this.interactionState() === 'success') {
          const current = this.currentSceneIndex();
          if (current < this.scenes.length - 1) {
            this.nextScene();
          } else {
            this.goToScene(0);
          }
        }
      }, 4500);
    }
  }

  // Interactive core trigger button handler
  triggerInteraction() {
    const state = this.interactionState();
    if (state === 'kissing' || state === 'success') return;

    const sceneIndex = this.currentSceneIndex();
    const scene = this.activeScene();
    this.interactionState.set('kissing');

    // Animate to interactive pose!
    this.boyOffset.set(scene.interactiveBoyOffset);
    this.girlOffset.set(scene.interactiveGirlOffset);
    this.boyRotation.set(scene.interactiveBoyRotation);
    this.girlRotation.set(scene.interactiveGirlRotation);
    this.boyExpression.set(scene.interactiveBoyExpression);
    this.girlExpression.set(scene.interactiveGirlExpression);
    this.boyArm.set(scene.interactiveBoyArm);
    this.girlArm.set(scene.interactiveGirlArm);

    // Show aftermath speech bubbles
    this.showBoyBubble.set(true);
    this.showGirlBubble.set(true);

    this.kissCount.update(c => c + 1);
    this.synth.playKissSound();
    this.triggerHapticFeedback(120);

    // Trigger specialized animations based on scene index
    if (sceneIndex === 0) {
      this.spawnHeartShower();
    } else if (sceneIndex === 1) {
      this.spawnHeartShower();
      this.spawnHeartRing(1.2);
    } else if (sceneIndex === 2) {
      this.spawnSparkleRing();
    } else if (sceneIndex === 3) {
      this.spawnHeartShower();
      this.spawnSparkleRing();
    } else if (sceneIndex === 4) {
      this.spawnSparkleRing();
    } else if (sceneIndex === 5) {
      this.spawnFlowerPetalBurst();
    } else if (sceneIndex === 6) {
      this.spawnFirefly();
      this.spawnSparkleRing();
    } else if (sceneIndex === 7) {
      this.spawnEternalHeartStorm();
    }

    this.triggerComicFX(scene.comicSoundFXText);

    setTimeout(() => {
      this.interactionState.set('success');
      this.scheduleNextAutoPlayStep();
    }, 2500);
  }

  // Toggle Music / Audio
  toggleMusic() {
    this.isMusicEnabled.update(m => !m);
    this.triggerHapticFeedback();
  }

  // Vibrate phone gently for responsive feel
  triggerHapticFeedback(duration = 30) {
    if (typeof window !== 'undefined' && navigator.vibrate) {
      try {
        navigator.vibrate(duration);
      } catch {
        // Guard vib
      }
    }
  }

  // Stage Canvas Event Handlers
  onStageClick(event?: MouseEvent) {
    if (typeof window === 'undefined') return;
    const rect = this.stageContainer.nativeElement.getBoundingClientRect();
    const x = event ? (event.clientX - rect.left) : (rect.width / 2);
    const y = event ? (event.clientY - rect.top) : (rect.height / 2);
    
    // Tap anywhere to release floating hearts
    this.spawnTapHearts(x, y);
    this.synth.playInteractionChime();
    this.triggerHapticFeedback(40);
  }

  onStageTouchStart(event: TouchEvent) {
    if (typeof window === 'undefined') return;
    if (event.touches.length > 0) {
      const rect = this.stageContainer.nativeElement.getBoundingClientRect();
      this.touchStartX = event.touches[0].clientX - rect.left;
      this.touchStartY = event.touches[0].clientY - rect.top;
      this.pressStartTime = Date.now();

      // Trigger long press listener
      if (this.pressTimer) clearTimeout(this.pressTimer);
      this.pressTimer = setTimeout(() => {
        // Trigger sparks on long press
        this.spawnTapSparks(this.touchStartX, this.touchStartY);
        this.triggerHapticFeedback(90);
      }, 550);
    }
  }

  onStageTouchMove(event: TouchEvent) {
    if (typeof window === 'undefined') return;
    if (event.touches.length > 0) {
      const rect = this.stageContainer.nativeElement.getBoundingClientRect();
      const x = event.touches[0].clientX - rect.left;
      const y = event.touches[0].clientY - rect.top;

      const dist = Math.hypot(x - this.touchStartX, y - this.touchStartY);
      if (dist > 15) {
        // User swiped -> clear long press timer
        if (this.pressTimer) clearTimeout(this.pressTimer);
        // Spawn cherry blossom petals on swipe!
        this.spawnSwipePetal(x, y);
        this.touchStartX = x;
        this.touchStartY = y;
      }
    }
  }

  onStageTouchEnd() {
    if (this.pressTimer) clearTimeout(this.pressTimer);
  }

  onStageMouseDown(event: MouseEvent) {
    if (typeof window === 'undefined') return;
    const rect = this.stageContainer.nativeElement.getBoundingClientRect();
    this.touchStartX = event.clientX - rect.left;
    this.touchStartY = event.clientY - rect.top;
    this.pressStartTime = Date.now();

    if (this.pressTimer) clearTimeout(this.pressTimer);
    this.pressTimer = setTimeout(() => {
      // Trigger sparks on long press
      this.spawnTapSparks(this.touchStartX, this.touchStartY);
      this.triggerHapticFeedback(90);
    }, 550);
  }

  onStageMouseMove(event: MouseEvent) {
    if (typeof window === 'undefined') return;
    // Check if dragging (mouse is down)
    if (event.buttons === 1) {
      const rect = this.stageContainer.nativeElement.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const dist = Math.hypot(x - this.touchStartX, y - this.touchStartY);
      if (dist > 15) {
        if (this.pressTimer) clearTimeout(this.pressTimer);
        this.spawnSwipePetal(x, y);
        this.touchStartX = x;
        this.touchStartY = y;
      }
    }
  }

  onStageMouseUp() {
    if (this.pressTimer) clearTimeout(this.pressTimer);
  }

  // Canvas Drawing & Simulation Engine
  private setupCanvas() {
    if (typeof window === 'undefined') return;
    const canvas = this.particleCanvas.nativeElement;
    const rect = this.stageContainer.nativeElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }

  private onResize = () => {
    this.setupCanvas();
  };

  private startAnimationLoop() {
    if (typeof window === 'undefined') return;
    const tick = () => {
      this.updateParticles();
      this.drawParticles();
      this.animationFrameId = requestAnimationFrame(tick);
    };
    this.animationFrameId = requestAnimationFrame(tick);
  }

  private stopAnimationLoop() {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private updateParticles() {
    const canvas = this.particleCanvas.nativeElement;
    const sceneIndex = this.currentSceneIndex();

    // Constant background effect spawns
    if (sceneIndex === 2 && Math.random() < 0.22) {
      // Scene 3: Rain falling
      this.spawnRaindrop();
    }
    if (sceneIndex === 5 && Math.random() < 0.08) {
      // Scene 6: Lanterns floating
      this.spawnLantern();
    }
    if (sceneIndex === 6 && Math.random() < 0.08) {
      // Scene 7: Cherry blossom petals drifting
      this.spawnDriftingPetal();
    }
    // Ambient moon scene sparkles/fireflies
    if (sceneIndex === 4 && Math.random() < 0.06) {
      this.spawnFirefly();
    }

    // Update coordinates and decay opacities
    this.particles = this.particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotationSpeed;
      p.opacity -= p.fadeSpeed;

      // Type-specific logic
      if (p.type === 'rain') {
        p.vy += 0.2; // gravity for raindrops
      }
      if (p.type === 'lantern') {
        p.vx += Math.sin(p.y * 0.01 + p.id) * 0.05; // sway
      }
      if (p.type === 'petal') {
        p.vx += Math.sin(p.y * 0.02) * 0.02; // flutter
      }

      return p.opacity > 0 && p.y <= canvas.height + 20 && p.y >= -20 && p.x >= -20 && p.x <= canvas.width + 20;
    });
  }

  private drawParticles() {
    const canvas = this.particleCanvas.nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    this.particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.opacity;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(p.scale, p.scale);

      if (p.type === 'heart') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const s = p.size;
        ctx.moveTo(0, -s/4);
        ctx.bezierCurveTo(-s/2, -s, -s, -s/2, -s, 0);
        ctx.bezierCurveTo(-s, s/2, -s/4, s, 0, s * 1.3);
        ctx.bezierCurveTo(s/4, s, s, s/2, s, 0);
        ctx.bezierCurveTo(s, -s/2, s/2, -s, 0, -s/4);
        ctx.closePath();
        ctx.fill();
      } else if (p.type === 'petal') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const r = p.size;
        // Cute sakura blossom petal shape
        ctx.moveTo(0, -r);
        ctx.bezierCurveTo(-r, -r/2, -r, r, 0, r);
        ctx.bezierCurveTo(r, r, r, -r/2, 0, -r);
        ctx.closePath();
        ctx.fill();
        
        // Highlight vein
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, r);
        ctx.lineTo(0, -r/4);
        ctx.stroke();
      } else if (p.type === 'sparkle') {
        // Draw 4-pointed golden magic star
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const s = p.size;
        ctx.moveTo(0, -s);
        ctx.quadraticCurveTo(0, 0, s, 0);
        ctx.quadraticCurveTo(0, 0, 0, s);
        ctx.quadraticCurveTo(0, 0, -s, 0);
        ctx.quadraticCurveTo(0, 0, 0, -s);
        ctx.closePath();
        ctx.fill();
      } else if (p.type === 'rain') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(0, p.size);
        ctx.stroke();
      } else if (p.type === 'lantern') {
        // Draw standard sky paper lantern
        const w = p.size * 1.2;
        const h = p.size * 1.6;

        // Glowing backdrop shadow
        const grad = ctx.createRadialGradient(0, 0, 1, 0, 0, w * 1.5);
        grad.addColorStop(0, 'rgba(253, 186, 116, 0.9)');
        grad.addColorStop(0.5, 'rgba(249, 115, 22, 0.3)');
        grad.addColorStop(1, 'rgba(249, 115, 22, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, w * 1.6, 0, Math.PI * 2);
        ctx.fill();

        // Main body
        ctx.fillStyle = 'rgba(251, 146, 60, 0.95)'; // bright orange
        ctx.strokeStyle = 'rgba(194, 65, 12, 0.9)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(-w/2, -h/2, w, h, 3);
        ctx.fill();
        ctx.stroke();

        // Inner fire flame glow
        ctx.fillStyle = '#fef08a'; // bright yellow
        ctx.beginPath();
        ctx.arc(0, h/3, w/3, 0, Math.PI * 2);
        ctx.fill();

        // Bottom dark rim
        ctx.fillStyle = '#7c2d12';
        ctx.fillRect(-w/2 - 1, h/2 - 1.5, w + 2, 2.5);

      } else if (p.type === 'firework') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    });
  }

  // Particle Generators
  private spawnTapHearts(x: number, y: number) {
    const colors = ['#f43f5e', '#ec4899', '#fda4af', '#f472b6', '#fb7185'];
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 2;
      this.particles.push({
        id: this.nextParticleId++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5, // drift upward
        type: 'heart',
        size: 8 + Math.random() * 10,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: -0.04 + Math.random() * 0.08,
        opacity: 1.0,
        fadeSpeed: 0.015 + Math.random() * 0.01,
        scale: 1.0
      });
    }
  }

  private spawnSwipePetal(x: number, y: number) {
    const colors = ['#fbcfe8', '#fce7f3', '#f472b6', '#fbcfe8', '#fae8ff'];
    for (let i = 0; i < 2; i++) {
      this.particles.push({
        id: this.nextParticleId++,
        x,
        y,
        vx: -1.5 + Math.random() * 3,
        vy: -0.5 + Math.random() * 1.5,
        type: 'petal',
        size: 5 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.03 + Math.random() * 0.06,
        opacity: 0.9,
        fadeSpeed: 0.01 + Math.random() * 0.008,
        scale: 0.9 + Math.random() * 0.3
      });
    }
  }

  private spawnTapSparks(x: number, y: number) {
    const colors = ['#fef08a', '#fde047', '#facc15', '#eab308', '#fef9c3'];
    for (let i = 0; i < 15; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.0 + Math.random() * 4.0;
      this.particles.push({
        id: this.nextParticleId++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        type: 'sparkle',
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: -0.1 + Math.random() * 0.2,
        opacity: 1.0,
        fadeSpeed: 0.02 + Math.random() * 0.015,
        scale: 1.0
      });
    }
  }

  private spawnHeartRing(intensity = 1.0) {
    const canvas = this.particleCanvas.nativeElement;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 30;
    const count = Math.floor(15 * intensity);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.0 + Math.random() * 2.5;
      this.particles.push({
        id: this.nextParticleId++,
        x: cx + Math.cos(angle) * 15,
        y: cy + Math.sin(angle) * 15,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.4,
        type: 'heart',
        size: 6 + Math.random() * 8,
        color: '#f43f5e',
        rotation: Math.random() * Math.PI,
        rotationSpeed: -0.03 + Math.random() * 0.06,
        opacity: 0.9,
        fadeSpeed: 0.012 + Math.random() * 0.01,
        scale: 1.0
      });
    }
  }

  private spawnHeartShower() {
    const canvas = this.particleCanvas.nativeElement;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 40;
    const colors = ['#f43f5e', '#ec4899', '#fda4af', '#f472b6', '#ffffff'];
    for (let i = 0; i < 30; i++) {
      const angle = (Math.random() * Math.PI) - Math.PI; // upward arc
      const speed = 1.5 + Math.random() * 5.0;
      this.particles.push({
        id: this.nextParticleId++,
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.0,
        type: 'heart',
        size: 7 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.05 + Math.random() * 0.1,
        opacity: 1.0,
        fadeSpeed: 0.01 + Math.random() * 0.008,
        scale: 1.0
      });
    }
  }

  private spawnFlowerPetalBurst() {
    const canvas = this.particleCanvas.nativeElement;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 20;
    const colors = ['#fbcfe8', '#fce7f3', '#f472b6', '#fdf2f8', '#fae8ff'];
    for (let i = 0; i < 35; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.0 + Math.random() * 4.5;
      this.particles.push({
        id: this.nextParticleId++,
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        type: 'petal',
        size: 5 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.04 + Math.random() * 0.08,
        opacity: 1.0,
        fadeSpeed: 0.008 + Math.random() * 0.006,
        scale: 1.0
      });
    }
  }

  private spawnSparkleRing() {
    const canvas = this.particleCanvas.nativeElement;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 - 40;
    const colors = ['#fef08a', '#fde047', '#facc15', '#ffffff', '#eab308'];
    for (let i = 0; i < 25; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3.5;
      this.particles.push({
        id: this.nextParticleId++,
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        type: 'sparkle',
        size: 4 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: -0.06 + Math.random() * 0.12,
        opacity: 1.0,
        fadeSpeed: 0.012 + Math.random() * 0.008,
        scale: 1.0
      });
    }
  }

  private spawnFireworkShower() {
    const canvas = this.particleCanvas.nativeElement;
    // Spawn at 3 random places overhead
    const bursts = [
      { x: canvas.width * 0.25, y: canvas.height * 0.25, color: '#f43f5e' },
      { x: canvas.width * 0.50, y: canvas.height * 0.15, color: '#facc15' },
      { x: canvas.width * 0.75, y: canvas.height * 0.30, color: '#3b82f6' }
    ];

    bursts.forEach(b => {
      const colors = [b.color, '#ffffff', '#a855f7', '#10b981', '#ec4899'];
      for (let i = 0; i < 20; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.0 + Math.random() * 5.0;
        this.particles.push({
          id: this.nextParticleId++,
          x: b.x,
          y: b.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          type: 'firework',
          size: 2.5 + Math.random() * 3.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: 0,
          rotationSpeed: 0,
          opacity: 1.0,
          fadeSpeed: 0.015 + Math.random() * 0.01,
          scale: 1.0
        });
      }
    });
  }

  private spawnEternalHeartStorm() {
    const canvas = this.particleCanvas.nativeElement;
    const colors = ['#f43f5e', '#ec4899', '#fda4af', '#e11d48', '#ffffff'];
    for (let i = 0; i < 60; i++) {
      this.particles.push({
        id: this.nextParticleId++,
        x: Math.random() * canvas.width,
        y: canvas.height + 20,
        vx: -1.0 + Math.random() * 2.0,
        vy: -1.5 - Math.random() * 4.0,
        type: 'heart',
        size: 6 + Math.random() * 15,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.04 + Math.random() * 0.08,
        opacity: 0.95,
        fadeSpeed: 0.005 + Math.random() * 0.005,
        scale: 1.0
      });
    }
  }

  // Background/Ambient Generators
  private spawnRaindrop() {
    const canvas = this.particleCanvas.nativeElement;
    this.particles.push({
      id: this.nextParticleId++,
      x: Math.random() * canvas.width,
      y: -10,
      vx: -1.0 - Math.random() * 0.5,
      vy: 6.0 + Math.random() * 4.0,
      type: 'rain',
      size: 8 + Math.random() * 10,
      color: 'rgba(186, 230, 253, 0.45)', // very soft light sky blue
      rotation: 0.1, // slightly tilted rain
      rotationSpeed: 0,
      opacity: 0.7,
      fadeSpeed: 0.002,
      scale: 1.0
    });
  }

  private spawnLantern() {
    const canvas = this.particleCanvas.nativeElement;
    this.particles.push({
      id: this.nextParticleId++,
      x: Math.random() * canvas.width,
      y: canvas.height + 15,
      vx: -0.3 + Math.random() * 0.6,
      vy: -0.6 - Math.random() * 0.8,
      type: 'lantern',
      size: 8 + Math.random() * 6,
      color: 'rgba(251, 146, 60, 0.9)',
      rotation: -0.1 + Math.random() * 0.2,
      rotationSpeed: -0.002 + Math.random() * 0.004,
      opacity: 0.85,
      fadeSpeed: 0.0015,
      scale: 0.8 + Math.random() * 0.4
    });
  }

  private spawnDriftingPetal() {
    const canvas = this.particleCanvas.nativeElement;
    this.particles.push({
      id: this.nextParticleId++,
      x: Math.random() * canvas.width,
      y: -10,
      vx: -1.2 + Math.random() * 0.6, // wind drift left
      vy: 0.8 + Math.random() * 1.0,
      type: 'petal',
      size: 4 + Math.random() * 6,
      color: '#fbcfe8',
      rotation: Math.random() * Math.PI,
      rotationSpeed: 0.01 + Math.random() * 0.02,
      opacity: 0.8,
      fadeSpeed: 0.002,
      scale: 0.8 + Math.random() * 0.3
    });
  }

  private spawnFirefly() {
    const canvas = this.particleCanvas.nativeElement;
    this.particles.push({
      id: this.nextParticleId++,
      x: Math.random() * canvas.width,
      y: canvas.height * 0.2 + Math.random() * (canvas.height * 0.6),
      vx: -0.5 + Math.random() * 1.0,
      vy: -0.5 + Math.random() * 1.0,
      type: 'sparkle',
      size: 2.5 + Math.random() * 3,
      color: 'rgba(253, 224, 71, 0.8)', // warm glowing firefly yellow
      rotation: 0,
      rotationSpeed: 0,
      opacity: 0.1, // starts dim
      fadeSpeed: -0.01, // custom reverse fade to glow up, then we will reverse in simulation if needed, but standard soft fade is fine
      scale: 0.9
    });
  }

  private spawnWildFlowers() {
    const canvas = this.particleCanvas.nativeElement;
    const colors = ['#fbcfe8', '#fbcfe8', '#c084fc', '#f472b6', '#34d399'];
    for (let i = 0; i < 15; i++) {
      this.particles.push({
        id: this.nextParticleId++,
        x: Math.random() * canvas.width,
        y: canvas.height - 30 - Math.random() * 50,
        vx: 0,
        vy: 0,
        type: 'petal',
        size: 3 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI,
        rotationSpeed: 0,
        opacity: 0.9,
        fadeSpeed: 0.005,
        scale: 0.2 // scales up in view
      });
    }
  }
}
