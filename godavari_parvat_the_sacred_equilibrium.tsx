import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  BookOpen,
  Heart,
  Shield,
  Flame,
  Zap,
  Award,
  X,
  ChevronRight,
  ChevronLeft,
  Store,
  CheckCircle2,
} from 'lucide-react';

// ----------------------------------------------------------------------------
// 1. WEB AUDIO SYNTHESIZER (TEMPLE BELLS, WATER FLOW & DIVINE CHIMES)
// ----------------------------------------------------------------------------
class SacredBalanceAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.droneInterval = null;
    this.step = 0;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) this.stopAmbience();
    return this.muted;
  }

  playTone(freq, type = 'sine', duration = 0.2, vol = 0.09, slideTo = null) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
      }
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {}
  }

  sfxJump() {
    this.playTone(250, 'triangle', 0.16, 0.1, 520);
  }

  sfxDash() {
    this.playTone(340, 'sine', 0.14, 0.11, 720);
  }

  sfxShoot() {
    this.playTone(540, 'sine', 0.12, 0.09, 260);
  }

  sfxStomp() {
    this.playTone(130, 'sawtooth', 0.24, 0.16, 45);
    this.playTone(220, 'sine', 0.18, 0.13, 70);
  }

  sfxHit() {
    this.playTone(165, 'sawtooth', 0.25, 0.16, 55);
  }

  sfxCoin() {
    this.playTone(987.77, 'sine', 0.14, 0.09, 1318.5);
  }

  sfxPurchase() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 'triangle', 0.22, 0.11), i * 55);
    });
  }

  sfxBell() {
    this.playTone(880, 'sine', 0.65, 0.12);
    this.playTone(1318.5, 'sine', 0.55, 0.08);
    this.playTone(1760, 'sine', 0.4, 0.05);
  }

  sfxBlessing() {
    const notes = [392.0, 493.88, 587.33, 783.99, 987.77];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 'sine', 0.22, 0.1), i * 45);
    });
  }

  sfxSplash() {
    this.playTone(340, 'sine', 0.14, 0.08, 150);
  }

  sfxGameOver() {
    this.stopAmbience();
    this.playTone(220, 'sawtooth', 0.4, 0.15, 65);
    setTimeout(() => this.playTone(150, 'sawtooth', 0.55, 0.15, 48), 220);
  }

  sfxStageClear() {
    this.stopAmbience();
    const fanfare = [392.0, 493.88, 587.33, 783.99];
    fanfare.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 'triangle', 0.35, 0.12), idx * 100);
    });
  }

  startAmbience(isPlayingFn) {
    this.stopAmbience();
    if (this.muted) return;
    const notes = [261.63, 392.0, 329.63, 392.0, 440.0, 392.0, 293.66, 392.0];
    this.step = 0;
    this.droneInterval = setInterval(() => {
      if (this.muted || !isPlayingFn()) return;
      const n = notes[this.step % notes.length];
      this.playTone(n, 'sine', 0.35, 0.03);
      if (this.step % 4 === 0) {
        this.playTone(130.81, 'triangle', 0.8, 0.022);
      }
      this.step++;
    }, 360);
  }

  stopAmbience() {
    if (this.droneInterval) {
      clearInterval(this.droneInterval);
      this.droneInterval = null;
    }
  }
}

const audio = new SacredBalanceAudio();

// ----------------------------------------------------------------------------
// 2. MYTHOLOGICAL LORE, CHAPTERS, BOONS & MARKETPLACE ITEMS
// ----------------------------------------------------------------------------
const W = 1024;
const H = 576;
const PIVOT_X = W / 2;
const PIVOT_Y = 448;
const MOUNTAIN_HALF_W = 415;
const CRITICAL_ANGLE_DEG = 38;
const CRITICAL_ANGLE_RAD = (CRITICAL_ANGLE_DEG * Math.PI) / 180;

const STORY_SCROLLS = [
  {
    part: 'Part I • The Hermitage of Brahmagiri',
    title: 'Maharishi Gautama & Devi Ahilya',
    text: 'High in the lush Brahmagiri Hills near Trimbak stood the peaceful Tapovan (ashram) of Maharishi Gautama and his devoted wife Devi Ahilya. When a devastating twelve-year drought struck the land, Gautama performed intense penance to Lord Varuna, who blessed the ashram with an inexhaustible well and golden harvests that fed every sage in the forest.'
  },
  {
    part: 'Part II • The Maya Cow Illusion',
    title: 'The Trial of Jealousy',
    text: 'Consumed by envy of Gautama’s spiritual merit, jealous rishis conjured an illusory cow (Maya) that wandered into his granary. Gently waving a blade of sacred Darbha grass to guide her away, Gautama watched in shock as the illusory cow collapsed—falsely framing the innocent sage for Go-hatya.'
  },
  {
    part: 'Part III • Shiva’s Jata-Ganga Descent',
    title: 'Penance on Brahmagiri Peak',
    text: 'To purify himself from the false stain, Maharishi Gautama ascended Brahmagiri Parvat and undertook severe Tapasya to Lord Shiva. Moved by Gautama’s unwavering devotion, Mahadeva appeared and struck his matted locks (Jata) upon the summit—unleashing the celestial river Ganga onto the mountain peak!'
  },
  {
    part: 'Part IV • The Kushavarta Kund Miracle',
    title: 'Binding the Waters with Kusha Grass',
    text: 'Because the jealous sages’ curse caused the heavenly river to vanish underground whenever Gautama approached to bathe, the sage sanctified blades of Kusha grass with Vedic mantras to encircle and hold the waters—creating the sacred Kushavarta Kund where the river finally stayed.'
  },
  {
    part: 'Part V • Trimbakeshwar & Dakshina Ganga',
    title: 'The Eternal Godavari',
    text: 'Humbled by Gautama’s purity, Lord Shiva agreed to dwell forever upon Brahmagiri as the Trimbakeshwar Jyotirlinga, while Goddess Ganga remained on earth as the sacred Godavari (Dakshina Ganga)—blessing all who seek truth and harmony.'
  }
];

const YATRA_CHAPTERS = [
  {
    id: 1,
    title: 'Chapter 1: Tapovan & The Maya Trial',
    loreIntro: 'Envious spirits send boulders and Maya illusions onto Brahmagiri! Walk left or right to keep the mountain level, and shoot water blasts (X) to clear spirits.',
    goalLabel: 'Keep the Parvat steady during the Maya trial',
    duration: 28,
    enemyRate: 0.14
  },
  {
    id: 2,
    title: 'Chapter 2: Descent of Jata-Ganga',
    loreIntro: 'Lord Shiva releases Goddess Ganga onto the peak! Rain clouds fill the mountain pools—stand on the high side to balance the water weight.',
    goalLabel: 'Balance the rushing waters of Jata-Ganga',
    duration: 32,
    enemyRate: 0.22
  },
  {
    id: 3,
    title: 'Chapter 3: The Kushavarta Vow',
    loreIntro: 'When a water pool fills up, stand over it and press Down (S) to weave a sacred Kusha Grass Dam and earn bonus Punya!',
    goalLabel: 'Bind the sacred river with Kusha Grass',
    duration: 36,
    enemyRate: 0.30
  },
  {
    id: 4,
    title: 'Chapter 4: Storm Over Brahmagiri',
    loreIntro: 'Fierce mountain winds blow across the ridges! Use Super Dash (Shift) to cross the peak quickly and smash obstacles in your path.',
    goalLabel: 'Weather the tempest upon Brahmagiri',
    duration: 40,
    enemyRate: 0.38
  },
  {
    id: 5,
    title: 'Chapter 5: Trimbakeshwar Jyotirlinga',
    loreIntro: 'The final ascent! Harmonize all forces on the peak as Lord Shiva manifests the eternal Trimbakeshwar Jyotirlinga.',
    goalLabel: 'Complete the sacred Yatra of Godavari',
    duration: 45,
    enemyRate: 0.45
  }
];

const BOONS = [
  {
    id: 'trishul',
    icon: '🔱',
    title: 'Pinaka Jalastra',
    desc: 'Fires twin sacred Ganga water blasts every shot!'
  },
  {
    id: 'kusha',
    icon: '🌾',
    title: 'Kusha Grass Vow',
    desc: 'Faster Super Dash & wider Kusha Stomp shockwaves!'
  },
  {
    id: 'ahilya',
    icon: '🪷',
    title: "Ahilya's Tapasya",
    desc: '+1 Heart & 2x longer Lotus Shield protection!'
  }
];

const MARKETPLACE_ITEMS = [
  {
    id: 'amrita_kalash',
    icon: '🏺',
    name: 'Amrita Kalash',
    tagline: '+1 Permanent Max Heart',
    desc: 'A sacred copper vessel filled with Himalayan spring nectar. Permanently raises Maharishi Gautama’s maximum Hearts from 5 to 6.',
    cost: 15,
    badge: 'Vitality'
  },
  {
    id: 'rudraksha_magnet',
    icon: '🧲',
    name: 'Vedic Rudraksha Magnet',
    tagline: 'Auto-Attracts Nearby Beads',
    desc: 'Sanctified Rudraksha rosary that draws floating golden beads toward Gautama across the mountain slopes.',
    cost: 20,
    badge: 'Fortune'
  },
  {
    id: 'eternal_lotus',
    icon: '🪷',
    name: 'Eternal Lotus Aura',
    tagline: 'Start Every Run Shielded',
    desc: 'Devi Ahilya’s blessing surrounds Gautama with a protective Lotus Shield at the start of every chapter.',
    cost: 25,
    badge: 'Protection'
  },
  {
    id: 'surya_trishul',
    icon: '🔱',
    name: 'Surya Trishul & Silk Robe',
    tagline: 'Rapid Jalastra & Golden Robe',
    desc: 'Empowers Gautama’s staff with radiant solar water pulses (faster firing & speed) and adorns him in royal golden-saffron attire.',
    cost: 35,
    badge: 'Divine Power'
  }
];

function getMountainSurfaceY(lx) {
  const ax = Math.abs(lx);
  if (ax > MOUNTAIN_HALF_W) return 40;
  let baseH = 215 - (ax / MOUNTAIN_HALF_W) * 180;
  if (ax < 48) baseH = 212;
  const distFromKund = Math.abs(ax - 185);
  if (distFromKund < 48) {
    const dip = Math.cos((distFromKund / 48) * (Math.PI / 2)) * 22;
    baseH -= dip;
  }
  const distFromTerrace = Math.abs(ax - 315);
  if (distFromTerrace < 38) baseH += 10;
  return -baseH;
}

function localToWorld(lx, ly, theta) {
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  return {
    x: PIVOT_X + lx * cos - ly * sin,
    y: PIVOT_Y + lx * sin + ly * cos
  };
}

// ----------------------------------------------------------------------------
// 3. VISUAL EFFECT CLASSES (PARTICLES, SHOCKWAVES, POPUPS)
// ----------------------------------------------------------------------------
class Particle {
  constructor(x, y, vx, vy, color, size, life, gravity = 0.16) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life;
    this.maxLife = life;
    this.gravity = gravity;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.vx *= 0.985;
    this.life--;
  }
  draw(ctx) {
    const t = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = t;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size * (0.4 + 0.6 * t), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

class ShockwaveRing {
  constructor(x, y, maxRadius = 110, color = '#fde047') {
    this.x = x;
    this.y = y;
    this.radius = 8;
    this.maxRadius = maxRadius;
    this.color = color;
    this.life = 22;
    this.maxLife = 22;
  }
  update() {
    const progress = 1 - this.life / this.maxLife;
    const easeOut = 1 - Math.pow(1 - progress, 3);
    this.radius = 8 + (this.maxRadius - 8) * easeOut;
    this.life--;
  }
  draw(ctx) {
    const alpha = Math.max(0, this.life / this.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = 4 * alpha + 1;
    ctx.beginPath();
    ctx.ellipse(this.x, this.y, this.radius, this.radius * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

class FloatingText {
  constructor(x, y, text, color = '#fef08a') {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.life = 64;
    this.maxLife = 64;
  }
  update() {
    this.y -= 0.95;
    this.life--;
  }
  draw(ctx) {
    const progress = 1 - this.life / this.maxLife;
    const scale = progress < 0.15 ? 0.75 + (progress / 0.15) * 0.3 : 1.05 - progress * 0.08;
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = Math.min(1, (this.life / this.maxLife) * 1.6);
    ctx.font = '800 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(8, 47, 73, 0.92)';
    ctx.fillText(this.text, 1.5, 1.5);
    ctx.fillStyle = this.color;
    ctx.fillText(this.text, 0, 0);
    ctx.restore();
  }
}

// ----------------------------------------------------------------------------
// 4. MAIN REACT COMPONENT
// ----------------------------------------------------------------------------
export default function App() {
  const canvasRef = useRef(null);
  const [screen, setScreen] = useState('START'); // START | STORY_INTRO | PLAYING | STAGECLEAR | GAMEOVER
  const [mode, setMode] = useState('CAMPAIGN');
  const [stageIdx, setStageIdx] = useState(0);
  const [muted, setMuted] = useState(false);

  // Story & Marketplace Modals
  const [showStoryModal, setShowStoryModal] = useState(false);
  const [storyPage, setStoryPage] = useState(0);
  const [showMarketModal, setShowMarketModal] = useState(false);

  // Persistent Rudraksha Coin Treasury & Purchased Upgrades
  const [coinBank, setCoinBank] = useState(() => {
    try {
      return parseInt(localStorage.getItem('godavari_coins') || '25', 10);
    } catch {
      return 25;
    }
  });
  const [ownedUpgrades, setOwnedUpgrades] = useState(() => {
    try {
      const saved = localStorage.getItem('godavari_upgrades');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const ownedUpgradesRef = useRef(ownedUpgrades);
  useEffect(() => {
    ownedUpgradesRef.current = ownedUpgrades;
    try {
      localStorage.setItem('godavari_upgrades', JSON.stringify(ownedUpgrades));
    } catch {}
  }, [ownedUpgrades]);

  useEffect(() => {
    try {
      localStorage.setItem('godavari_coins', String(coinBank));
    } catch {}
  }, [coinBank]);

  const [bestTimeSec, setBestTimeSec] = useState(() => {
    try {
      return parseFloat(localStorage.getItem('godavari_best_time') || '0');
    } catch {
      return 0;
    }
  });

  // Live HUD State
  const [hud, setHud] = useState({
    hearts: 5,
    maxHearts: 5,
    hasShield: true,
    stability: 100,
    angleDeg: 0,
    statusText: 'BALANCED',
    statusLevel: 'zen',
    combo: 1,
    feverPct: 0,
    feverActive: false,
    score: 0,
    runCoins: 0,
    elapsedSec: 0,
    stagePct: 0,
    dashReady: true,
    activeBoons: []
  });

  const [banner, setBanner] = useState(null);
  const [stageClearData, setStageClearData] = useState(null);
  const [selectedBoon, setSelectedBoon] = useState(null);
  const [gameOverData, setGameOverData] = useState(null);

  const keysRef = useRef({ left: false, right: false, up: false, down: false, dash: false, shoot: false });
  const edgePressRef = useRef({ up: false, down: false, dash: false, shoot: false });
  const screenRef = useRef(screen);
  screenRef.current = screen;
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const stageIdxRef = useRef(stageIdx);
  stageIdxRef.current = stageIdx;

  // Mutable Simulation World
  const worldRef = useRef({
    frameCount: 0,
    angle: 0,
    prevAngle: 0,
    angularVel: 0,
    stability: 100,
    shake: 0,
    camX: 0,
    camY: 0,
    elapsedSec: 0,
    score: 0,
    runCoins: 0,
    zenFrames: 0,
    totalPlayFrames: 0,
    peakTiltDeg: 0,
    combo: 1,
    zenStreak: 0,
    feverCharge: 0,
    feverTimer: 0,
    boons: { trishul: false, kusha: false, ahilya: false },
    leftKundWater: 12,
    rightKundWater: 12,
    leftKushaDam: 0,
    rightKushaDam: 0,
    riverSurge: { active: false, side: 1, timer: 0 },
    wind: { active: false, dir: 1, timer: 0 },
    player: {
      lx: 0,
      ly: getMountainSurfaceY(0),
      prevLx: 0,
      prevLy: getMountainSurfaceY(0),
      vx: 0,
      vy: 0,
      grounded: true,
      facing: 1,
      hearts: 5,
      maxHearts: 5,
      hasShield: true,
      invulnTimer: 0,
      isStomping: false,
      stompCooldown: 0,
      dashCooldown: 0,
      dashTimer: 0,
      shootCooldown: 0,
      walkPhase: 0,
      squashX: 1,
      squashY: 1,
      scarf: Array.from({ length: 6 }, (_, i) => ({ x: -i * 5, y: getMountainSurfaceY(0) - 30 }))
    },
    projectiles: [],
    enemies: [],
    fallingObjects: [],
    slopeObjects: [],
    rudrakshas: [],
    pilgrims: [],
    particles: [],
    shockwaves: [],
    floatingTexts: [],
    spawnTimer: 95,
    enemyTimer: 260,
    rudrakshaTimer: 120,
    surgeCooldown: 260,
    windCooldown: 380,
    pilgrimCooldown: 240,
    clouds: [
      { x: 110, y: 78, w: 145, speed: 0.24, layer: 1 },
      { x: 430, y: 58, w: 175, speed: 0.16, layer: 0 },
      { x: 760, y: 88, w: 155, speed: 0.21, layer: 1 },
      { x: 940, y: 120, w: 120, speed: 0.14, layer: 0 }
    ],
    sunMotes: Array.from({ length: 26 }, () => ({
      x: Math.random() * W,
      y: 60 + Math.random() * (H - 120),
      r: 1.5 + Math.random() * 2.5,
      phase: Math.random() * Math.PI * 2,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: -0.15 - Math.random() * 0.25
    }))
  });

  const formatTime = (sec) => {
    const total = Math.floor(sec);
    const m = String(Math.floor(total / 60)).padStart(2, '0');
    const s = String(total % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const triggerBanner = useCallback((sub, title) => {
    setBanner({ sub, title });
    setTimeout(() => setBanner(null), 2600);
  }, []);

  const spawnBurst = (w, x, y, colors, count = 14, speed = 4) => {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (0.3 + Math.random() * 0.7) * speed;
      const col = colors[Math.floor(Math.random() * colors.length)];
      w.particles.push(
        new Particle(
          x,
          y,
          Math.cos(a) * spd,
          Math.sin(a) * spd - 1.2,
          col,
          2.5 + Math.random() * 3,
          24 + Math.floor(Math.random() * 18)
        )
      );
    }
  };

  const resetWorld = useCallback((keepBoons = false) => {
    const w = worldRef.current;
    const prevBoons = keepBoons ? { ...w.boons } : { trishul: false, kusha: false, ahilya: false };
    const upgrades = ownedUpgradesRef.current;

    const bonusHearts = (prevBoons.ahilya ? 1 : 0) + (upgrades.includes('amrita_kalash') ? 1 : 0);
    const maxHearts = 5 + bonusHearts;
    const startShield = true;

    w.angle = 0;
    w.prevAngle = 0;
    w.angularVel = 0;
    w.stability = 100;
    w.shake = 0;
    w.camX = 0;
    w.camY = 0;
    w.elapsedSec = 0;
    w.runCoins = 0;
    if (!keepBoons) w.score = 0;
    w.zenFrames = 0;
    w.totalPlayFrames = 0;
    w.peakTiltDeg = 0;
    w.combo = 1;
    w.zenStreak = 0;
    w.feverCharge = 0;
    w.feverTimer = 0;
    w.boons = prevBoons;
    w.leftKundWater = 10;
    w.rightKundWater = 10;
    w.leftKushaDam = 0;
    w.rightKushaDam = 0;
    w.riverSurge = { active: false, side: 1, timer: 0 };
    w.wind = { active: false, dir: 1, timer: 0 };

    const startY = getMountainSurfaceY(0);
    w.player = {
      lx: 0,
      ly: startY,
      prevLx: 0,
      prevLy: startY,
      vx: 0,
      vy: 0,
      grounded: true,
      facing: 1,
      hearts: maxHearts,
      maxHearts,
      hasShield: startShield,
      invulnTimer: 0,
      isStomping: false,
      stompCooldown: 0,
      dashCooldown: 0,
      dashTimer: 0,
      shootCooldown: 0,
      walkPhase: 0,
      squashX: 1,
      squashY: 1,
      scarf: Array.from({ length: 6 }, (_, i) => ({ x: -i * 5, y: startY - 30 }))
    };

    w.projectiles = [];
    w.enemies = [];
    w.fallingObjects = [];
    w.slopeObjects = [];
    w.rudrakshas = [];
    w.pilgrims = [];
    w.particles = [];
    w.shockwaves = [];
    w.floatingTexts = [];
    w.spawnTimer = 90;
    w.enemyTimer = 240;
    w.rudrakshaTimer = 95;
    w.surgeCooldown = 250;
    w.windCooldown = 360;
    w.pilgrimCooldown = 220;
  }, []);

  const beginGameplay = useCallback(
    (selectedMode, nextStageIdx = 0, keepBoons = false) => {
      audio.init();
      setShowMarketModal(false);
      setShowStoryModal(false);
      setMode(selectedMode);
      setStageIdx(nextStageIdx);
      resetWorld(keepBoons);
      setScreen('PLAYING');

      if (selectedMode === 'CAMPAIGN') {
        const ch = YATRA_CHAPTERS[nextStageIdx];
        triggerBanner(`Chapter ${ch.id} of 5`, ch.title);
      } else {
        triggerBanner('Eternal Penance on Brahmagiri', 'Endless Yatra');
      }
      audio.startAmbience(() => screenRef.current === 'PLAYING');
    },
    [resetWorld, triggerBanner]
  );

  const openChapterIntro = useCallback((nextStageIdx = 0) => {
    audio.init();
    setShowMarketModal(false);
    setShowStoryModal(false);
    setMode('CAMPAIGN');
    setStageIdx(nextStageIdx);
    setScreen('STORY_INTRO');
  }, []);

  const returnToMenu = () => {
    setScreen('START');
    audio.stopAmbience();
  };

  const handleBuyUpgrade = (item) => {
    if (ownedUpgrades.includes(item.id) || coinBank < item.cost) return;
    audio.sfxPurchase();
    setCoinBank((prev) => prev - item.cost);
    setOwnedUpgrades((prev) => [...prev, item.id]);
  };

  // --------------------------------------------------------------------------
  // 5. HERO ACTIONS: JALASTRA BLAST & KUSHA GRASS STOMP
  // --------------------------------------------------------------------------
  const fireWaterBlast = (w, silent = false) => {
    const p = w.player;
    const hasSuryaTrishul = ownedUpgradesRef.current.includes('surya_trishul');
    p.shootCooldown = w.feverTimer > 0 ? 10 : hasSuryaTrishul ? 14 : 20;
    if (!silent) audio.sfxShoot();

    const shootSpeed = hasSuryaTrishul ? 11.2 : 9.2;
    const angles = w.feverTimer > 0 ? [-0.12, 0, 0.12] : w.boons.trishul ? [-0.07, 0.07] : [0];
    for (const spread of angles) {
      w.projectiles.push({
        lx: p.lx + p.facing * 18,
        ly: p.ly - 22,
        vx: p.facing * shootSpeed,
        vy: spread * 8,
        life: 68,
        empowered: w.feverTimer > 0 || w.boons.trishul || hasSuryaTrishul
      });
    }

    const muzzleWorld = localToWorld(p.lx + p.facing * 20, p.ly - 22, w.angle);
    spawnBurst(
      w,
      muzzleWorld.x,
      muzzleWorld.y,
      hasSuryaTrishul ? ['#fde047', '#38bdf8', '#ffffff'] : ['#38bdf8', '#bae6fd', '#ffffff'],
      7,
      2.6
    );
  };

  const executeSacredStomp = (w) => {
    const p = w.player;
    p.stompCooldown = 26;
    p.squashX = 1.38;
    p.squashY = 0.66;
    w.shake = 10;
    audio.sfxStomp();

    const radius = w.boons.kusha ? 140 : 108;
    const worldPos = localToWorld(p.lx, p.ly, w.angle);
    spawnBurst(w, worldPos.x, worldPos.y, ['#fde047', '#4ade80', '#38bdf8', '#ffffff'], 20, 4.8);
    w.shockwaves.push(new ShockwaveRing(worldPos.x, worldPos.y, radius, '#fde047'));
    w.shockwaves.push(new ShockwaveRing(worldPos.x, worldPos.y, radius * 0.65, '#4ade80'));

    const leverage = p.lx / MOUNTAIN_HALF_W;
    w.angularVel *= 0.45;
    w.angularVel += leverage * 0.0085;

    if (Math.abs(p.lx - -185) < 75 && w.leftKundWater > 10) {
      const drained = Math.round(w.leftKundWater);
      w.leftKundWater = 0;
      w.leftKushaDam = 360;
      const pts = drained * 5 * w.combo;
      w.score += pts;
      w.floatingTexts.push(new FloatingText(worldPos.x, worldPos.y - 30, `KUSHA KUND BOUND! +${pts}`, '#4ade80'));
    } else if (Math.abs(p.lx - 185) < 75 && w.rightKundWater > 10) {
      const drained = Math.round(w.rightKundWater);
      w.rightKundWater = 0;
      w.rightKushaDam = 360;
      const pts = drained * 5 * w.combo;
      w.score += pts;
      w.floatingTexts.push(new FloatingText(worldPos.x, worldPos.y - 30, `KUSHA KUND BOUND! +${pts}`, '#4ade80'));
    }

    let cleared = 0;
    for (let i = w.slopeObjects.length - 1; i >= 0; i--) {
      if (Math.abs(w.slopeObjects[i].lx - p.lx) < radius) {
        const bPos = localToWorld(w.slopeObjects[i].lx, getMountainSurfaceY(w.slopeObjects[i].lx), w.angle);
        spawnBurst(w, bPos.x, bPos.y, ['#a8a29e', '#fbbf24', '#fef08a'], 14, 4.2);
        w.slopeObjects.splice(i, 1);
        cleared++;
      }
    }
    for (let i = w.enemies.length - 1; i >= 0; i--) {
      if (Math.abs(w.enemies[i].lx - p.lx) < radius) {
        const ePos = localToWorld(w.enemies[i].lx, getMountainSurfaceY(w.enemies[i].lx) - 18, w.angle);
        spawnBurst(w, ePos.x, ePos.y, ['#c084fc', '#fde047', '#ffffff'], 16, 4.5);
        w.enemies.splice(i, 1);
        cleared++;
      }
    }

    if (cleared > 0) {
      const bonus = cleared * 200 * w.combo;
      w.score += bonus;
      w.feverCharge = Math.min(100, w.feverCharge + cleared * 15);
      w.floatingTexts.push(new FloatingText(worldPos.x, worldPos.y - 22, `DISPELLED x${cleared}! +${bonus}`, '#fbbf24'));
    }
  };

  const damagePlayer = (w, reasonMsg) => {
    const p = w.player;
    if (p.invulnTimer > 0 || p.dashTimer > 0 || w.feverTimer > 0) return;

    if (p.hasShield) {
      p.hasShield = false;
      p.invulnTimer = 95;
      w.shake = 8;
      audio.sfxSplash();
      const pos = localToWorld(p.lx, p.ly - 22, w.angle);
      spawnBurst(w, pos.x, pos.y, ['#f472b6', '#fbcfe8', '#ffffff'], 18, 4);
      w.floatingTexts.push(new FloatingText(pos.x, pos.y - 18, 'LOTUS SHIELD SAVED YOU!', '#f472b6'));
      return;
    }

    p.hearts -= 1;
    p.invulnTimer = 100;
    w.shake = 12;
    w.zenStreak = 0;
    w.combo = 1;
    audio.sfxHit();

    const pos = localToWorld(p.lx, p.ly - 22, w.angle);
    spawnBurst(w, pos.x, pos.y, ['#fb7185', '#fde047'], 16, 4);
    w.floatingTexts.push(new FloatingText(pos.x, pos.y - 18, '-1 HEART!', '#fb7185'));

    if (p.hearts <= 0) {
      w.stability = 0;
      triggerGameOver(w, reasonMsg);
    }
  };

  const triggerGameOver = (w, reasonText) => {
    setScreen('GAMEOVER');
    audio.sfxGameOver();

    const earnedCoins = w.runCoins;
    if (earnedCoins > 0) {
      setCoinBank((prev) => prev + earnedCoins);
    }

    if (w.elapsedSec > bestTimeSec) {
      setBestTimeSec(w.elapsedSec);
      try {
        localStorage.setItem('godavari_best_time', String(w.elapsedSec));
      } catch {}
    }

    setGameOverData({
      reason: reasonText,
      survived: formatTime(w.elapsedSec),
      best: formatTime(Math.max(w.elapsedSec, bestTimeSec)),
      score: w.score,
      earnedCoins
    });
  };

  const completeStage = (w) => {
    setScreen('STAGECLEAR');
    audio.sfxStageClear();

    const earnedCoins = w.runCoins + 10; // +10 Chapter Completion Rudraksha Bonus
    setCoinBank((prev) => prev + earnedCoins);

    const ch = YATRA_CHAPTERS[stageIdxRef.current];
    const zenPct = Math.round((w.zenFrames / Math.max(1, w.totalPlayFrames)) * 100);
    setSelectedBoon(null);
    setStageClearData({
      chapterTitle: ch.title,
      zenPct,
      peakTilt: w.peakTiltDeg.toFixed(1),
      score: w.score,
      earnedCoins,
      isCampaign: modeRef.current === 'CAMPAIGN'
    });
  };

  // --------------------------------------------------------------------------
  // 6. MAIN GAME LOOP & SIMULATION STEP
  // --------------------------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const setupHiDPI = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
    };
    setupHiDPI();
    window.addEventListener('resize', setupHiDPI);

    const onKeyDown = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = true;
      if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') keysRef.current.up = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = true;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyZ') keysRef.current.dash = true;
      if (e.code === 'KeyX' || e.code === 'KeyF' || e.code === 'Enter') keysRef.current.shoot = true;
    };

    const onKeyUp = (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = false;
      if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') keysRef.current.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = false;
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyZ') keysRef.current.dash = false;
      if (e.code === 'KeyX' || e.code === 'KeyF' || e.code === 'Enter') keysRef.current.shoot = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    let animId;
    const FIXED_DT = 1000 / 60;
    let lastTime = performance.now();
    let accumulator = 0;

    const updateSimulation = () => {
      const w = worldRef.current;
      w.frameCount++;
      w.prevAngle = w.angle;
      w.player.prevLx = w.player.lx;
      w.player.prevLy = w.player.ly;

      for (const c of w.clouds) {
        c.x += c.speed;
        if (c.x - c.w > W + 40) c.x = -c.w - 40;
      }
      for (const m of w.sunMotes) {
        m.phase += 0.035;
        m.x += m.speedX + Math.sin(m.phase) * 0.25;
        m.y += m.speedY;
        if (m.y < 30) {
          m.y = H - 50;
          m.x = Math.random() * W;
        }
        if (m.x < 0) m.x = W;
        if (m.x > W) m.x = 0;
      }

      if (screenRef.current !== 'PLAYING') {
        w.angle = Math.sin(w.frameCount * 0.018) * 0.04;
        updateScarf(w);
        return;
      }

      w.elapsedSec += 1 / 60;
      w.totalPlayFrames++;
      if (w.shake > 0) w.shake--;

      const p = w.player;
      p.squashX += (1 - p.squashX) * 0.18;
      p.squashY += (1 - p.squashY) * 0.18;
      if (p.invulnTimer > 0) p.invulnTimer--;
      if (p.stompCooldown > 0) p.stompCooldown--;
      if (p.dashCooldown > 0) p.dashCooldown--;
      if (p.dashTimer > 0) p.dashTimer--;
      if (p.shootCooldown > 0) p.shootCooldown--;
      if (w.leftKushaDam > 0) w.leftKushaDam--;
      if (w.rightKushaDam > 0) w.rightKushaDam--;

      if (w.feverTimer > 0) {
        w.feverTimer--;
        if (w.frameCount % 3 === 0) {
          const pw = localToWorld(p.lx, p.ly - 22, w.angle);
          spawnBurst(w, pw.x, pw.y, ['#fde047', '#fb923c', '#ffffff'], 2, 2.2);
        }
      }

      const tier = modeRef.current === 'CAMPAIGN' ? stageIdxRef.current : Math.min(4, Math.floor(w.elapsedSec / 25));

      if (modeRef.current === 'CAMPAIGN') {
        const ch = YATRA_CHAPTERS[stageIdxRef.current];
        if (w.elapsedSec >= ch.duration) {
          completeStage(w);
          return;
        }
      }

      // Movement Controls
      const keys = keysRef.current;
      const edges = edgePressRef.current;

      const dashJust = keys.dash && !edges.dash;
      if (dashJust && p.dashCooldown <= 0) {
        p.dashTimer = 15;
        p.dashCooldown = w.boons.kusha ? 40 : 52;
        p.vx = p.facing * 12.2;
        audio.sfxDash();
        fireWaterBlast(w, true);
        const pw = localToWorld(p.lx, p.ly - 16, w.angle);
        spawnBurst(w, pw.x, pw.y, ['#38bdf8', '#fde047', '#ffffff'], 10, 3.2);
      }
      edges.dash = keys.dash;

      if (keys.shoot && p.shootCooldown <= 0) {
        fireWaterBlast(w);
      }

      const moveAccel = 0.88;
      const maxSpeed = p.dashTimer > 0 ? 12.4 : 7.4;
      const slopePull = Math.sin(w.angle) * 0.22;

      if (keys.left) {
        p.vx -= moveAccel;
        p.facing = -1;
      } else if (keys.right) {
        p.vx += moveAccel;
        p.facing = 1;
      } else if (p.dashTimer <= 0) {
        p.vx *= 0.78;
      }

      p.vx += slopePull;
      p.vx = Math.max(-maxSpeed, Math.min(maxSpeed, p.vx));
      p.lx += p.vx;
      if (p.lx < -395) {
        p.lx = -395;
        p.vx = 0;
      }
      if (p.lx > 395) {
        p.lx = 395;
        p.vx = 0;
      }

      if (Math.abs(p.vx) > 0.4 && p.grounded) p.walkPhase += Math.abs(p.vx) * 0.05;

      const upJust = keys.up && !edges.up;
      if (upJust && p.grounded) {
        p.vy = -11.4;
        p.grounded = false;
        p.isStomping = false;
        p.squashX = 0.78;
        p.squashY = 1.26;
        audio.sfxJump();
      }
      edges.up = keys.up;

      const downJust = keys.down && !edges.down;
      if (downJust && p.stompCooldown <= 0) {
        if (!p.grounded) {
          p.isStomping = true;
          p.vy = 15.0;
        } else {
          executeSacredStomp(w);
        }
      }
      edges.down = keys.down;

      const surfY = getMountainSurfaceY(p.lx);
      if (!p.grounded) {
        p.vy += 0.56;
        p.ly += p.vy;
        if (p.ly >= surfY) {
          p.ly = surfY;
          p.vy = 0;
          p.grounded = true;
          p.squashX = 1.25;
          p.squashY = 0.78;
          if (p.isStomping) {
            p.isStomping = false;
            executeSacredStomp(w);
          }
        }
      } else {
        p.ly = surfY;
      }

      updateScarf(w);

      w.camX += (-p.lx * 0.04 - w.camX) * 0.08;
      w.camY += (-Math.abs(w.angle) * 24 - w.camY) * 0.08;

      // Ganga River Surges
      if (tier >= 1 || modeRef.current === 'ENDLESS') {
        w.surgeCooldown--;
        if (w.surgeCooldown <= 0 && !w.riverSurge.active) {
          w.riverSurge.active = true;
          w.riverSurge.side = Math.random() < 0.5 ? -1 : 1;
          w.riverSurge.timer = 170;
          w.surgeCooldown = 360;
        }
      }
      if (w.riverSurge.active) {
        w.riverSurge.timer--;
        if (w.riverSurge.side === -1 && w.leftKushaDam <= 0) {
          w.leftKundWater = Math.min(100, w.leftKundWater + 0.28);
        } else if (w.riverSurge.side === 1 && w.rightKushaDam <= 0) {
          w.rightKundWater = Math.min(100, w.rightKundWater + 0.28);
        }
        if (w.frameCount % 2 === 0) {
          const targetLx = w.riverSurge.side * (165 + (Math.random() - 0.5) * 60);
          const worldPt = localToWorld(targetLx, getMountainSurfaceY(targetLx) - 185, w.angle);
          w.particles.push(
            new Particle(worldPt.x, worldPt.y, (Math.random() - 0.5) * 1.2, 5.5 + Math.random() * 2, '#38bdf8', 3, 34, 0.15)
          );
        }
        if (w.riverSurge.timer <= 0) w.riverSurge.active = false;
      }

      w.leftKundWater = Math.max(0, w.leftKundWater - (0.09 + Math.max(0, -w.angle * 0.45)));
      w.rightKundWater = Math.max(0, w.rightKundWater - (0.09 + Math.max(0, w.angle * 0.45)));

      // Mountain Winds
      if (tier >= 3 || (modeRef.current === 'ENDLESS' && w.elapsedSec > 35)) {
        w.windCooldown--;
        if (w.windCooldown <= 0 && !w.wind.active) {
          w.wind.active = true;
          w.wind.dir = Math.random() < 0.5 ? -1 : 1;
          w.wind.timer = 175;
          w.windCooldown = 380;
        }
      }
      if (w.wind.active) {
        w.wind.timer--;
        if (w.frameCount % 3 === 0) {
          w.particles.push(
            new Particle(
              w.wind.dir === 1 ? -10 : W + 10,
              80 + Math.random() * 260,
              w.wind.dir * (10 + Math.random() * 4),
              (Math.random() - 0.5) * 0.8,
              'rgba(224, 242, 254, 0.65)',
              2,
              65,
              0
            )
          );
        }
        if (w.wind.timer <= 0) w.wind.active = false;
      }

      // Spawners
      w.spawnTimer--;
      if (w.spawnTimer <= 0) {
        spawnFallingEntity(w);
        w.spawnTimer = Math.max(85, 145 - tier * 12);
      }

      w.enemyTimer--;
      if (w.enemyTimer <= 0) {
        const rate = modeRef.current === 'CAMPAIGN' ? YATRA_CHAPTERS[tier].enemyRate : 0.35;
        if (Math.random() < rate + 0.35 && w.enemies.length < 2) {
          const side = Math.random() < 0.5 ? -1 : 1;
          w.enemies.push({
            side,
            lx: side * 380,
            vx: -side * (0.9 + tier * 0.14),
            hp: 1,
            phase: 0
          });
        }
        w.enemyTimer = Math.max(190, 290 - tier * 20);
      }

      w.rudrakshaTimer--;
      if (w.rudrakshaTimer <= 0 && w.rudrakshas.length < 6) {
        const arcCenter = (Math.random() - 0.5) * 520;
        for (let k = -1; k <= 1; k++) {
          const rx = Math.max(-360, Math.min(360, arcCenter + k * 34));
          w.rudrakshas.push({
            lx: rx,
            lyOffset: 28 + (1 - Math.abs(k)) * 16,
            bob: k * 0.8,
            life: 620
          });
        }
        w.rudrakshaTimer = 260;
      }

      w.pilgrimCooldown--;
      if (w.pilgrimCooldown <= 0 && w.pilgrims.length < 2) {
        const side = Math.random() < 0.5 ? -1 : 1;
        w.pilgrims.push({
          lx: side * 375,
          side,
          speed: 0.92,
          bob: 0
        });
        w.pilgrimCooldown = 270;
      }

      // Update Rudraksha Beads (with Magnet Upgrade support!)
      const hasMagnet = ownedUpgradesRef.current.includes('rudraksha_magnet');
      for (let i = w.rudrakshas.length - 1; i >= 0; i--) {
        const r = w.rudrakshas[i];
        r.bob += 0.1;
        r.life--;
        const ry = getMountainSurfaceY(r.lx) - r.lyOffset + Math.sin(r.bob) * 4;

        if (hasMagnet) {
          const distToPlayer = Math.hypot(p.lx - r.lx, p.ly - 20 - ry);
          if (distToPlayer < 175 && distToPlayer > 1) {
            r.lx += ((p.lx - r.lx) / distToPlayer) * 4.4;
          }
        }

        if (Math.abs(p.lx - r.lx) < 28 && Math.abs(p.ly - 20 - ry) < 34) {
          audio.sfxCoin();
          const pts = 75 * w.combo * (w.feverTimer > 0 ? 2 : 1);
          w.score += pts;
          w.runCoins += 1;
          w.feverCharge = Math.min(100, w.feverCharge + 14);
          const pos = localToWorld(r.lx, ry, w.angle);
          spawnBurst(w, pos.x, pos.y, ['#fde047', '#f59e0b', '#ffffff'], 9, 3);
          w.floatingTexts.push(new FloatingText(pos.x, pos.y - 10, `+1 BEAD • +${pts}`, '#fde047'));
          w.rudrakshas.splice(i, 1);
          continue;
        }
        if (r.life <= 0) w.rudrakshas.splice(i, 1);
      }

      // Update Ganga Jalastra Water Projectiles
      for (let i = w.projectiles.length - 1; i >= 0; i--) {
        const proj = w.projectiles[i];
        proj.lx += proj.vx;
        proj.ly = getMountainSurfaceY(proj.lx) - 20 + proj.vy * 4;
        proj.life--;

        let hitSomething = false;
        for (let j = w.enemies.length - 1; j >= 0; j--) {
          const en = w.enemies[j];
          if (Math.abs(proj.lx - en.lx) < 28) {
            en.hp -= 1;
            hitSomething = true;
            const ePos = localToWorld(en.lx, getMountainSurfaceY(en.lx) - 20, w.angle);
            spawnBurst(w, ePos.x, ePos.y, ['#c084fc', '#fde047', '#38bdf8'], 14, 3.8);
            if (en.hp <= 0) {
              audio.sfxBell();
              const pts = 250 * w.combo;
              w.score += pts;
              w.feverCharge = Math.min(100, w.feverCharge + 18);
              w.floatingTexts.push(new FloatingText(ePos.x, ePos.y - 18, `MAYA CLEARED! +${pts}`, '#fde047'));
              w.enemies.splice(j, 1);
            }
            break;
          }
        }

        if (!hitSomething) {
          for (let j = w.slopeObjects.length - 1; j >= 0; j--) {
            const obj = w.slopeObjects[j];
            if (Math.abs(proj.lx - obj.lx) < 26) {
              hitSomething = true;
              const oPos = localToWorld(obj.lx, getMountainSurfaceY(obj.lx) - 12, w.angle);
              spawnBurst(w, oPos.x, oPos.y, ['#38bdf8', '#fde047'], 12, 3.5);
              w.score += 120 * w.combo;
              w.floatingTexts.push(new FloatingText(oPos.x, oPos.y - 14, 'WASHED AWAY!', '#38bdf8'));
              w.slopeObjects.splice(j, 1);
              break;
            }
          }
        }

        if (hitSomething || proj.life <= 0 || Math.abs(proj.lx) > MOUNTAIN_HALF_W) {
          w.projectiles.splice(i, 1);
        }
      }

      // Update Maya Illusion Spirits
      for (let i = w.enemies.length - 1; i >= 0; i--) {
        const en = w.enemies[i];
        en.phase += 0.14;
        en.lx += en.vx;

        if (Math.abs(p.lx - en.lx) < 28 && Math.abs(p.ly - getMountainSurfaceY(en.lx)) < 32) {
          const ePos = localToWorld(en.lx, getMountainSurfaceY(en.lx) - 20, w.angle);
          if (p.dashTimer > 0 || w.feverTimer > 0 || (!p.grounded && p.vy > 0)) {
            audio.sfxBell();
            spawnBurst(w, ePos.x, ePos.y, ['#c084fc', '#fde047', '#ffffff'], 16, 4.2);
            const pts = 300 * w.combo;
            w.score += pts;
            if (!p.grounded) p.vy = -8.5;
            w.floatingTexts.push(new FloatingText(ePos.x, ePos.y - 18, `ILLUSION BROKEN! +${pts}`, '#fde047'));
            w.enemies.splice(i, 1);
            continue;
          } else {
            damagePlayer(w, 'A Maya illusion spirit overwhelmed Maharishi Gautama on the ridge!');
            w.enemies.splice(i, 1);
            continue;
          }
        }

        if (Math.abs(en.lx) < 35) {
          const sPos = localToWorld(0, getMountainSurfaceY(0) - 30, w.angle);
          w.angularVel += en.side * 0.004;
          spawnBurst(w, sPos.x, sPos.y, ['#c084fc', '#f43f5e'], 14, 3.5);
          w.enemies.splice(i, 1);
        }
      }

      // Update Falling Objects
      for (let i = w.fallingObjects.length - 1; i >= 0; i--) {
        const obj = w.fallingObjects[i];
        obj.y += obj.vy;
        obj.vy += 0.12;
        obj.rot += obj.rotSpeed;

        const dx = obj.x - PIVOT_X;
        const dy = obj.y - PIVOT_Y;
        const cos = Math.cos(-w.angle);
        const sin = Math.sin(-w.angle);
        const lx = dx * cos - dy * sin;
        const ly = dx * sin + dy * cos;

        const pWorld = localToWorld(p.lx, p.ly - 22, w.angle);
        if (Math.hypot(obj.x - pWorld.x, obj.y - pWorld.y) < obj.r + 28) {
          if (obj.type === 'lotus') {
            collectLotus(w, obj.x, obj.y);
            w.fallingObjects.splice(i, 1);
            continue;
          } else if (obj.type === 'bell') {
            ringTempleBell(w, obj.x, obj.y);
            w.fallingObjects.splice(i, 1);
            continue;
          }
        }

        if (Math.abs(lx) <= MOUNTAIN_HALF_W && ly >= getMountainSurfaceY(lx) - obj.r * 0.6) {
          const impactWorld = localToWorld(lx, getMountainSurfaceY(lx), w.angle);
          if (obj.type === 'boulder') {
            w.angularVel += (lx / MOUNTAIN_HALF_W) * 0.0034;
            w.shake = 6;
            audio.sfxSplash();
            spawnBurst(w, impactWorld.x, impactWorld.y, ['#78716c', '#d6d3d1', '#fbbf24'], 10, 3.2);
            if (w.slopeObjects.length < 4) {
              w.slopeObjects.push({ lx, vx: Math.sin(w.angle) * 1.4, r: 17, rot: 0 });
            }
          } else if (obj.type === 'bell') {
            ringTempleBell(w, impactWorld.x, impactWorld.y);
          } else if (obj.type === 'lotus') {
            collectLotus(w, impactWorld.x, impactWorld.y);
          }
          w.fallingObjects.splice(i, 1);
          continue;
        }

        if (obj.y > H + 40) w.fallingObjects.splice(i, 1);
      }

      // Update Rolling Boulders
      for (let i = w.slopeObjects.length - 1; i >= 0; i--) {
        const obj = w.slopeObjects[i];
        obj.vx += Math.sin(w.angle) * 0.24;
        obj.vx *= 0.96;
        obj.lx += obj.vx;
        obj.rot += obj.vx * 0.08;

        if (Math.abs(p.lx - obj.lx) < obj.r + 18 && Math.abs(p.ly - getMountainSurfaceY(obj.lx)) < 28) {
          const pushDir = obj.lx >= p.lx ? 1 : -1;
          obj.vx += pushDir * (p.dashTimer > 0 ? 6.0 : 3.2);
          p.vx -= pushDir * 0.4;
        }

        if (Math.abs(obj.lx) > MOUNTAIN_HALF_W + 10) {
          const edgeWorld = localToWorld(obj.lx, getMountainSurfaceY(Math.sign(obj.lx) * MOUNTAIN_HALF_W), w.angle);
          spawnBurst(w, edgeWorld.x, edgeWorld.y + 20, ['#38bdf8', '#bae6fd', '#ffffff'], 12, 3.5);
          audio.sfxSplash();
          const pts = 150 * w.combo;
          w.score += pts;
          w.floatingTexts.push(new FloatingText(edgeWorld.x, edgeWorld.y - 10, `CLEARED! +${pts}`, '#38bdf8'));
          w.slopeObjects.splice(i, 1);
        }
      }

      // Update Devoted Rishi Pilgrims
      for (let i = w.pilgrims.length - 1; i >= 0; i--) {
        const pil = w.pilgrims[i];
        pil.bob += 0.18;
        pil.lx -= pil.side * pil.speed;

        if (Math.abs(p.lx - pil.lx) < 28 && Math.abs(p.ly - getMountainSurfaceY(pil.lx)) < 28) {
          reachSummitOffering(w, pil);
          w.pilgrims.splice(i, 1);
          continue;
        }
        if (Math.abs(pil.lx) < 34) {
          reachSummitOffering(w, pil);
          w.pilgrims.splice(i, 1);
        }
      }

      // Forgiving Rotational Physics
      let netTorque = 0;
      netTorque += (p.lx / MOUNTAIN_HALF_W) * 0.00058;
      netTorque += -(w.leftKundWater / 100) * 0.00028 + (w.rightKundWater / 100) * 0.00028;

      for (const obj of w.slopeObjects) {
        netTorque += (obj.lx / MOUNTAIN_HALF_W) * 0.00024;
      }
      if (w.wind.active) {
        netTorque += w.wind.dir * 0.00014;
      }

      const feverAssist = w.feverTimer > 0 ? 0.35 : 1.0;
      const gravityPull = Math.sin(w.angle) * 0.00032 * feverAssist;

      w.angularVel += (netTorque + gravityPull) * feverAssist;
      w.angularVel *= 0.935;
      w.angle += w.angularVel;

      const absAngle = Math.abs(w.angle);
      const deg = (absAngle * 180) / Math.PI;
      if (deg > w.peakTiltDeg) w.peakTiltDeg = deg;

      if (deg <= 9.0) {
        w.zenFrames++;
        w.zenStreak++;
        w.combo = w.feverTimer > 0 ? 5 : Math.min(4, 1 + Math.floor(w.zenStreak / 150));
        w.stability = Math.min(100, w.stability + 0.06);
        if (w.feverTimer <= 0) {
          w.feverCharge = Math.min(100, w.feverCharge + 0.16);
          if (w.feverCharge >= 100) {
            w.feverTimer = 360;
            w.feverCharge = 0;
            audio.sfxBlessing();
            const pw = localToWorld(p.lx, p.ly - 30, w.angle);
            w.floatingTexts.push(new FloatingText(pw.x, pw.y - 24, 'SHIVA TAPASYA OVERDRIVE (5x)!', '#fde047'));
          }
        }
        if (w.frameCount % 6 === 0) w.score += 10 * w.combo;
      } else {
        w.zenStreak = 0;
        if (w.feverTimer <= 0) w.combo = 1;
        if (w.frameCount % 10 === 0) w.score += 5;
      }

      if (deg > 26) {
        w.stability -= (deg - 26) * 0.035;
      }

      if (absAngle >= CRITICAL_ANGLE_RAD || w.stability <= 0) {
        const sideName = w.angle < 0 ? 'West' : 'East';
        triggerGameOver(w, `Brahmagiri Parvat tilted too far ${sideName}ward into Kushavarta Kund!`);
        return;
      }

      for (let i = w.particles.length - 1; i >= 0; i--) {
        w.particles[i].update();
        if (w.particles[i].life <= 0) w.particles.splice(i, 1);
      }
      for (let i = w.shockwaves.length - 1; i >= 0; i--) {
        w.shockwaves[i].update();
        if (w.shockwaves[i].life <= 0) w.shockwaves.splice(i, 1);
      }
      for (let i = w.floatingTexts.length - 1; i >= 0; i--) {
        w.floatingTexts[i].update();
        if (w.floatingTexts[i].life <= 0) w.floatingTexts.splice(i, 1);
      }

      if (w.frameCount % 3 === 0) {
        const activeBoons = Object.entries(w.boons)
          .filter(([, v]) => v)
          .map(([k]) => k);
        const stPct =
          modeRef.current === 'CAMPAIGN'
            ? Math.min(100, Math.round((w.elapsedSec / YATRA_CHAPTERS[stageIdxRef.current].duration) * 100))
            : 0;

        setHud({
          hearts: p.hearts,
          maxHearts: p.maxHearts,
          hasShield: p.hasShield,
          stability: Math.round(w.stability),
          angleDeg: deg * Math.sign(w.angle),
          statusText:
            deg <= 9.0
              ? w.feverTimer > 0
                ? 'DIVYA OVERDRIVE!'
                : 'BALANCED!'
              : w.angle < 0
                ? 'RUN RIGHT ▶'
                : '◀ RUN LEFT',
          statusLevel: deg <= 9.0 ? 'zen' : deg < 25 ? 'warn' : 'danger',
          combo: w.combo,
          feverPct: w.feverTimer > 0 ? Math.round((w.feverTimer / 360) * 100) : Math.round(w.feverCharge),
          feverActive: w.feverTimer > 0,
          score: w.score,
          runCoins: w.runCoins,
          elapsedSec: w.elapsedSec,
          stagePct: stPct,
          dashReady: p.dashCooldown <= 0,
          activeBoons
        });
      }
    };

    const spawnFallingEntity = (w) => {
      const roll = Math.random();
      let type = 'boulder';
      if (roll < 0.25) type = 'lotus';
      else if (roll < 0.48) type = 'bell';

      const side = Math.random() < 0.5 ? -1 : 1;
      const offset = 75 + Math.random() * 270;
      w.fallingObjects.push({
        type,
        x: PIVOT_X + side * offset,
        y: -25,
        vy: 1.55 + Math.random() * 1.0,
        r: type === 'boulder' ? 17 : 15,
        rot: 0,
        rotSpeed: (Math.random() - 0.5) * 0.07
      });
    };

    const collectLotus = (w, wx, wy) => {
      audio.sfxBlessing();
      w.player.hasShield = true;
      w.player.hearts = Math.min(w.player.maxHearts, w.player.hearts + 1);
      w.stability = Math.min(100, w.stability + 15);
      const pts = 300 * w.combo;
      w.score += pts;
      w.feverCharge = Math.min(100, w.feverCharge + 20);
      spawnBurst(w, wx, wy, ['#f472b6', '#fbcfe8', '#fef08a', '#38bdf8'], 20, 4.5);
      w.floatingTexts.push(new FloatingText(wx, wy - 15, `AHILYA'S LOTUS! +1 HEART`, '#f472b6'));
    };

    const ringTempleBell = (w, wx, wy) => {
      audio.sfxBell();
      w.angularVel *= 0.2;
      w.angle *= 0.65;
      w.stability = Math.min(100, w.stability + 12);
      const pts = 250 * w.combo;
      w.score += pts;
      spawnBurst(w, wx, wy, ['#fbbf24', '#fef08a', '#ffffff'], 18, 4);
      w.floatingTexts.push(new FloatingText(wx, wy - 15, `TEMPLE BELL HARMONY! +${pts}`, '#fde047'));
    };

    const reachSummitOffering = (w, pil) => {
      const summitPos = localToWorld(pil.lx, getMountainSurfaceY(pil.lx) - 18, w.angle);
      audio.sfxBlessing();
      w.stability = Math.min(100, w.stability + 12);
      const pts = 350 * w.combo;
      w.score += pts;
      w.runCoins += 2;
      spawnBurst(w, summitPos.x, summitPos.y, ['#fbbf24', '#f97316', '#fef08a'], 16, 3.8);
      w.floatingTexts.push(new FloatingText(summitPos.x, summitPos.y - 16, `ASHRAM OFFERING! +2 BEADS`, '#4ade80'));
    };

    const updateScarf = (w) => {
      const p = w.player;
      p.scarf[0].x = p.lx - p.facing * 6;
      p.scarf[0].y = p.ly - 30;
      const windPush = w.wind.active ? w.wind.dir * 2.4 : 0;
      const flutter = Math.sin(w.frameCount * 0.22) * 1.1;
      for (let i = 1; i < p.scarf.length; i++) {
        const prev = p.scarf[i - 1];
        const curr = p.scarf[i];
        const targetX = prev.x - p.facing * 5.2 + windPush * 0.4;
        const targetY = prev.y + 1.2 + flutter * (i * 0.25);
        curr.x += (targetX - curr.x) * 0.42;
        curr.y += (targetY - curr.y) * 0.42;
      }
    };

    // ------------------------------------------------------------------------
    // 7. BRIGHT GOLDEN-HOUR & MYTHIC 2D CANVAS RENDERER
    // ------------------------------------------------------------------------
    const renderFrame = (alpha) => {
      const w = worldRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const renderAngle = w.prevAngle + (w.angle - w.prevAngle) * alpha;
      const renderPlayerLx = w.player.prevLx + (w.player.lx - w.player.prevLx) * alpha;
      const renderPlayerLy = w.player.prevLy + (w.player.ly - w.player.prevLy) * alpha;

      // Sky
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
      skyGrad.addColorStop(0, '#0284c7');
      skyGrad.addColorStop(0.38, '#38bdf8');
      skyGrad.addColorStop(0.75, '#bae6fd');
      skyGrad.addColorStop(1, '#fef9c3');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, H);

      // Sun & Sunbeams
      const sunX = PIVOT_X;
      const sunY = 185;
      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(w.frameCount * 0.0025);
      for (let r = 0; r < 12; r++) {
        ctx.rotate(Math.PI / 6);
        const rayGrad = ctx.createLinearGradient(0, 0, 0, 340);
        rayGrad.addColorStop(0, 'rgba(254, 249, 195, 0.34)');
        rayGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(18, 0);
        ctx.lineTo(54, 340);
        ctx.lineTo(-54, 340);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const sunGlow = ctx.createRadialGradient(sunX, sunY, 16, sunX, sunY, 210);
      sunGlow.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      sunGlow.addColorStop(0.22, 'rgba(254, 240, 138, 0.85)');
      sunGlow.addColorStop(0.55, 'rgba(251, 191, 36, 0.28)');
      sunGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 210, 0, Math.PI * 2);
      ctx.fill();

      // Distant Snow-Capped Hills
      ctx.save();
      ctx.translate(w.camX * 0.22, 0);
      const farGrad = ctx.createLinearGradient(0, 210, 0, H);
      farGrad.addColorStop(0, 'rgba(125, 211, 252, 0.65)');
      farGrad.addColorStop(1, 'rgba(56, 189, 248, 0.2)');
      ctx.fillStyle = farGrad;
      ctx.beginPath();
      ctx.moveTo(-60, H);
      ctx.lineTo(-60, 310);
      ctx.lineTo(130, 225);
      ctx.lineTo(310, 295);
      ctx.lineTo(512, 210);
      ctx.lineTo(720, 290);
      ctx.lineTo(900, 220);
      ctx.lineTo(1084, 305);
      ctx.lineTo(1084, H);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Clouds
      const drawCloud = (x, y, cw, color) => {
        ctx.save();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x + cw * 0.25, y, cw * 0.22, 0, Math.PI * 2);
        ctx.arc(x + cw * 0.5, y - 10, cw * 0.28, 0, Math.PI * 2);
        ctx.arc(x + cw * 0.75, y, cw * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      for (const c of w.clouds) {
        drawCloud(c.x + w.camX * (c.layer === 1 ? 0.35 : 0.18), c.y, c.w, 'rgba(255, 255, 255, 0.85)');
      }
      if (w.riverSurge.active) {
        drawCloud(PIVOT_X + w.riverSurge.side * 180 - 75, 58, 155, 'rgba(186, 230, 253, 0.96)');
      }

      // Camera + Shake
      ctx.save();
      const shakeX = w.shake > 0 ? (Math.random() - 0.5) * 7 : 0;
      const shakeY = w.shake > 0 ? (Math.random() - 0.5) * 7 : 0;
      ctx.translate(w.camX + shakeX, w.camY + shakeY);

      // Golden Lotus Base
      ctx.save();
      ctx.translate(PIVOT_X, PIVOT_Y);
      for (let i = -3; i <= 3; i++) {
        ctx.save();
        ctx.rotate(i * 0.24);
        ctx.fillStyle = i % 2 === 0 ? '#fbbf24' : '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(0, 26, 12, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef9c3';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
      const shellGrad = ctx.createLinearGradient(0, 6, 0, 85);
      shellGrad.addColorStop(0, '#f59e0b');
      shellGrad.addColorStop(0.55, '#b45309');
      shellGrad.addColorStop(1, '#78350f');
      ctx.fillStyle = shellGrad;
      ctx.beginPath();
      ctx.arc(0, 68, 72, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.restore();

      // Tilting Brahmagiri Parvat
      ctx.save();
      ctx.translate(PIVOT_X, PIVOT_Y);
      ctx.rotate(renderAngle);

      const rockGrad = ctx.createLinearGradient(0, -230, 0, 45);
      rockGrad.addColorStop(0, '#d97706');
      rockGrad.addColorStop(0.45, '#b45309');
      rockGrad.addColorStop(0.85, '#78350f');
      rockGrad.addColorStop(1, '#451a03');
      ctx.fillStyle = rockGrad;
      ctx.beginPath();
      ctx.moveTo(-MOUNTAIN_HALF_W, 38);
      for (let lx = -MOUNTAIN_HALF_W; lx <= MOUNTAIN_HALF_W; lx += 8) {
        ctx.lineTo(lx, getMountainSurfaceY(lx));
      }
      ctx.lineTo(MOUNTAIN_HALF_W, 38);
      ctx.quadraticCurveTo(0, 58, -MOUNTAIN_HALF_W, 38);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let lx = -MOUNTAIN_HALF_W + 4; lx <= MOUNTAIN_HALF_W - 4; lx += 8) {
        const sy = getMountainSurfaceY(lx);
        if (lx === -MOUNTAIN_HALF_W + 4) ctx.moveTo(lx, sy);
        else ctx.lineTo(lx, sy);
      }
      ctx.stroke();
      ctx.strokeStyle = '#86efac';
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Helpful Visual Guide Cue when Mountain Tilts
      const tiltDeg = (renderAngle * 180) / Math.PI;
      if (screenRef.current === 'PLAYING' && Math.abs(tiltDeg) > 9.5) {
        const highSideX = tiltDeg < 0 ? 250 : -250;
        const guideY = getMountainSurfaceY(highSideX) - 52 + Math.sin(w.frameCount * 0.16) * 6;
        ctx.save();
        ctx.fillStyle = '#fde047';
        ctx.strokeStyle = '#082f49';
        ctx.lineWidth = 3;
        ctx.font = '900 12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeText('STAND HERE ▼', highSideX, guideY);
        ctx.fillText('STAND HERE ▼', highSideX, guideY);
        ctx.restore();
      }

      // Twin Sacred Kund Water Pools & Kusha Grass Dams
      const drawPool = (centerX, fillPct, hasDam) => {
        if (hasDam) {
          const damY = getMountainSurfaceY(centerX) - 4;
          ctx.strokeStyle = '#4ade80';
          ctx.lineWidth = 3;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.ellipse(centerX, damY, 44, 10, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        if (fillPct <= 1) return;
        const halfSpan = 20 + (fillPct / 100) * 24;
        const rimY = getMountainSurfaceY(centerX - halfSpan);
        const bottomY = getMountainSurfaceY(centerX);
        const waterTopY = bottomY - (bottomY - rimY) * (fillPct / 100);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.92)';
        ctx.beginPath();
        ctx.moveTo(centerX - halfSpan, waterTopY);
        ctx.lineTo(centerX + halfSpan, waterTopY);
        ctx.lineTo(centerX + halfSpan * 0.6, bottomY + 2);
        ctx.lineTo(centerX - halfSpan * 0.6, bottomY + 2);
        ctx.closePath();
        ctx.fill();

        if (fillPct > 45 && screenRef.current === 'PLAYING') {
          ctx.fillStyle = '#e0f2fe';
          ctx.font = '800 10px Inter, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('PRESS S TO BIND', centerX, waterTopY - 12);
        }
      };
      drawPool(-185, w.leftKundWater, w.leftKushaDam > 0);
      drawPool(185, w.rightKundWater, w.rightKushaDam > 0);

      // Trimbakeshwar Summit Shrine
      const topY = getMountainSurfaceY(0);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-24, topY - 34, 48, 34);
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(-28, topY - 34);
      ctx.lineTo(0, topY - 68);
      ctx.lineTo(28, topY - 34);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#fef9c3';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(-8, topY - 22, 16, 22);

      // Floating Golden Rudraksha Beads
      for (const r of w.rudrakshas) {
        const ry = getMountainSurfaceY(r.lx) - r.lyOffset + Math.sin(r.bob) * 4;
        ctx.save();
        ctx.translate(r.lx, ry);
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.arc(0, 0, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // Rolling Boulders
      for (const obj of w.slopeObjects) {
        const sy = getMountainSurfaceY(obj.lx);
        ctx.save();
        ctx.translate(obj.lx, sy - obj.r * 0.85);
        ctx.rotate(obj.rot);
        ctx.fillStyle = '#78716c';
        ctx.beginPath();
        ctx.arc(0, 0, obj.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      // Maya Illusion Spirits
      for (const en of w.enemies) {
        const sy = getMountainSurfaceY(en.lx);
        const stompBounce = Math.abs(Math.sin(en.phase)) * 4;
        ctx.save();
        ctx.translate(en.lx, sy - stompBounce);
        ctx.fillStyle = '#7e22ce';
        ctx.beginPath();
        ctx.roundRect(-14, -32, 28, 32, 7);
        ctx.fill();
        ctx.strokeStyle = '#e879f9';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.fillRect(-8, -24, 5, 4);
        ctx.fillRect(3, -24, 5, 4);
        ctx.restore();
      }

      // Devoted Rishi Pilgrims
      for (const pil of w.pilgrims) {
        const sy = getMountainSurfaceY(pil.lx);
        const bobY = Math.abs(Math.sin(pil.bob)) * 3;
        ctx.save();
        ctx.translate(pil.lx, sy - bobY);
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath();
        ctx.roundRect(-6, -20, 12, 16, 4);
        ctx.fill();
        ctx.fillStyle = '#fed7aa';
        ctx.beginPath();
        ctx.arc(0, -25, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(0, -34, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Active Ganga Jalastra Projectiles
      for (const proj of w.projectiles) {
        ctx.save();
        ctx.translate(proj.lx, proj.ly);
        ctx.fillStyle = proj.empowered ? '#fde047' : '#38bdf8';
        ctx.beginPath();
        ctx.ellipse(0, 0, proj.empowered ? 13 : 10, proj.empowered ? 7 : 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // Maharishi Gautama (Player)
      const p = w.player;
      const hasSuryaRobe = ownedUpgradesRef.current.includes('surya_trishul');
      ctx.save();
      ctx.strokeStyle = hasSuryaRobe ? '#fde047' : '#fb923c';
      ctx.lineCap = 'round';
      for (let i = 0; i < p.scarf.length - 1; i++) {
        ctx.lineWidth = Math.max(2, 6.5 - i * 0.9);
        ctx.beginPath();
        ctx.moveTo(p.scarf[i].x, p.scarf[i].y);
        ctx.lineTo(p.scarf[i + 1].x, p.scarf[i + 1].y);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.translate(renderPlayerLx, renderPlayerLy);
      ctx.scale(p.facing * p.squashX, p.squashY);

      if (p.invulnTimer > 0 && Math.floor(w.frameCount / 4) % 2 === 0) {
        ctx.globalAlpha = 0.45;
      }

      if (p.hasShield) {
        ctx.strokeStyle = 'rgba(244, 114, 182, 0.85)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, -22, 28, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (w.feverTimer > 0) {
        const aura = ctx.createRadialGradient(0, -22, 6, 0, -22, 42);
        aura.addColorStop(0, 'rgba(253, 224, 71, 0.7)');
        aura.addColorStop(1, 'rgba(253, 224, 71, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, -22, 42, 0, Math.PI * 2);
        ctx.fill();
      }

      const swing = Math.sin(p.walkPhase) * 5.5;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(-8 + swing * 0.45, -14, 6, 14, 2);
      ctx.roundRect(2 - swing * 0.45, -14, 6, 14, 2);
      ctx.fill();

      ctx.fillStyle = hasSuryaRobe ? '#eab308' : '#f97316';
      ctx.beginPath();
      ctx.roundRect(-10, -32, 20, 20, 5);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Sacred Staff / Trishul
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(11, -40);
      ctx.lineTo(11, 0);
      ctx.stroke();
      if (hasSuryaRobe) {
        // Golden Trishul Prongs
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(8, -42);
        ctx.lineTo(8, -47);
        ctx.moveTo(11, -40);
        ctx.lineTo(11, -49);
        ctx.moveTo(14, -42);
        ctx.lineTo(14, -47);
        ctx.stroke();
      }

      // Gautama's Head, White Beard, Jata Topknot & Tripundra Tilak
      ctx.fillStyle = '#fed7aa';
      ctx.beginPath();
      ctx.arc(0, -39, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.moveTo(-4, -36);
      ctx.lineTo(6, -36);
      ctx.lineTo(2, -26);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.arc(-2, -48, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(4, -41, 2, 3);
      ctx.restore();

      ctx.restore(); // End Parvat rotation

      // Edge Waterfalls
      const leftEdge = localToWorld(-MOUNTAIN_HALF_W + 12, getMountainSurfaceY(-MOUNTAIN_HALF_W + 12), renderAngle);
      const rightEdge = localToWorld(MOUNTAIN_HALF_W - 12, getMountainSurfaceY(MOUNTAIN_HALF_W - 12), renderAngle);
      const drawStream = (pt, streamW) => {
        const grad = ctx.createLinearGradient(pt.x, pt.y, pt.x, H);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.92)');
        grad.addColorStop(0.5, 'rgba(125, 211, 252, 0.78)');
        grad.addColorStop(1, 'rgba(14, 165, 233, 0.55)');
        ctx.fillStyle = grad;
        ctx.fillRect(pt.x - streamW / 2, pt.y, streamW, H - pt.y);
      };
      drawStream(leftEdge, 9 + Math.max(0, -renderAngle * 34) + w.leftKundWater * 0.12);
      drawStream(rightEdge, 9 + Math.max(0, renderAngle * 34) + w.rightKundWater * 0.12);

      // Falling Objects
      for (const obj of w.fallingObjects) {
        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rot);
        if (obj.type === 'boulder') {
          ctx.fillStyle = '#78716c';
          ctx.beginPath();
          ctx.arc(0, 0, obj.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#fb923c';
          ctx.lineWidth = 2.5;
          ctx.stroke();
        } else if (obj.type === 'bell') {
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.moveTo(-12, 10);
          ctx.quadraticCurveTo(-10, -12, 0, -14);
          ctx.quadraticCurveTo(10, -12, 12, 10);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = '#fef9c3';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else if (obj.type === 'lotus') {
          ctx.fillStyle = '#ec4899';
          for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
            ctx.beginPath();
            ctx.ellipse(Math.cos(a) * 7, Math.sin(a) * 7, 8, 4, a, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      for (const sw of w.shockwaves) sw.draw(ctx);
      for (const pt of w.particles) pt.draw(ctx);
      for (const ft of w.floatingTexts) ft.draw(ctx);

      ctx.restore();

      // Sunlit Motes & Kushavarta Kund Foreground Waters
      for (const m of w.sunMotes) {
        const glow = 0.35 + Math.sin(m.phase) * 0.25;
        ctx.fillStyle = `rgba(254, 249, 195, ${glow})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const baseY = H - 36;
      const wGrad = ctx.createLinearGradient(0, baseY, 0, H);
      wGrad.addColorStop(0, 'rgba(56, 189, 248, 0.92)');
      wGrad.addColorStop(0.45, 'rgba(14, 165, 233, 0.96)');
      wGrad.addColorStop(1, 'rgba(2, 132, 199, 1)');
      ctx.fillStyle = wGrad;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 24) {
        const wave = Math.sin((x + w.frameCount * 3.5) * 0.035) * 4;
        ctx.lineTo(x, baseY + wave);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const loop = (now) => {
      const frameTime = Math.min(now - lastTime, 100);
      lastTime = now;
      accumulator += frameTime;
      while (accumulator >= FIXED_DT) {
        updateSimulation();
        accumulator -= FIXED_DT;
      }
      renderFrame(accumulator / FIXED_DT);
      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setupHiDPI);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      audio.stopAmbience();
    };
  }, [bestTimeSec]);

  const handleToggleMute = () => {
    const isMuted = audio.toggleMute();
    setMuted(isMuted);
    if (!isMuted && screen === 'PLAYING') {
      audio.startAmbience(() => screenRef.current === 'PLAYING');
    }
  };

  const handleChooseBoon = (boonId) => {
    setSelectedBoon(boonId);
    worldRef.current.boons[boonId] = true;
    audio.sfxBlessing();
  };

  const bindTouchKey = (keyName) => ({
    onTouchStart: (e) => {
      e.preventDefault();
      keysRef.current[keyName] = true;
    },
    onTouchEnd: (e) => {
      e.preventDefault();
      keysRef.current[keyName] = false;
    },
    onMouseDown: () => {
      keysRef.current[keyName] = true;
    },
    onMouseUp: () => {
      keysRef.current[keyName] = false;
    },
    onMouseLeave: () => {
      keysRef.current[keyName] = false;
    }
  });

  const needlePct = Math.max(4, Math.min(96, 50 + (hud.angleDeg / CRITICAL_ANGLE_DEG) * 46));
  const currentChapter = YATRA_CHAPTERS[stageIdx] || YATRA_CHAPTERS[0];

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-400 via-sky-600 to-sky-950 flex flex-col items-center justify-center p-2 sm:p-4 select-none text-amber-50">
      {/* Top Control Bar */}
      <div className="w-full max-w-5xl flex items-center justify-between mb-2 px-1 gap-1.5 flex-wrap">
        <div className="flex items-center gap-2">
          <span className="text-lg sm:text-xl">🔱</span>
          <div>
            <h1 className="font-serif font-black tracking-wide text-sm sm:text-lg text-amber-200 drop-shadow">
              GODAVARI PARVAT
            </h1>
            <p className="text-[10px] text-sky-100/90 hidden sm:block">
              Legend of Maharishi Gautama &amp; Trimbakeshwar
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Persistent Rudraksha Coin Treasury Badge */}
          <button
            onClick={() => setShowMarketModal(true)}
            className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-950/90 hover:bg-amber-900 border border-amber-300/85 text-amber-200 text-xs font-extrabold flex items-center gap-1.5 shadow-md transition cursor-pointer"
            title="Open Tapovan Ashram Bazaar"
          >
            <span>🟡</span>
            <span className="font-mono">{coinBank}</span>
            <span className="hidden md:inline text-amber-100/90">Beads</span>
            <Store className="w-3.5 h-3.5 text-amber-300 ml-0.5" />
          </button>

          <button
            onClick={() => {
              setStoryPage(0);
              setShowStoryModal(true);
            }}
            className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500/25 hover:bg-amber-500/35 border border-amber-300/80 text-amber-100 text-xs font-bold flex items-center gap-1.5 shadow-md transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-300" />
            <span>Sacred Katha</span>
          </button>

          <div className="hidden lg:flex items-center gap-1.5 bg-sky-950/75 border border-amber-300/50 px-3 py-1.5 rounded-xl text-xs font-semibold shadow-sm">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            <span>Best:</span>
            <span className="font-mono text-amber-300 font-bold">{formatTime(bestTimeSec)}</span>
          </div>

          <button
            onClick={handleToggleMute}
            className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-sky-900/85 hover:bg-sky-800 border border-amber-300/60 text-amber-100 text-xs font-semibold flex items-center gap-1.5 shadow-md transition cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5 text-rose-300" /> : <Volume2 className="w-3.5 h-3.5 text-amber-300" />}
            <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
          </button>

          {screen !== 'START' && (
            <button
              onClick={returnToMenu}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-sky-900/85 hover:bg-sky-800 border border-amber-300/60 text-amber-100 text-xs font-semibold flex items-center gap-1 shadow-md transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Menu</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Viewport Container */}
      <div className="relative w-full max-w-5xl aspect-video max-h-[78vh] rounded-2xl overflow-hidden shadow-2xl ring-2 ring-amber-300/85 bg-sky-200">
        <canvas ref={canvasRef} className="block w-full h-full" />

        {/* ACTIVE GAMEPLAY HUD */}
        {screen === 'PLAYING' && (
          <div className="absolute top-0 left-0 right-0 p-2 sm:p-3.5 flex items-start justify-between gap-2 pointer-events-none">
            {/* Left: Hearts, Shield & Chapter Progress */}
            <div className="flex flex-col gap-1.5 w-44 sm:w-64 bg-sky-950/82 border border-amber-300/65 px-3 py-2 rounded-2xl backdrop-blur-md shadow-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 flex-wrap">
                  {Array.from({ length: hud.maxHearts }).map((_, idx) => (
                    <Heart
                      key={idx}
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                        idx < hud.hearts ? 'text-rose-400 fill-rose-400' : 'text-sky-800'
                      }`}
                    />
                  ))}
                </div>
                {hud.hasShield && (
                  <span className="flex items-center gap-1 text-[9px] font-bold text-pink-200 bg-pink-500/25 border border-pink-300/60 px-1.5 py-0.5 rounded-full">
                    <Shield className="w-2.5 h-2.5" /> Shield
                  </span>
                )}
              </div>

              <div>
                <div className="flex justify-between items-center text-[10px] font-bold mb-0.5">
                  <span className="text-amber-200">MOUNTAIN BALANCE</span>
                  <span className="text-emerald-300 font-mono">{hud.stability}%</span>
                </div>
                <div className="w-full h-2 bg-sky-900 rounded-full overflow-hidden border border-sky-700">
                  <div
                    className="h-full bg-gradient-to-r from-rose-400 via-amber-300 to-emerald-400 transition-all duration-150"
                    style={{ width: `${hud.stability}%` }}
                  />
                </div>
              </div>

              {mode === 'CAMPAIGN' && (
                <div>
                  <div className="flex justify-between items-center text-[9px] text-cyan-200 font-bold mb-0.5">
                    <span>Chapter {stageIdx + 1}/5</span>
                    <span>{hud.stagePct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-sky-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-300 to-amber-300 transition-all duration-150"
                      style={{ width: `${hud.stagePct}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-[9px] font-bold pt-0.5">
                <span className={hud.dashReady ? 'text-cyan-200 flex items-center gap-0.5' : 'text-sky-400/70'}>
                  <Zap className="w-2.5 h-2.5" /> {hud.dashReady ? 'DASH READY' : 'CHARGING'}
                </span>
                <span className="text-yellow-300 font-mono">🟡 +{hud.runCoins}</span>
              </div>
            </div>

            {/* Center: Clear Tilt Meter & Tapasya Overdrive Bar */}
            <div className="flex flex-col items-center bg-sky-950/82 border-2 border-amber-300/75 px-3 py-2 rounded-2xl backdrop-blur-md shadow-xl min-w-[165px] sm:min-w-[235px]">
              <div className="flex items-center justify-between w-full text-[9px] sm:text-[10px] font-bold tracking-wider uppercase mb-1">
                <span className="text-cyan-200">◀ LEFT</span>
                <span className="font-mono text-amber-200">
                  {hud.angleDeg >= 0 ? '+' : ''}
                  {hud.angleDeg.toFixed(0)}°
                </span>
                <span className="text-amber-200">RIGHT ▶</span>
              </div>

              <div className="relative w-full h-3 bg-sky-900 rounded-full overflow-hidden border border-amber-300/50 flex items-center">
                <div className="absolute left-0 top-0 bottom-0 w-[16%] bg-rose-500/55" />
                <div className="absolute right-0 top-0 bottom-0 w-[16%] bg-rose-500/55" />
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[26%] bg-emerald-400/35 border-x border-emerald-300/80" />
                <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white z-10" />
                <div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-sky-950 shadow-md z-20 transition-transform duration-75"
                  style={{
                    left: `${needlePct}%`,
                    backgroundColor:
                      hud.statusLevel === 'zen' ? '#4ade80' : hud.statusLevel === 'warn' ? '#fbbf24' : '#f87171'
                  }}
                />
              </div>

              <div className="flex items-center justify-between w-full mt-1">
                <span
                  className={`text-[9px] sm:text-[10px] font-extrabold tracking-wide ${
                    hud.statusLevel === 'zen'
                      ? 'text-emerald-300'
                      : hud.statusLevel === 'warn'
                        ? 'text-amber-300'
                        : 'text-rose-300 animate-pulse'
                  }`}
                >
                  {hud.statusText}
                </span>
                <span className="text-[9px] font-mono font-bold text-amber-200 bg-amber-400/25 px-1.5 py-0.5 rounded">
                  {hud.combo}x
                </span>
              </div>

              <div className="w-full mt-1.5 flex items-center gap-1.5">
                <Flame className={`w-3 h-3 shrink-0 ${hud.feverActive ? 'text-amber-300 animate-bounce' : 'text-orange-300'}`} />
                <div className="flex-1 h-1.5 bg-sky-900 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-150 ${
                      hud.feverActive ? 'bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400' : 'bg-orange-400'
                    }`}
                    style={{ width: `${hud.feverPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Right: Punya Score & Timer */}
            <div className="flex flex-col items-end bg-sky-950/82 border border-amber-300/65 px-3 py-2 rounded-2xl backdrop-blur-md shadow-lg">
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] uppercase text-amber-100/80 font-bold">Time</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-cyan-200">{formatTime(hud.elapsedSec)}</span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] uppercase text-amber-100/80 font-bold">Punya</span>
                <span className="font-mono font-bold text-xs sm:text-sm text-amber-300">{String(hud.score).padStart(5, '0')}</span>
              </div>
            </div>
          </div>
        )}

        {/* CHAPTER BANNER */}
        {banner && (
          <div className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 text-center z-10 animate-fade-in">
            <div className="bg-sky-950/90 border-2 border-amber-300/85 px-5 py-2 rounded-2xl shadow-2xl backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.22em] text-cyan-200 font-bold">{banner.sub}</p>
              <h2 className="font-serif text-base sm:text-xl font-black text-amber-300 mt-0.5">{banner.title}</h2>
            </div>
          </div>
        )}

        {/* START SCREEN */}
        {screen === 'START' && (
          <div className="absolute inset-0 bg-gradient-to-b from-sky-900/55 via-sky-950/65 to-amber-950/75 backdrop-blur-sm flex flex-col items-center justify-center p-3 sm:p-5 text-center z-20 overflow-y-auto">
            <div className="max-w-2xl w-full bg-gradient-to-b from-sky-950/92 to-teal-950/94 border-2 border-amber-300/85 rounded-3xl p-4 sm:p-6 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/60 text-amber-200 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-1.5">
                <span>🔱</span> Trimbakeshwar &amp; Brahmagiri Legend <span>🌊</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-orange-400 leading-tight">
                GODAVARI PARVAT
              </h2>
              <p className="text-xs sm:text-sm text-amber-50/95 leading-relaxed mt-2 mb-3.5 max-w-xl mx-auto">
                Play as <strong className="text-amber-300">Maharishi Gautama</strong> atop Brahmagiri Mountain! Walk to the{' '}
                <strong className="text-emerald-300">high side</strong> to keep the peak steady as Lord Shiva releases{' '}
                <strong className="text-cyan-200">Goddess Ganga</strong>, collect <strong className="text-yellow-300">🟡 Rudraksha Beads</strong>{' '}
                to unlock blessings in the <strong className="text-amber-200">Ashram Bazaar</strong>, and dispel Maya spirits!
              </p>

              {/* Simple 3-Step Visual Guide */}
              <div className="grid grid-cols-3 gap-2 bg-sky-900/70 border border-amber-300/45 rounded-2xl p-2.5 mb-4 text-center">
                <div className="flex flex-col items-center p-1">
                  <span className="text-lg mb-0.5">⚖️</span>
                  <span className="text-[11px] font-bold text-amber-200">1. Walk to Balance</span>
                  <span className="text-[10px] text-sky-100/90">Use ◀ / ▶ or A / D to stand on the high side</span>
                </div>
                <div className="flex flex-col items-center p-1 border-l border-sky-700/70">
                  <span className="text-lg mb-0.5">🌊</span>
                  <span className="text-[11px] font-bold text-cyan-200">2. Blast &amp; Dash</span>
                  <span className="text-[10px] text-sky-100/90">Press X to shoot water • Shift to dash</span>
                </div>
                <div className="flex flex-col items-center p-1 border-l border-sky-700/70">
                  <span className="text-lg mb-0.5">🌾</span>
                  <span className="text-[11px] font-bold text-emerald-300">3. Kusha Stomp</span>
                  <span className="text-[10px] text-sky-100/90">Press ▼ / S to bind water pools &amp; clear rocks</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <button
                  onClick={() => openChapterIntro(0)}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 hover:brightness-105 text-amber-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider border-2 border-amber-100 shadow-lg transition cursor-pointer w-full sm:w-auto"
                >
                  🏔️ Start Story Yatra
                </button>
                <button
                  onClick={() => beginGameplay('ENDLESS', 0, false)}
                  className="px-5 py-3 rounded-2xl bg-gradient-to-b from-sky-300 to-sky-500 hover:brightness-105 text-sky-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider border-2 border-sky-100 shadow-lg transition cursor-pointer w-full sm:w-auto"
                >
                  ♾️ Endless Survival
                </button>
                <button
                  onClick={() => setShowMarketModal(true)}
                  className="px-4 py-3 rounded-2xl bg-amber-950/90 hover:bg-amber-900 text-amber-200 font-bold text-xs sm:text-sm border border-amber-300/75 shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5 w-full sm:w-auto"
                >
                  <Store className="w-4 h-4 text-amber-300" />
                  <span>Bazaar (🟡 {coinBank})</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CHAPTER PROLOGUE STORY CARD */}
        {screen === 'STORY_INTRO' && (
          <div className="absolute inset-0 bg-sky-950/78 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center z-20">
            <div className="max-w-lg w-full bg-gradient-to-b from-sky-950/95 to-amber-950/95 border-2 border-amber-300/85 rounded-3xl p-5 sm:p-7 shadow-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/50 text-amber-200 text-[10px] font-bold uppercase tracking-widest mb-2">
                <BookOpen className="w-3 h-3" /> Chapter {currentChapter.id} of 5
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-black text-amber-300 mb-3">{currentChapter.title}</h2>
              <p className="text-xs sm:text-sm text-amber-50/95 leading-relaxed bg-sky-900/65 border border-amber-300/35 rounded-2xl p-4 mb-4">
                {currentChapter.loreIntro}
              </p>
              <div className="text-xs font-bold text-cyan-200 mb-5">🎯 Goal: {currentChapter.goalLabel}</div>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => setShowMarketModal(true)}
                  className="px-4 py-3.5 rounded-2xl bg-amber-950/90 hover:bg-amber-900 text-amber-200 font-bold text-xs uppercase tracking-wider border border-amber-300/75 shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Store className="w-4 h-4 text-amber-300" />
                  <span>Bazaar (🟡 {coinBank})</span>
                </button>
                <button
                  onClick={() => beginGameplay('CAMPAIGN', stageIdx, stageIdx > 0)}
                  className="flex-1 py-3.5 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 hover:brightness-105 text-amber-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider border-2 border-amber-100 shadow-lg transition cursor-pointer"
                >
                  ▶ Begin Chapter {currentChapter.id}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CHAPTER COMPLETE & SHIVA BOON SELECTION */}
        {screen === 'STAGECLEAR' && stageClearData && (
          <div className="absolute inset-0 bg-sky-950/78 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center z-20 overflow-y-auto">
            <div className="max-w-lg w-full bg-gradient-to-b from-sky-950/95 to-emerald-950/95 border-2 border-emerald-300/80 rounded-3xl p-5 sm:p-6 shadow-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/50 text-emerald-200 text-[10px] font-bold uppercase tracking-widest mb-1">
                ✨ Sacred Balance Maintained ✨
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-black text-amber-300 mb-3">
                {stageClearData.chapterTitle.toUpperCase()} COMPLETE!
              </h2>

              <div className="grid grid-cols-3 gap-2 bg-sky-900/75 rounded-2xl p-3 mb-4 border border-emerald-300/35">
                <div>
                  <div className="text-[9px] uppercase text-sky-200 font-bold">Time Balanced</div>
                  <div className="font-mono font-bold text-sm text-emerald-300 mt-0.5">{stageClearData.zenPct}%</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-sky-200 font-bold">Beads Banked</div>
                  <div className="font-mono font-bold text-sm text-yellow-200 mt-0.5">🟡 +{stageClearData.earnedCoins}</div>
                </div>
                <div>
                  <div className="text-[9px] uppercase text-sky-200 font-bold">Total Punya</div>
                  <div className="font-mono font-bold text-sm text-amber-300 mt-0.5">{stageClearData.score}</div>
                </div>
              </div>

              {stageClearData.isCampaign && (
                <div className="mb-4 text-left">
                  <div className="text-[11px] uppercase tracking-wider font-extrabold text-amber-300 mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Choose a Sacred Boon from Lord Shiva
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {BOONS.map((b) => {
                      const active = selectedBoon === b.id;
                      return (
                        <button
                          key={b.id}
                          onClick={() => handleChooseBoon(b.id)}
                          className={`p-2.5 rounded-2xl border text-left transition cursor-pointer ${
                            active
                              ? 'bg-emerald-800/90 border-emerald-300 shadow-lg scale-[1.02]'
                              : 'bg-sky-900/75 border-sky-700 hover:border-amber-300/70'
                          }`}
                        >
                          <div className="text-lg mb-0.5">{b.icon}</div>
                          <div className="text-xs font-bold text-amber-200">{b.title}</div>
                          <div className="text-[10px] text-amber-50/80 leading-snug mt-0.5">{b.desc}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => setShowMarketModal(true)}
                  className="px-4 py-3.5 rounded-2xl bg-amber-950/90 hover:bg-amber-900 text-amber-200 font-bold text-xs uppercase tracking-wider border border-amber-300/75 shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Store className="w-4 h-4 text-amber-300" />
                  <span>Bazaar (🟡 {coinBank})</span>
                </button>
                <button
                  onClick={() => {
                    if (stageIdx + 1 < YATRA_CHAPTERS.length) {
                      openChapterIntro(stageIdx + 1);
                    } else {
                      beginGameplay('ENDLESS', 0, true);
                    }
                  }}
                  className="flex-1 py-3.5 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 hover:brightness-105 text-amber-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider border-2 border-amber-100 shadow-lg transition cursor-pointer"
                >
                  {stageIdx + 1 < YATRA_CHAPTERS.length
                    ? `▶ Continue to Chapter ${stageIdx + 2}`
                    : '♾️ Enter Endless Yatra'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* GAME OVER SCREEN */}
        {screen === 'GAMEOVER' && gameOverData && (
          <div className="absolute inset-0 bg-sky-950/78 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center z-20">
            <div className="max-w-md w-full bg-gradient-to-b from-sky-950/95 to-amber-950/95 border-2 border-amber-300/80 rounded-3xl p-6 sm:p-7 shadow-2xl">
              <div className="text-4xl mb-2">🌊🏔️</div>
              <h2 className="font-serif text-2xl sm:text-3xl font-black text-amber-200 tracking-wide">
                EQUILIBRIUM LOST
              </h2>
              <p className="text-xs sm:text-sm text-amber-50/90 mt-1.5 mb-4">{gameOverData.reason}</p>

              <div className="bg-sky-900/75 rounded-2xl p-4 mb-5 border border-amber-300/40 grid grid-cols-3 gap-2">
                <div>
                  <div className="text-[10px] uppercase text-sky-200 font-bold">Survived</div>
                  <div className="font-mono font-bold text-sm text-cyan-200 mt-1">{gameOverData.survived}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-sky-200 font-bold">Beads Earned</div>
                  <div className="font-mono font-bold text-sm text-yellow-200 mt-1">🟡 +{gameOverData.earnedCoins}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-sky-200 font-bold">Punya</div>
                  <div className="font-mono font-bold text-sm text-amber-300 mt-1">{gameOverData.score}</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => setShowMarketModal(true)}
                  className="px-4 py-3.5 rounded-2xl bg-amber-950/90 hover:bg-amber-900 text-amber-200 font-bold text-xs uppercase tracking-wider border border-amber-300/75 shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Store className="w-4 h-4 text-amber-300" />
                  <span>Bazaar (🟡 {coinBank})</span>
                </button>
                <button
                  onClick={() => beginGameplay(mode, stageIdx, false)}
                  className="flex-1 py-3.5 rounded-2xl bg-gradient-to-b from-amber-300 to-amber-500 hover:brightness-105 text-amber-950 font-extrabold text-xs sm:text-sm uppercase tracking-wider border-2 border-amber-100 shadow-lg transition cursor-pointer"
                >
                  ↻ Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAPOVAN ASHRAM BAZAAR (MARKETPLACE MODAL) */}
        {showMarketModal && (
          <div className="absolute inset-0 bg-sky-950/88 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 z-30">
            <div className="max-w-2xl w-full bg-gradient-to-b from-amber-950 via-stone-900 to-sky-950 border-2 border-amber-300 rounded-3xl p-4 sm:p-6 shadow-2xl text-left flex flex-col max-h-[92%]">
              <div className="flex items-center justify-between border-b border-amber-300/30 pb-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-amber-400/20 border border-amber-300/60">
                    <Store className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-black text-amber-200">
                      Tapovan Ashram Bazaar
                    </h3>
                    <p className="text-[11px] text-amber-100/80">
                      Exchange collected Rudraksha Beads for permanent sacred blessings
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300 text-amber-200 font-mono font-bold text-xs sm:text-sm">
                    🟡 {coinBank} Beads
                  </div>
                  <button
                    onClick={() => setShowMarketModal(false)}
                    className="p-1.5 rounded-xl bg-sky-900 hover:bg-sky-800 text-amber-200 border border-amber-300/40 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 overflow-y-auto pr-1">
                {MARKETPLACE_ITEMS.map((item) => {
                  const isOwned = ownedUpgrades.includes(item.id);
                  const canAfford = coinBank >= item.cost;
                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-2xl border flex flex-col justify-between transition ${
                        isOwned
                          ? 'bg-emerald-950/75 border-emerald-400/75'
                          : 'bg-sky-950/80 border-amber-300/40'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{item.icon}</span>
                            <div>
                              <h4 className="font-bold text-sm text-amber-200">{item.name}</h4>
                              <span className="text-[10px] font-bold text-cyan-200">{item.tagline}</span>
                            </div>
                          </div>
                          <span className="text-[9px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-300/40">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-amber-50/85 leading-relaxed mb-3">{item.desc}</p>
                      </div>

                      {isOwned ? (
                        <div className="w-full py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/60 text-emerald-200 text-xs font-extrabold flex items-center justify-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" /> Blessing Unlocked
                        </div>
                      ) : (
                        <button
                          disabled={!canAfford}
                          onClick={() => handleBuyUpgrade(item)}
                          className={`w-full py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition flex items-center justify-center gap-1.5 ${
                            canAfford
                              ? 'bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 border border-amber-100 hover:brightness-105 shadow cursor-pointer'
                              : 'bg-slate-800/80 text-slate-400 border border-slate-700 cursor-not-allowed'
                          }`}
                        >
                          <span>Offer 🟡 {item.cost} Beads</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SACRED LEGEND (KATHA) STORY CODEX MODAL */}
        {showStoryModal && (
          <div className="absolute inset-0 bg-sky-950/88 backdrop-blur-md flex items-center justify-center p-4 z-30">
            <div className="max-w-xl w-full bg-gradient-to-b from-amber-950 via-sky-950 to-sky-900 border-2 border-amber-300 rounded-3xl p-5 sm:p-7 shadow-2xl text-left">
              <div className="flex items-center justify-between border-b border-amber-300/30 pb-3 mb-4">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-xs uppercase tracking-widest">
                  <BookOpen className="w-4 h-4" />
                  <span>The Sacred Legend of Godavari</span>
                </div>
                <button
                  onClick={() => setShowStoryModal(false)}
                  className="p-1.5 rounded-xl bg-sky-900 hover:bg-sky-800 text-amber-200 border border-amber-300/40 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-[11px] font-bold text-cyan-300 uppercase tracking-wider mb-1">
                {STORY_SCROLLS[storyPage].part}
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-black text-amber-200 mb-3">
                {STORY_SCROLLS[storyPage].title}
              </h3>
              <p className="text-xs sm:text-sm text-amber-50/95 leading-relaxed bg-sky-950/70 border border-amber-300/30 rounded-2xl p-4 min-h-[135px]">
                {STORY_SCROLLS[storyPage].text}
              </p>

              <div className="flex items-center justify-between mt-5">
                <button
                  disabled={storyPage === 0}
                  onClick={() => setStoryPage((p) => Math.max(0, p - 1))}
                  className="px-3.5 py-2 rounded-xl bg-sky-900 disabled:opacity-40 hover:bg-sky-800 border border-amber-300/50 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>

                <div className="flex items-center gap-1.5">
                  {STORY_SCROLLS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setStoryPage(i)}
                      className={`w-2.5 h-2.5 rounded-full transition cursor-pointer ${
                        i === storyPage ? 'bg-amber-300 scale-125' : 'bg-sky-700'
                      }`}
                    />
                  ))}
                </div>

                {storyPage < STORY_SCROLLS.length - 1 ? (
                  <button
                    onClick={() => setStoryPage((p) => Math.min(STORY_SCROLLS.length - 1, p + 1))}
                    className="px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-extrabold flex items-center gap-1 cursor-pointer"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setShowStoryModal(false)}
                    className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 text-xs font-extrabold cursor-pointer"
                  >
                    Close Scroll
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* MOBILE / TOUCH ON-SCREEN CONTROLS */}
        {screen === 'PLAYING' && (
          <div className="md:hidden absolute bottom-3 left-3 right-3 flex items-end justify-between pointer-events-none z-10">
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                {...bindTouchKey('left')}
                className="w-12 h-12 rounded-full bg-sky-900/85 border-2 border-amber-300 text-amber-100 text-lg font-bold shadow-lg active:scale-90"
              >
                ◀
              </button>
              <button
                {...bindTouchKey('right')}
                className="w-12 h-12 rounded-full bg-sky-900/85 border-2 border-amber-300 text-amber-100 text-lg font-bold shadow-lg active:scale-90"
              >
                ▶
              </button>
              <button
                {...bindTouchKey('dash')}
                className="w-11 h-11 rounded-full bg-sky-900/85 border-2 border-cyan-300 text-cyan-100 text-base font-bold shadow-lg active:scale-90"
              >
                💨
              </button>
            </div>
            <div className="flex items-center gap-2 pointer-events-auto">
              <button
                {...bindTouchKey('shoot')}
                className="w-11 h-11 rounded-full bg-sky-900/85 border-2 border-sky-300 text-sky-100 text-base font-bold shadow-lg active:scale-90"
              >
                🌊
              </button>
              <button
                {...bindTouchKey('down')}
                className="w-11 h-11 rounded-full bg-sky-900/85 border-2 border-emerald-300 text-emerald-100 text-base font-bold shadow-lg active:scale-90"
              >
                ⬇️
              </button>
              <button
                {...bindTouchKey('up')}
                className="w-12 h-12 rounded-full bg-sky-900/85 border-2 border-amber-300 text-amber-100 text-lg font-bold shadow-lg active:scale-90"
              >
                ▲
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer Quick Controls Legend */}
      <div className="mt-2.5 text-[11px] sm:text-xs text-amber-100 font-medium flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center drop-shadow">
        <span>
          <strong className="text-amber-300">Walk:</strong> ◀ / ▶ or A / D
        </span>
        <span>
          <strong className="text-cyan-200">Water Blast:</strong> X / Enter
        </span>
        <span>
          <strong className="text-cyan-200">Super Dash:</strong> Shift / Z
        </span>
        <span>
          <strong className="text-amber-300">Jump:</strong> ▲ / Space
        </span>
        <span>
          <strong className="text-emerald-300">Kusha Stomp:</strong> ▼ / S
        </span>
      </div>
    </div>
  );
}