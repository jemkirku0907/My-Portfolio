"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Gamepad2, RotateCcw, Shield, Swords, Users, Volume2, VolumeX, Zap } from "lucide-react";

type FighterId = "Jeo" | "Ninja" | "Baller" | "Warrior" | "Mage" | "Gunner" | "Disciple";
type GameMode = "1p" | "2p";
type CpuDifficulty = "Easy" | "Normal" | "Hard" | "Expert";
type AnimState = "idle" | "walk" | "jump" | "attack" | "special" | "block" | "hit" | "ko";
type ProjectileKind = "bullet" | "fireball" | "shadow" | "basketball";

type FighterDef = {
  id: FighterId;
  name: string;
  title: string;
  style: string;
  maxHp: number;
  attackPower: number;
  defensePower: number;
  specialName: string;
  isRanged: boolean;
  projectileKind?: ProjectileKind;
  hasAmmo?: boolean;
  accentColor: string;
  portrait: string;
  cutin: string;
  spritesDir: string;
  soundSwing: string;
  soundHit: string;
  soundSpecial: string;
  frames: Record<AnimState, number>;
};

const FIGHTERS: Record<FighterId, FighterDef> = {
  Jeo: {
    id: "Jeo",
    name: "Jeo",
    title: "Blood Talon",
    style: "Taekwondo",
    maxHp: 100,
    attackPower: 14,
    defensePower: 6,
    specialName: "BLOOD TALON FLURRY",
    isRanged: false,
    accentColor: "#ef4444",
    portrait: "/game/street-fighter/Sprites/Jeo/portrait.png",
    cutin: "/game/street-fighter/Sprites/Jeo/cutin.png",
    spritesDir: "/game/street-fighter/Sprites/Jeo",
    soundSwing: "/game/street-fighter/Sounds/basic_swing_martial.wav",
    soundHit: "/game/street-fighter/Sounds/basic_hit_splash.wav",
    soundSpecial: "/game/street-fighter/Sounds/Special/Ninja.wav",
    frames: { idle: 4, walk: 4, jump: 1, attack: 4, special: 6, block: 2, hit: 1, ko: 2 }
  },
  Ninja: {
    id: "Ninja",
    name: "Ryu",
    title: "Shadow Striker",
    style: "Ninjutsu",
    maxHp: 100,
    attackPower: 15,
    defensePower: 5,
    specialName: "IZUNA DROP",
    isRanged: false,
    accentColor: "#3b82f6",
    portrait: "/game/street-fighter/Sprites/Ninja/portrait.png",
    cutin: "/game/street-fighter/Sprites/Ninja/cutin.png",
    spritesDir: "/game/street-fighter/Sprites/Ninja",
    soundSwing: "/game/street-fighter/Sounds/basic_swing_sword.wav",
    soundHit: "/game/street-fighter/Sounds/basic_hit_sword.wav",
    soundSpecial: "/game/street-fighter/Sounds/Special/Ninja.wav",
    frames: { idle: 4, walk: 4, jump: 1, attack: 4, special: 6, block: 2, hit: 1, ko: 2 }
  },
  Baller: {
    id: "Baller",
    name: "Rene",
    title: "Street Baller",
    style: "Street Dunk",
    maxHp: 100,
    attackPower: 13,
    defensePower: 5,
    specialName: "MAMA DUNK",
    isRanged: true,
    projectileKind: "basketball",
    accentColor: "#f97316",
    portrait: "/game/street-fighter/Sprites/Baller/portrait.png",
    cutin: "/game/street-fighter/Sprites/Baller/cutin.png",
    spritesDir: "/game/street-fighter/Sprites/Baller",
    soundSwing: "/game/street-fighter/Sounds/basic_swing_martial.wav",
    soundHit: "/game/street-fighter/Sounds/basic_hit_splash.wav",
    soundSpecial: "/game/street-fighter/Sounds/Special/Baller.wav",
    frames: { idle: 4, walk: 4, jump: 1, attack: 4, special: 6, block: 2, hit: 1, ko: 2 }
  },
  Warrior: {
    id: "Warrior",
    name: "Fumiko",
    title: "Blade Master",
    style: "Kenjutsu",
    maxHp: 105,
    attackPower: 14,
    defensePower: 8,
    specialName: "DRAGON BLADE CRASH",
    isRanged: false,
    accentColor: "#eab308",
    portrait: "/game/street-fighter/Sprites/Warrior/cutin.png",
    cutin: "/game/street-fighter/Sprites/Warrior/cutin.png",
    spritesDir: "/game/street-fighter/Sprites/Warrior",
    soundSwing: "/game/street-fighter/Sounds/basic_swing_sword.wav",
    soundHit: "/game/street-fighter/Sounds/basic_hit_sword.wav",
    soundSpecial: "/game/street-fighter/Sounds/Special/Warrior.wav",
    frames: { idle: 8, walk: 8, jump: 1, attack: 8, special: 8, block: 8, hit: 8, ko: 8 }
  },
  Mage: {
    id: "Mage",
    name: "Elena",
    title: "Pyro Mancer",
    style: "Sorcery",
    maxHp: 90,
    attackPower: 11,
    defensePower: 4,
    specialName: "INFERNO METEOR",
    isRanged: true,
    projectileKind: "fireball",
    accentColor: "#f43f5e",
    portrait: "/game/street-fighter/Sprites/Mage/cutin.png",
    cutin: "/game/street-fighter/Sprites/Mage/cutin.png",
    spritesDir: "/game/street-fighter/Sprites/Mage",
    soundSwing: "/game/street-fighter/Sounds/mage_cast.wav",
    soundHit: "/game/street-fighter/Sounds/mage_hit.wav",
    soundSpecial: "/game/street-fighter/Sounds/Special/Mage.wav",
    frames: { idle: 8, walk: 8, jump: 1, attack: 8, special: 8, block: 1, hit: 1, ko: 1 }
  },
  Gunner: {
    id: "Gunner",
    name: "Gunner",
    title: "Quickdraw",
    style: "Gunslinger",
    maxHp: 75,
    attackPower: 14,
    defensePower: 3,
    specialName: "BULLET STORM",
    isRanged: true,
    projectileKind: "bullet",
    hasAmmo: true,
    accentColor: "#f59e0b",
    portrait: "/game/street-fighter/Sprites/Gunner/cutin.png",
    cutin: "/game/street-fighter/Sprites/Gunner/cutin.png",
    spritesDir: "/game/street-fighter/Sprites/Gunner",
    soundSwing: "/game/street-fighter/Sounds/gunner_shoot.wav",
    soundHit: "/game/street-fighter/Sounds/gunner_hit.wav",
    soundSpecial: "/game/street-fighter/Sounds/Special/Gunner.wav",
    frames: { idle: 4, walk: 4, jump: 1, attack: 4, special: 4, block: 4, hit: 1, ko: 1 }
  },
  Disciple: {
    id: "Disciple",
    name: "Disciple",
    title: "Dark Summoner",
    style: "Shadow Arts",
    maxHp: 95,
    attackPower: 12,
    defensePower: 6,
    specialName: "DEMONIC SHADOW SLAM",
    isRanged: true,
    projectileKind: "shadow",
    accentColor: "#a855f7",
    portrait: "/game/street-fighter/Sprites/Disciple/cutin.png",
    cutin: "/game/street-fighter/Sprites/Disciple/cutin.png",
    spritesDir: "/game/street-fighter/Sprites/Disciple",
    soundSwing: "/game/street-fighter/Sounds/disciple_swing.wav",
    soundHit: "/game/street-fighter/Sounds/disciple_hit.wav",
    soundSpecial: "/game/street-fighter/Sounds/Special/Disciple.wav",
    frames: { idle: 4, walk: 4, jump: 1, attack: 4, special: 4, block: 1, hit: 1, ko: 4 }
  }
};

const FIGHTER_LIST = Object.values(FIGHTERS);

const STAGES = [
  { name: "Chinatown Market", src: "/game/street-fighter/Sprites/Stages/chinatown.png", groundYRatio: 0.89 },
  { name: "Urban Rooftop", src: "/game/street-fighter/Sprites/Stages/rooftop.png", groundYRatio: 0.87 },
  { name: "Capcom Stadium", src: "/game/street-fighter/Sprites/Stages/stadium.jpg", groundYRatio: 0.88 }
];

const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 450;
const TARGET_FIGHTER_H = 148;
const STAGE_MARGIN = 52;
const MIN_FIGHTER_GAP = 66;
const MOVE_SPEED = 270; // px / s
const JUMP_VY = -640; // px / s
const GRAVITY = 1850; // px / s^2
const BASIC_REACH = 140;
const SPECIAL_REACH = 185;
const RANGED_MAX_DIST = 540;
const BASIC_COOLDOWN_MS = 480;
const SPECIAL_COOLDOWN_MS = 900;
const RELOAD_MS = 950;
const RAGE_MAX = 100;
const RAGE_GAIN_HIT = 22;
const RAGE_GAIN_HURT = 10;
const FRAME_DURATION_MS = 105;

interface FighterState {
  slot: 1 | 2;
  def: FighterDef;
  x: number;
  y: number;
  vx: number;
  vy: number;
  isGrounded: boolean;
  facing: 1 | -1;
  anim: AnimState;
  frameIndex: number;
  frameTimer: number;
  hp: number;
  maxHp: number;
  lagHp: number;
  rage: number;
  ammo: number;
  maxAmmo: number;
  reloadTimerMs: number;
  isBlocking: boolean;
  attackCooldownMs: number;
  animLockMs: number;
  hitFlashMs: number;
  lungeX: number;
}

interface Projectile {
  id: number;
  ownerSlot: 1 | 2;
  kind: ProjectileKind;
  x: number;
  y: number;
  vx: number;
  traveled: number;
  maxDist: number;
  damage: number;
  isSpecial: boolean;
  radius: number;
  color: string;
  done: boolean;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

interface ImpactParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
}

interface PendingHit {
  delayMs: number;
  attackerSlot: 1 | 2;
  damage: number;
  isSpecial: boolean;
  knockback: number;
}

interface CutInOverlay {
  fighter: FighterDef;
  slot: 1 | 2;
  timerMs: number;
  durationMs: number;
}

function getSpecialHits(def: FighterDef): number[] {
  switch (def.id) {
    case "Warrior":
      return [def.attackPower * 2 + 8]; // 36
    case "Mage":
      return [def.attackPower * 3 + 5]; // 38
    case "Ninja": {
      const h = Math.floor(def.attackPower / 2) + 2; // 9 x 4 = 36
      return [h, h, h, h];
    }
    case "Disciple":
      return [def.attackPower + 3, def.attackPower + 3, def.attackPower + 3]; // 15 x 3
    case "Baller":
      return [def.attackPower + 2, def.attackPower + 5, def.attackPower * 2 + 6]; // 15, 18, 32
    case "Jeo":
      return [def.attackPower + 2, def.attackPower + 3, def.attackPower + 5, def.attackPower * 2 + 4]; // 16, 17, 19, 32
    case "Gunner":
      return [Math.max(6, Math.round((def.attackPower * 2.4) / 4))];
  }
}

export function StreetFighterGame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [selectedP1, setSelectedP1] = useState<FighterId>("Jeo");
  const [selectedP2, setSelectedP2] = useState<FighterId>("Baller");
  const [stageIndex, setStageIndex] = useState(0);
  const [gameMode, setGameMode] = useState<GameMode>("1p");
  const [difficulty, setDifficulty] = useState<CpuDifficulty>("Normal");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [matchWinner, setMatchWinner] = useState<string | null>(null);
  const [gameKey, setGameKey] = useState(0);

  const soundEnabledRef = useRef(soundEnabled);
  soundEnabledRef.current = soundEnabled;

  const soundCache = useRef<Record<string, HTMLAudioElement>>({});
  const playSound = useCallback((src: string, volume = 0.55) => {
    if (!soundEnabledRef.current || !src) return;
    try {
      let audio = soundCache.current[src];
      if (!audio) {
        audio = new Audio(src);
        soundCache.current[src] = audio;
      }
      audio.currentTime = 0;
      audio.volume = Math.min(1, Math.max(0, volume));
      audio.play().catch(() => {});
    } catch {
      // Ignore autoplay blocks
    }
  }, []);

  const imageCache = useRef<Record<string, HTMLImageElement>>({});
  const getImage = useCallback((src: string): HTMLImageElement | null => {
    if (!src) return null;
    let img = imageCache.current[src];
    if (!img) {
      img = new window.Image();
      img.src = src;
      imageCache.current[src] = img;
    }
    return img.complete && img.naturalWidth > 0 ? img : null;
  }, []);

  const keysDown = useRef<Record<string, boolean>>({});
  const actionQueue = useRef<Array<{ slot: 1 | 2; action: "basic" | "special" | "reload" | "jump" }>>([]);

  const resetMatch = useCallback(() => {
    setMatchWinner(null);
    actionQueue.current = [];
    setGameKey((k) => k + 1);
  }, []);

  const triggerVirtualKey = (code: string, pressed: boolean) => {
    keysDown.current[code] = pressed;
    if (pressed) {
      if (code === "KeyF") actionQueue.current.push({ slot: 1, action: "basic" });
      if (code === "KeyG") actionQueue.current.push({ slot: 1, action: "special" });
      if (code === "KeyR") actionQueue.current.push({ slot: 1, action: "reload" });
      if (code === "KeyW") actionQueue.current.push({ slot: 1, action: "jump" });
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (
        [
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Space",
          "KeyW",
          "KeyA",
          "KeyS",
          "KeyD",
          "KeyF",
          "KeyG",
          "KeyR",
          "KeyK",
          "KeyL",
          "KeyP"
        ].includes(e.code)
      ) {
        e.preventDefault();
      }

      const wasDown = keysDown.current[e.code];
      keysDown.current[e.code] = true;

      if (!wasDown) {
        if (e.code === "KeyF") actionQueue.current.push({ slot: 1, action: "basic" });
        if (e.code === "KeyG") actionQueue.current.push({ slot: 1, action: "special" });
        if (e.code === "KeyR") actionQueue.current.push({ slot: 1, action: "reload" });
        if (e.code === "KeyW") actionQueue.current.push({ slot: 1, action: "jump" });

        if (e.code === "KeyK") actionQueue.current.push({ slot: 2, action: "basic" });
        if (e.code === "KeyL") actionQueue.current.push({ slot: 2, action: "special" });
        if (e.code === "KeyP") actionQueue.current.push({ slot: 2, action: "reload" });
        if (e.code === "ArrowUp") actionQueue.current.push({ slot: 2, action: "jump" });
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysDown.current[e.code] = false;
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stage = STAGES[stageIndex] ?? STAGES[0];
    const groundY = Math.round(CANVAS_HEIGHT * stage.groundYRatio);

    const def1 = FIGHTERS[selectedP1];
    const def2 = FIGHTERS[selectedP2];

    // Preload strips & portraits
    for (const def of [def1, def2]) {
      (["idle", "walk", "jump", "attack", "special", "block", "hit", "ko"] as AnimState[]).forEach((anim) => {
        getImage(`${def.spritesDir}/${anim}.png`);
      });
      getImage(def.cutin);
      getImage(def.portrait);
    }
    getImage(stage.src);

    function createFighter(slot: 1 | 2, def: FighterDef): FighterState {
      return {
        slot,
        def,
        x: slot === 1 ? 210 : CANVAS_WIDTH - 210,
        y: groundY,
        vx: 0,
        vy: 0,
        isGrounded: true,
        facing: slot === 1 ? 1 : -1,
        anim: "idle",
        frameIndex: 0,
        frameTimer: 0,
        hp: def.maxHp,
        maxHp: def.maxHp,
        lagHp: def.maxHp,
        rage: 0,
        ammo: def.hasAmmo ? 6 : 0,
        maxAmmo: def.hasAmmo ? 6 : 0,
        reloadTimerMs: 0,
        isBlocking: false,
        attackCooldownMs: 0,
        animLockMs: 0,
        hitFlashMs: 0,
        lungeX: 0
      };
    }

    let p1 = createFighter(1, def1);
    let p2 = createFighter(2, def2);

    let roundNumber = 1;
    let p1RoundsWon = 0;
    let p2RoundsWon = 0;
    let roundTimerSec = 99;
    let roundPhase: "intro" | "fight" | "round_end" | "match_over" = "intro";
    let phaseTimerMs = 1500;
    let bannerText = "ROUND 1";
    let bannerSub = "READY... FIGHT!";

    let projectiles: Projectile[] = [];
    let nextProjId = 1;
    let floatingTexts: FloatingText[] = [];
    let particles: ImpactParticle[] = [];
    let pendingHits: PendingHit[] = [];
    let cutIn: CutInOverlay | null = null;
    let shakeMs = 0;
    let shakeMag = 0;
    let hitstopMs = 0;
    let comboP1 = 0;
    let comboP2 = 0;
    let comboResetMs = 0;

    // CPU state machine (faithful to CPUController.cs)
    let cpuDecisionMs = 260;
    let cpuMoveDir: -1 | 0 | 1 = 0;
    let cpuBlockMs = 0;

    const diffParams = {
      Easy: { reactionMs: 420, blockChance: 0.25, aggro: 0.45, specialChance: 0.45 },
      Normal: { reactionMs: 260, blockChance: 0.45, aggro: 0.65, specialChance: 0.7 },
      Hard: { reactionMs: 160, blockChance: 0.65, aggro: 0.82, specialChance: 0.88 },
      Expert: { reactionMs: 95, blockChance: 0.8, aggro: 0.94, specialChance: 0.98 }
    }[difficulty];

    function setAnim(f: FighterState, next: AnimState, lockMs = 0) {
      if (f.anim !== next) {
        f.anim = next;
        f.frameIndex = 0;
        f.frameTimer = 0;
      }
      if (lockMs > 0) {
        f.animLockMs = Math.max(f.animLockMs, lockMs);
      }
    }

    function spawnSparks(x: number, y: number, color: string, count: number) {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 70 + Math.random() * 210;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 40,
          size: 3 + Math.random() * 4,
          color,
          life: 0,
          maxLife: 240 + Math.random() * 220
        });
      }
    }

    function addFloatingText(x: number, y: number, text: string, color: string, scale = 1) {
      floatingTexts.push({
        x,
        y,
        vy: -58,
        text,
        color,
        life: 0,
        maxLife: 780,
        scale
      });
    }

    function startReload(f: FighterState) {
      if (!f.def.hasAmmo || f.reloadTimerMs > 0 || f.ammo >= f.maxAmmo) return;
      f.reloadTimerMs = RELOAD_MS;
      playSound("/game/street-fighter/Sounds/gunner_reload.wav", 0.65);
      addFloatingText(f.x, f.y - TARGET_FIGHTER_H - 12, "RELOADING...", "#facc15", 0.9);
    }

    function applyDamage(attacker: FighterState, defender: FighterState, rawDamage: number, isSpecial: boolean, knockback: number) {
      if (defender.hp <= 0 || roundPhase !== "fight") return;

      const blocked = defender.isBlocking && defender.isGrounded;
      const actualDamage = blocked ? Math.max(1, rawDamage - defender.def.defensePower) : rawDamage;

      defender.hp = Math.max(0, defender.hp - actualDamage);
      defender.hitFlashMs = blocked ? 110 : 210;
      defender.x = Math.max(STAGE_MARGIN, Math.min(CANVAS_WIDTH - STAGE_MARGIN, defender.x + attacker.facing * (blocked ? knockback * 0.45 : knockback)));

      // Rage meter gains
      if (!isSpecial) {
        attacker.rage = Math.min(RAGE_MAX, attacker.rage + (blocked ? RAGE_GAIN_HIT * 0.5 : RAGE_GAIN_HIT));
      }
      defender.rage = Math.min(RAGE_MAX, defender.rage + (blocked ? RAGE_GAIN_HURT * 0.6 : RAGE_GAIN_HURT));

      if (blocked) {
        playSound("/game/street-fighter/Sounds/basic_block.wav", 0.55);
        addFloatingText(defender.x, defender.y - TARGET_FIGHTER_H + 10, `BLOCKED -${actualDamage}`, "#93c5fd", 0.85);
        spawnSparks(defender.x, defender.y - TARGET_FIGHTER_H * 0.55, "#60a5fa", 7);
      } else {
        playSound(attacker.def.soundHit, isSpecial ? 0.72 : 0.55);
        addFloatingText(
          defender.x + (Math.random() - 0.5) * 20,
          defender.y - TARGET_FIGHTER_H + 6,
          `-${actualDamage}`,
          isSpecial ? "#fde047" : "#f87171",
          isSpecial ? 1.25 : 1
        );
        spawnSparks(defender.x, defender.y - TARGET_FIGHTER_H * 0.55, isSpecial ? "#fde047" : attacker.def.accentColor, isSpecial ? 16 : 9);

        if (attacker.slot === 1) {
          comboP1 += 1;
          comboP2 = 0;
        } else {
          comboP2 += 1;
          comboP1 = 0;
        }
        comboResetMs = 1500;

        hitstopMs = isSpecial ? 55 : 28;
        shakeMs = isSpecial ? 220 : 110;
        shakeMag = isSpecial ? 8 : 4;

        if (defender.hp > 0) {
          setAnim(defender, "hit", 240);
        }
      }

      if (defender.hp <= 0) {
        setAnim(defender, "ko", 2000);
        finishRound(attacker.slot);
      }
    }

    function finishRound(winnerSlot: 1 | 2 | 0) {
      if (roundPhase !== "fight") return;
      pendingHits = [];
      projectiles = [];

      if (winnerSlot === 1) {
        p1RoundsWon += 1;
        bannerText = p1RoundsWon >= 2 ? `${p1.def.name.toUpperCase()} WINS!` : "K.O.!";
        bannerSub = p1RoundsWon >= 2 ? "VICTORY" : `${p1.def.name} takes Round ${roundNumber}`;
      } else if (winnerSlot === 2) {
        p2RoundsWon += 1;
        bannerText = p2RoundsWon >= 2 ? `${p2.def.name.toUpperCase()} WINS!` : "K.O.!";
        bannerSub = p2RoundsWon >= 2 ? "VICTORY" : `${p2.def.name} takes Round ${roundNumber}`;
      } else {
        bannerText = "DOUBLE K.O.";
        bannerSub = "DRAW ROUND";
      }

      if (p1RoundsWon >= 2 || p2RoundsWon >= 2) {
        roundPhase = "match_over";
        setMatchWinner(p1RoundsWon >= 2 ? `${p1.def.name} (P1)` : `${p2.def.name} (${gameMode === "1p" ? "CPU" : "P2"})`);
      } else {
        roundPhase = "round_end";
        phaseTimerMs = 2200;
      }
    }

    function startNextRound() {
      roundNumber += 1;
      p1 = createFighter(1, def1);
      p2 = createFighter(2, def2);
      projectiles = [];
      pendingHits = [];
      floatingTexts = [];
      comboP1 = 0;
      comboP2 = 0;
      roundTimerSec = 99;
      roundPhase = "intro";
      phaseTimerMs = 1500;
      bannerText = roundNumber === 3 ? "FINAL ROUND" : `ROUND ${roundNumber}`;
      bannerSub = "READY... FIGHT!";
    }

    function performAttack(attacker: FighterState, defender: FighterState, special: boolean) {
      if (roundPhase !== "fight" || attacker.hp <= 0 || attacker.attackCooldownMs > 0 || attacker.reloadTimerMs > 0) {
        return;
      }

      if (special && attacker.rage < RAGE_MAX) {
        return;
      }

      // Gunner ammo check for basic shots
      if (!special && attacker.def.hasAmmo) {
        if (attacker.ammo <= 0) {
          startReload(attacker);
          return;
        }
        attacker.ammo -= 1;
      }

      attacker.isBlocking = false;
      attacker.attackCooldownMs = special ? SPECIAL_COOLDOWN_MS : BASIC_COOLDOWN_MS;
      setAnim(attacker, special ? "special" : "attack", special ? 620 : 340);

      const dist = Math.abs(defender.x - attacker.x);
      const facingTarget = (defender.x - attacker.x) * attacker.facing >= -30;

      if (special) {
        attacker.rage = 0;
        playSound(attacker.def.soundSpecial, 0.72);
        cutIn = { fighter: attacker.def, slot: attacker.slot, timerMs: 0, durationMs: 820 };

        // Gunner Bullet Storm: 4 rapid bullets + auto-reload
        if (attacker.def.id === "Gunner") {
          const perBullet = getSpecialHits(attacker.def)[0];
          for (let i = 0; i < 4; i++) {
            projectiles.push({
              id: nextProjId++,
              ownerSlot: attacker.slot,
              kind: "bullet",
              x: attacker.x + attacker.facing * (34 + i * 26),
              y: attacker.y - TARGET_FIGHTER_H * 0.56 + (i - 1.5) * 9,
              vx: attacker.facing * 720,
              traveled: 0,
              maxDist: RANGED_MAX_DIST,
              damage: perBullet,
              isSpecial: true,
              radius: 6,
              color: "#e879f9",
              done: false
            });
          }
          attacker.ammo = attacker.maxAmmo;
          return;
        }

        // Mage Inferno Meteor / Disciple Shadow Slam ranged specials
        if (attacker.def.id === "Mage") {
          projectiles.push({
            id: nextProjId++,
            ownerSlot: attacker.slot,
            kind: "fireball",
            x: attacker.x + attacker.facing * 42,
            y: attacker.y - TARGET_FIGHTER_H * 0.55,
            vx: attacker.facing * 520,
            traveled: 0,
            maxDist: RANGED_MAX_DIST,
            damage: getSpecialHits(attacker.def)[0],
            isSpecial: true,
            radius: 22,
            color: "#fb923c",
            done: false
          });
          return;
        }

        // Baller MAMA DUNK: target-locked aerial dash!
        if (attacker.def.id === "Baller") {
          const targetX = defender.x - attacker.facing * 52;
          attacker.x = Math.max(STAGE_MARGIN, Math.min(CANVAS_WIDTH - STAGE_MARGIN, targetX));
          attacker.vy = -340;
          attacker.isGrounded = false;
          const hits = getSpecialHits(attacker.def);
          hits.forEach((dmg, idx) => {
            pendingHits.push({
              delayMs: 140 + idx * 170,
              attackerSlot: attacker.slot,
              damage: dmg,
              isSpecial: true,
              knockback: idx === hits.length - 1 ? 42 : 12
            });
          });
          return;
        }

        // Melee / multi-hit specials (Jeo, Ninja, Warrior, Disciple)
        attacker.lungeX = attacker.facing * 48;
        const hits = getSpecialHits(attacker.def);
        if (facingTarget && dist <= SPECIAL_REACH + 55) {
          hits.forEach((dmg, idx) => {
            pendingHits.push({
              delayMs: 120 + idx * 145,
              attackerSlot: attacker.slot,
              damage: dmg,
              isSpecial: true,
              knockback: idx === hits.length - 1 ? 38 : 10
            });
          });
        }
        return;
      }

      // Basic Attack
      playSound(attacker.def.soundSwing, 0.55);

      if (attacker.def.isRanged && attacker.def.projectileKind) {
        const speedMap: Record<ProjectileKind, number> = {
          bullet: 680,
          fireball: 460,
          shadow: 440,
          basketball: 470
        };
        const colorMap: Record<ProjectileKind, string> = {
          bullet: "#facc15",
          fireball: "#f97316",
          shadow: "#a855f7",
          basketball: "#fb923c"
        };
        const radiusMap: Record<ProjectileKind, number> = {
          bullet: 5,
          fireball: 12,
          shadow: 12,
          basketball: 11
        };

        projectiles.push({
          id: nextProjId++,
          ownerSlot: attacker.slot,
          kind: attacker.def.projectileKind,
          x: attacker.x + attacker.facing * 36,
          y: attacker.y - TARGET_FIGHTER_H * 0.54,
          vx: attacker.facing * speedMap[attacker.def.projectileKind],
          traveled: 0,
          maxDist: RANGED_MAX_DIST,
          damage: attacker.def.attackPower,
          isSpecial: false,
          radius: radiusMap[attacker.def.projectileKind],
          color: colorMap[attacker.def.projectileKind],
          done: false
        });
        attacker.lungeX = -attacker.facing * 10;
        return;
      }

      // Melee basic attack
      attacker.lungeX = attacker.facing * 32;
      if (facingTarget && dist <= BASIC_REACH) {
        pendingHits.push({
          delayMs: 90,
          attackerSlot: attacker.slot,
          damage: attacker.def.attackPower,
          isSpecial: false,
          knockback: 20
        });
      }
    }

    function updateCpu(dtMs: number) {
      if (roundPhase !== "fight" || p2.hp <= 0 || p1.hp <= 0) {
        cpuMoveDir = 0;
        p2.isBlocking = false;
        return;
      }

      if (p2.def.hasAmmo && p2.ammo <= 0 && p2.reloadTimerMs <= 0) {
        startReload(p2);
        return;
      }

      // Incoming projectile or close attack threat check
      const incomingBullet = projectiles.some(
        (b) => b.ownerSlot === 1 && !b.done && Math.abs(b.x - p2.x) < 165
      );
      const dist = Math.abs(p1.x - p2.x);
      const playerAttackingNear = (p1.anim === "attack" || p1.anim === "special") && dist < 175;

      if (cpuBlockMs > 0) {
        cpuBlockMs -= dtMs;
        p2.isBlocking = true;
        cpuMoveDir = 0;
        return;
      } else {
        p2.isBlocking = false;
      }

      cpuDecisionMs -= dtMs;
      if (cpuDecisionMs > 0) return;
      cpuDecisionMs = diffParams.reactionMs * (0.7 + Math.random() * 0.6);

      if ((incomingBullet || playerAttackingNear) && Math.random() < diffParams.blockChance) {
        if (incomingBullet && difficulty !== "Easy" && Math.random() < 0.45 && p2.isGrounded) {
          p2.vy = JUMP_VY;
          p2.isGrounded = false;
          setAnim(p2, "jump");
        } else {
          cpuBlockMs = 320 + Math.random() * 240;
          p2.isBlocking = true;
          cpuMoveDir = 0;
        }
        return;
      }

      const optimalRange = p2.def.isRanged ? 300 : 108;

      if (p2.rage >= RAGE_MAX && Math.random() < diffParams.specialChance) {
        if (p2.def.isRanged || p2.def.id === "Baller" || dist <= SPECIAL_REACH + 20) {
          performAttack(p2, p1, true);
          cpuMoveDir = 0;
          return;
        }
      }

      if (dist <= optimalRange + 25 && Math.random() < diffParams.aggro) {
        performAttack(p2, p1, false);
        cpuMoveDir = 0;
        return;
      }

      // Spacing movement
      if (dist > optimalRange) {
        cpuMoveDir = p1.x < p2.x ? -1 : 1;
      } else if (p2.def.isRanged && dist < 140) {
        cpuMoveDir = p1.x < p2.x ? 1 : -1;
      } else {
        cpuMoveDir = Math.random() < 0.35 ? (p1.x < p2.x ? -1 : 1) : 0;
      }
    }

    function updateFighter(f: FighterState, opponent: FighterState, moveDir: -1 | 0 | 1, holdBlock: boolean, dtMs: number) {
      const dt = dtMs * 0.001;

      f.attackCooldownMs = Math.max(0, f.attackCooldownMs - dtMs);
      f.animLockMs = Math.max(0, f.animLockMs - dtMs);
      f.hitFlashMs = Math.max(0, f.hitFlashMs - dtMs);
      f.lungeX *= Math.pow(0.08, dt);

      if (f.reloadTimerMs > 0) {
        f.reloadTimerMs = Math.max(0, f.reloadTimerMs - dtMs);
        if (f.reloadTimerMs === 0) {
          f.ammo = f.maxAmmo;
          addFloatingText(f.x, f.y - TARGET_FIGHTER_H - 12, "AMMO FULL", "#4ade80", 0.85);
        }
      }

      // Smooth yellow lag HP bar
      if (f.lagHp > f.hp) {
        f.lagHp = Math.max(f.hp, f.lagHp - dt * 28);
      } else {
        f.lagHp = f.hp;
      }

      if (f.hp <= 0) {
        f.isBlocking = false;
        f.vx = 0;
      } else {
        // Auto-face opponent when grounded & idle/walking
        if (f.isGrounded && f.animLockMs <= 0) {
          f.facing = opponent.x >= f.x ? 1 : -1;
        }

        const canAct = roundPhase === "fight" && f.animLockMs <= 0;
        f.isBlocking = canAct && holdBlock && f.isGrounded;

        if (canAct && !f.isBlocking) {
          f.vx = moveDir * MOVE_SPEED;
        } else {
          f.vx = 0;
        }

        f.x += f.vx * dt;
        f.x = Math.max(STAGE_MARGIN, Math.min(CANVAS_WIDTH - STAGE_MARGIN, f.x));

        // Vertical physics
        if (!f.isGrounded) {
          f.vy += GRAVITY * dt;
          f.y += f.vy * dt;
          if (f.y >= groundY) {
            f.y = groundY;
            f.vy = 0;
            f.isGrounded = true;
          }
        }

        // Animation state selection
        if (f.animLockMs <= 0) {
          if (!f.isGrounded) {
            setAnim(f, "jump");
          } else if (f.isBlocking) {
            setAnim(f, "block");
          } else if (Math.abs(f.vx) > 5) {
            setAnim(f, "walk");
          } else {
            setAnim(f, "idle");
          }
        }
      }

      // Advance sprite strip frame
      const maxFrames = f.def.frames[f.anim] || 1;
      f.frameTimer += dtMs;
      if (f.frameTimer >= FRAME_DURATION_MS) {
        f.frameTimer -= FRAME_DURATION_MS;
        if (f.anim === "idle" || f.anim === "walk") {
          f.frameIndex = (f.frameIndex + 1) % maxFrames;
        } else {
          f.frameIndex = Math.min(maxFrames - 1, f.frameIndex + 1);
        }
      }
    }

    function update(dtMs: number) {
      // Cut-in dramatic freeze
      if (cutIn) {
        cutIn.timerMs += dtMs;
        if (cutIn.timerMs >= cutIn.durationMs) {
          cutIn = null;
        }
        return;
      }

      if (hitstopMs > 0) {
        hitstopMs = Math.max(0, hitstopMs - dtMs);
        return;
      }

      if (shakeMs > 0) {
        shakeMs = Math.max(0, shakeMs - dtMs);
      }

      if (comboResetMs > 0) {
        comboResetMs -= dtMs;
        if (comboResetMs <= 0) {
          comboP1 = 0;
          comboP2 = 0;
        }
      }

      // Round phase timers
      if (roundPhase === "intro") {
        phaseTimerMs -= dtMs;
        if (phaseTimerMs <= 0) {
          roundPhase = "fight";
        }
      } else if (roundPhase === "round_end") {
        phaseTimerMs -= dtMs;
        if (phaseTimerMs <= 0) {
          startNextRound();
        }
      } else if (roundPhase === "fight") {
        roundTimerSec = Math.max(0, roundTimerSec - dtMs * 0.001);
        if (roundTimerSec <= 0) {
          const p1Pct = p1.hp / p1.maxHp;
          const p2Pct = p2.hp / p2.maxHp;
          finishRound(p1Pct > p2Pct ? 1 : p2Pct > p1Pct ? 2 : 0);
        }
      }

      // Process queued attack / jump / reload actions
      while (actionQueue.current.length > 0) {
        const ev = actionQueue.current.shift()!;
        if (roundPhase !== "fight") continue;
        if (ev.slot === 1) {
          if (ev.action === "jump" && p1.isGrounded && p1.animLockMs <= 0) {
            p1.vy = JUMP_VY;
            p1.isGrounded = false;
            setAnim(p1, "jump");
          } else if (ev.action === "basic") {
            performAttack(p1, p2, false);
          } else if (ev.action === "special") {
            performAttack(p1, p2, true);
          } else if (ev.action === "reload") {
            startReload(p1);
          }
        } else if (ev.slot === 2 && gameMode === "2p") {
          if (ev.action === "jump" && p2.isGrounded && p2.animLockMs <= 0) {
            p2.vy = JUMP_VY;
            p2.isGrounded = false;
            setAnim(p2, "jump");
          } else if (ev.action === "basic") {
            performAttack(p2, p1, false);
          } else if (ev.action === "special") {
            performAttack(p2, p1, true);
          } else if (ev.action === "reload") {
            startReload(p2);
          }
        }
      }

      // P1 continuous inputs
      const p1Dir: -1 | 0 | 1 =
        (keysDown.current["KeyA"] ? -1 : 0) + (keysDown.current["KeyD"] ? 1 : 0) as -1 | 0 | 1;
      const p1Block = Boolean(keysDown.current["KeyS"]);

      // P2 inputs (2P or CPU)
      let p2Dir: -1 | 0 | 1 = 0;
      let p2Block = false;
      if (gameMode === "2p") {
        p2Dir =
          ((keysDown.current["ArrowLeft"] ? -1 : 0) + (keysDown.current["ArrowRight"] ? 1 : 0)) as -1 | 0 | 1;
        p2Block = Boolean(keysDown.current["ArrowDown"]);
      } else {
        updateCpu(dtMs);
        p2Dir = cpuMoveDir;
        p2Block = p2.isBlocking;
      }

      updateFighter(p1, p2, p1Dir, p1Block, dtMs);
      updateFighter(p2, p1, p2Dir, p2Block, dtMs);

      // Keep fighters from overlapping
      const gap = p2.x - p1.x;
      if (Math.abs(gap) < MIN_FIGHTER_GAP) {
        const push = (MIN_FIGHTER_GAP - Math.abs(gap)) / 2;
        const sign = gap >= 0 ? 1 : -1;
        p1.x = Math.max(STAGE_MARGIN, Math.min(CANVAS_WIDTH - STAGE_MARGIN, p1.x - sign * push));
        p2.x = Math.max(STAGE_MARGIN, Math.min(CANVAS_WIDTH - STAGE_MARGIN, p2.x + sign * push));
      }

      // Pending multi-hit melee/special strikes
      for (let i = pendingHits.length - 1; i >= 0; i--) {
        const hit = pendingHits[i];
        hit.delayMs -= dtMs;
        if (hit.delayMs <= 0) {
          pendingHits.splice(i, 1);
          const atk = hit.attackerSlot === 1 ? p1 : p2;
          const def = hit.attackerSlot === 1 ? p2 : p1;
          applyDamage(atk, def, hit.damage, hit.isSpecial, hit.knockback);
        }
      }

      // Projectiles update & collision
      const dt = dtMs * 0.001;
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const b = projectiles[i];
        const step = b.vx * dt;
        b.x += step;
        b.traveled += Math.abs(step);

        const target = b.ownerSlot === 1 ? p2 : p1;
        const attacker = b.ownerSlot === 1 ? p1 : p2;
        const targetTop = target.y - TARGET_FIGHTER_H;

        const hitX = Math.abs(b.x - target.x) <= 32 + b.radius;
        const hitY = b.y >= targetTop && b.y <= target.y;

        if (!b.done && hitX && hitY && target.hp > 0) {
          b.done = true;
          applyDamage(attacker, target, b.damage, b.isSpecial, b.isSpecial ? 28 : 14);
        }

        if (b.done || b.traveled >= b.maxDist || b.x < -40 || b.x > CANVAS_WIDTH + 40) {
          projectiles.splice(i, 1);
        }
      }

      // Floating damage texts
      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.life += dtMs;
        ft.y += ft.vy * dt;
        if (ft.life >= ft.maxLife) floatingTexts.splice(i, 1);
      }

      // Impact particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dtMs;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 420 * dt;
        if (pt.life >= pt.maxLife) particles.splice(i, 1);
      }
    }

    function drawFighter(f: FighterState) {
      if (!ctx) return;
      const drawX = f.x + f.lungeX;

      // Ground shadow
      ctx.save();
      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath();
      ctx.ellipse(drawX, groundY + 4, 38, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const strip = getImage(`${f.def.spritesDir}/${f.anim}.png`) || getImage(`${f.def.spritesDir}/idle.png`);
      if (!strip) {
        // Fallback silhouette while loading
        ctx.fillStyle = f.def.accentColor;
        ctx.fillRect(drawX - 24, f.y - 120, 48, 120);
        return;
      }

      const frameCount = f.def.frames[f.anim] || 1;
      const fw = strip.naturalWidth / frameCount;
      const fh = strip.naturalHeight;
      const scale = TARGET_FIGHTER_H / Math.max(1, fh);
      const dw = fw * scale;
      const dh = fh * scale;

      ctx.save();
      ctx.translate(drawX, f.y);
      ctx.scale(f.facing, 1);

      if (f.hitFlashMs > 0) {
        ctx.filter = "brightness(2.2) contrast(1.2)";
      }

      ctx.drawImage(
        strip,
        f.frameIndex * fw,
        0,
        fw,
        fh,
        -dw / 2,
        -dh,
        dw,
        dh
      );

      // Block aura shield
      if (f.isBlocking) {
        ctx.strokeStyle = "rgba(96, 165, 250, 0.85)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(12, -dh * 0.5, 42, -Math.PI * 0.4, Math.PI * 0.4);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawHud() {
      if (!ctx) return;

      // Top dark translucent HUD backing
      const grad = ctx.createLinearGradient(0, 0, 0, 86);
      grad.addColorStop(0, "rgba(0,0,0,0.75)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, CANVAS_WIDTH, 86);

      const barW = 290;
      const barH = 20;
      const barY = 24;

      // P1 HP Bar (left -> right)
      ctx.fillStyle = "#18181b";
      ctx.fillRect(34, barY, barW, barH);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(34, barY, barW * (p1.lagHp / p1.maxHp), barH);
      const p1Pct = p1.hp / p1.maxHp;
      ctx.fillStyle = p1Pct > 0.3 ? "#22c55e" : "#ef4444";
      ctx.fillRect(34, barY, barW * p1Pct, barH);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.strokeRect(34, barY, barW, barH);

      // P2 HP Bar (right -> left)
      const p2BarX = CANVAS_WIDTH - 34 - barW;
      ctx.fillStyle = "#18181b";
      ctx.fillRect(p2BarX, barY, barW, barH);
      const p2LagW = barW * (p2.lagHp / p2.maxHp);
      ctx.fillStyle = "#facc15";
      ctx.fillRect(p2BarX + (barW - p2LagW), barY, p2LagW, barH);
      const p2Pct = p2.hp / p2.maxHp;
      const p2W = barW * p2Pct;
      ctx.fillStyle = p2Pct > 0.3 ? "#22c55e" : "#ef4444";
      ctx.fillRect(p2BarX + (barW - p2W), barY, p2W, barH);
      ctx.strokeStyle = "#ffffff";
      ctx.strokeRect(p2BarX, barY, barW, barH);

      // Center Timer
      ctx.fillStyle = "#111113";
      ctx.fillRect(CANVAS_WIDTH / 2 - 28, 16, 56, 36);
      ctx.strokeStyle = "#facc15";
      ctx.lineWidth = 2;
      ctx.strokeRect(CANVAS_WIDTH / 2 - 28, 16, 56, 36);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 20px monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(Math.ceil(roundTimerSec)).padStart(2, "0"), CANVAS_WIDTH / 2, 41);

      // Names & Round Pips
      ctx.font = "bold 12px system-ui";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.fillText(`${p1.def.name.toUpperCase()} (P1)`, 34, 18);
      for (let r = 0; r < 2; r++) {
        ctx.fillStyle = r < p1RoundsWon ? "#facc15" : "rgba(255,255,255,0.25)";
        ctx.beginPath();
        ctx.arc(304 - r * 14, 14, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.fillText(`${p2.def.name.toUpperCase()} (${gameMode === "1p" ? `CPU ${difficulty}` : "P2"})`, CANVAS_WIDTH - 34, 18);
      for (let r = 0; r < 2; r++) {
        ctx.fillStyle = r < p2RoundsWon ? "#facc15" : "rgba(255,255,255,0.25)";
        ctx.beginPath();
        ctx.arc(CANVAS_WIDTH - 304 + r * 14, 14, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rage Bars + Gunner Ammo
      const rageY = barY + barH + 8;
      const rageW = 170;
      const rageH = 8;

      ctx.fillStyle = "rgba(0,0,0,0.65)";
      ctx.fillRect(34, rageY, rageW, rageH);
      ctx.fillStyle = p1.rage >= RAGE_MAX ? "#facc15" : "#f97316";
      ctx.fillRect(34, rageY, rageW * (p1.rage / RAGE_MAX), rageH);
      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.lineWidth = 1;
      ctx.strokeRect(34, rageY, rageW, rageH);
      if (p1.rage >= RAGE_MAX) {
        ctx.fillStyle = "#fde047";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "left";
        ctx.fillText("SPECIAL READY [G]", 34, rageY + 20);
      } else if (p1.def.hasAmmo) {
        ctx.fillStyle = "#e4e4e7";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "left";
        ctx.fillText(p1.reloadTimerMs > 0 ? "RELOADING..." : `AMMO: ${p1.ammo}/${p1.maxAmmo} [R]`, 34, rageY + 20);
      }

      const p2RageX = CANVAS_WIDTH - 34 - rageW;
      ctx.fillStyle = "rgba(0,0,0,0.65)";
      ctx.fillRect(p2RageX, rageY, rageW, rageH);
      const p2RageFill = rageW * (p2.rage / RAGE_MAX);
      ctx.fillStyle = p2.rage >= RAGE_MAX ? "#facc15" : "#f97316";
      ctx.fillRect(p2RageX + (rageW - p2RageFill), rageY, p2RageFill, rageH);
      ctx.strokeStyle = "rgba(255,255,255,0.5)";
      ctx.strokeRect(p2RageX, rageY, rageW, rageH);
      if (p2.rage >= RAGE_MAX) {
        ctx.fillStyle = "#fde047";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "right";
        ctx.fillText(gameMode === "2p" ? "SPECIAL READY [L]" : "MAX RAGE!", CANVAS_WIDTH - 34, rageY + 20);
      } else if (p2.def.hasAmmo) {
        ctx.fillStyle = "#e4e4e7";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "right";
        ctx.fillText(p2.reloadTimerMs > 0 ? "RELOADING..." : `AMMO: ${p2.ammo}/${p2.maxAmmo}`, CANVAS_WIDTH - 34, rageY + 20);
      }

      // Combo indicator
      if (comboP1 >= 2) {
        ctx.textAlign = "left";
        ctx.font = "italic bold 22px system-ui";
        ctx.fillStyle = "#fde047";
        ctx.fillText(`${comboP1} HITS!`, 34, 118);
      }
      if (comboP2 >= 2) {
        ctx.textAlign = "right";
        ctx.font = "italic bold 22px system-ui";
        ctx.fillStyle = "#fde047";
        ctx.fillText(`${comboP2} HITS!`, CANVAS_WIDTH - 34, 118);
      }
    }

    function draw() {
      if (!ctx) return;
      ctx.save();

      if (shakeMs > 0) {
        ctx.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
      }

      // Stage background
      const bg = getImage(stage.src);
      if (bg) {
        ctx.drawImage(bg, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      } else {
        ctx.fillStyle = "#111827";
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      }

      // Fighters
      drawFighter(p1);
      drawFighter(p2);

      // Projectiles
      for (const b of projectiles) {
        ctx.save();
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fill();
        if (b.kind === "basketball") {
          ctx.strokeStyle = "#18181b";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Impact particles
      for (const pt of particles) {
        const alpha = Math.max(0, 1 - pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
      }
      ctx.globalAlpha = 1;

      // Floating damage numbers
      for (const ft of floatingTexts) {
        const alpha = Math.max(0, 1 - ft.life / ft.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = `bold ${Math.round(18 * ft.scale)}px system-ui`;
        ctx.textAlign = "center";
        ctx.lineWidth = 3;
        ctx.strokeStyle = "#000000";
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }

      drawHud();

      // Special Cut-In Super-Flash Banner
      if (cutIn) {
        ctx.fillStyle = "rgba(0,0,0,0.68)";
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        const bandY = CANVAS_HEIGHT * 0.34;
        const bandH = 112;
        ctx.fillStyle = cutIn.fighter.accentColor;
        ctx.fillRect(0, bandY, CANVAS_WIDTH, bandH);
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.fillRect(0, bandY + 6, CANVAS_WIDTH, bandH - 12);

        const cutImg = getImage(cutIn.fighter.cutin) || getImage(cutIn.fighter.portrait);
        if (cutImg) {
          const h = 104;
          const w = (cutImg.naturalWidth / Math.max(1, cutImg.naturalHeight)) * h;
          const imgX = cutIn.slot === 1 ? 48 : CANVAS_WIDTH - 48 - w;
          ctx.drawImage(cutImg, imgX, bandY + 4, w, h);
        }

        ctx.textAlign = "center";
        ctx.fillStyle = "#fde047";
        ctx.font = "italic 900 32px system-ui";
        ctx.fillText(cutIn.fighter.specialName, CANVAS_WIDTH / 2, bandY + 56);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 13px monospace";
        ctx.fillText(`${cutIn.fighter.name.toUpperCase()} · ULTIMATE ART`, CANVAS_WIDTH / 2, bandY + 84);
      }

      // Round / KO / Victory Banner
      if (roundPhase === "intro" || roundPhase === "round_end" || roundPhase === "match_over") {
        ctx.fillStyle = "rgba(0,0,0,0.48)";
        ctx.fillRect(0, CANVAS_HEIGHT * 0.36, CANVAS_WIDTH, 110);
        ctx.textAlign = "center";
        ctx.font = "italic 900 44px system-ui";
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 5;
        ctx.strokeText(bannerText, CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.36 + 56);
        ctx.fillStyle = "#fde047";
        ctx.fillText(bannerText, CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.36 + 56);

        ctx.font = "bold 16px monospace";
        ctx.fillStyle = "#ffffff";
        ctx.fillText(bannerSub, CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.36 + 88);
      }

      ctx.restore();
    }

    let rafId = 0;
    let lastTime = performance.now();
    const tick = (now: number) => {
      const dtMs = Math.min(40, now - lastTime);
      lastTime = now;
      update(dtMs);
      draw();
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [selectedP1, selectedP2, stageIndex, gameMode, difficulty, gameKey, getImage, playSound]);

  return (
    <div className="w-full max-w-4xl space-y-5">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-white/85 p-3 shadow-sm dark:border-moss dark:bg-ink/85">
        <div className="flex flex-wrap items-center gap-2">
          {/* 1P / 2P Toggle */}
          <div className="inline-flex rounded-lg border border-line p-0.5 dark:border-moss">
            <button
              type="button"
              onClick={() => {
                setGameMode("1p");
                resetMatch();
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                gameMode === "1p"
                  ? "bg-ink text-white dark:bg-paper dark:text-ink"
                  : "text-steel hover:text-ink dark:text-paper"
              }`}
            >
              <Gamepad2 className="h-3.5 w-3.5" />
              <span>1P vs CPU</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setGameMode("2p");
                resetMatch();
              }}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition ${
                gameMode === "2p"
                  ? "bg-ink text-white dark:bg-paper dark:text-ink"
                  : "text-steel hover:text-ink dark:text-paper"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>2P Versus</span>
            </button>
          </div>

          {/* CPU Difficulty */}
          {gameMode === "1p" ? (
            <select
              aria-label="CPU difficulty"
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as CpuDifficulty);
                resetMatch();
              }}
              className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-medium text-ink dark:border-moss dark:bg-ink dark:text-paper"
            >
              {(["Easy", "Normal", "Hard", "Expert"] as CpuDifficulty[]).map((d) => (
                <option key={d} value={d}>
                  CPU: {d}
                </option>
              ))}
            </select>
          ) : null}

          {/* Stage Selector */}
          <select
            aria-label="Stage"
            value={stageIndex}
            onChange={(e) => setStageIndex(Number(e.target.value))}
            className="rounded-lg border border-line bg-paper px-2.5 py-1.5 text-xs font-medium text-ink dark:border-moss dark:bg-ink dark:text-paper"
          >
            {STAGES.map((s, i) => (
              <option key={s.name} value={i}>
                Stage: {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-paper px-3 text-xs font-medium text-ink dark:border-moss dark:bg-ink dark:text-paper"
            aria-label={soundEnabled ? "Mute SFX" : "Enable SFX"}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>{soundEnabled ? "SFX On" : "Muted"}</span>
          </button>
          <button
            type="button"
            onClick={resetMatch}
            className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3 text-xs font-semibold text-white transition hover:opacity-90 dark:bg-paper dark:text-ink"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{matchWinner ? "Play Again" : "Rematch"}</span>
          </button>
        </div>
      </div>

      {/* 7-Character Roster Selectors */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-white/80 p-3 dark:border-moss dark:bg-ink/80">
          <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-steel dark:text-paper/75">
            Player 1: {FIGHTERS[selectedP1].name} · {FIGHTERS[selectedP1].specialName}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {FIGHTER_LIST.map((f) => (
              <button
                key={`p1-${f.id}`}
                type="button"
                onClick={() => {
                  setSelectedP1(f.id);
                  resetMatch();
                }}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  selectedP1 === f.id
                    ? "border-ink bg-ink text-white dark:border-paper dark:bg-paper dark:text-ink"
                    : "border-line bg-paper text-ink hover:border-moss dark:border-moss dark:bg-ink dark:text-paper"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-line bg-white/80 p-3 dark:border-moss dark:bg-ink/80">
          <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-steel dark:text-paper/75">
            {gameMode === "1p" ? "CPU" : "Player 2"}: {FIGHTERS[selectedP2].name} · {FIGHTERS[selectedP2].specialName}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {FIGHTER_LIST.map((f) => (
              <button
                key={`p2-${f.id}`}
                type="button"
                onClick={() => {
                  setSelectedP2(f.id);
                  resetMatch();
                }}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  selectedP2 === f.id
                    ? "border-ink bg-ink text-white dark:border-paper dark:bg-paper dark:text-ink"
                    : "border-line bg-paper text-ink hover:border-moss dark:border-moss dark:bg-ink dark:text-paper"
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Arcade Frame */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-line bg-ink shadow-2xl dark:border-moss">
        <div className="relative aspect-[16/9] w-full bg-black">
          <canvas
            ref={canvasRef}
            width={CANVAS_WIDTH}
            height={CANVAS_HEIGHT}
            className="h-full w-full object-contain [image-rendering:pixelated]"
          />
        </div>

        {/* Mobile / Touch Controller */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-zinc-950/90 p-4 md:hidden">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onPointerDown={() => triggerVirtualKey("KeyA", true)}
              onPointerUp={() => triggerVirtualKey("KeyA", false)}
              onPointerLeave={() => triggerVirtualKey("KeyA", false)}
              className="h-11 w-11 touch-none select-none rounded-lg border border-white/20 bg-white/10 text-sm font-bold text-white active:bg-moss"
            >
              ◀
            </button>
            <div className="flex flex-col gap-1.5">
              <button
                type="button"
                onPointerDown={() => triggerVirtualKey("KeyW", true)}
                onPointerUp={() => triggerVirtualKey("KeyW", false)}
                onPointerLeave={() => triggerVirtualKey("KeyW", false)}
                className="h-11 w-11 touch-none select-none rounded-lg border border-white/20 bg-white/10 text-sm font-bold text-white active:bg-moss"
              >
                ▲
              </button>
              <button
                type="button"
                onPointerDown={() => triggerVirtualKey("KeyS", true)}
                onPointerUp={() => triggerVirtualKey("KeyS", false)}
                onPointerLeave={() => triggerVirtualKey("KeyS", false)}
                className="h-11 w-11 touch-none select-none rounded-lg border border-white/20 bg-white/10 text-sm font-bold text-white active:bg-moss"
              >
                ▼
              </button>
            </div>
            <button
              type="button"
              onPointerDown={() => triggerVirtualKey("KeyD", true)}
              onPointerUp={() => triggerVirtualKey("KeyD", false)}
              onPointerLeave={() => triggerVirtualKey("KeyD", false)}
              className="h-11 w-11 touch-none select-none rounded-lg border border-white/20 bg-white/10 text-sm font-bold text-white active:bg-moss"
            >
              ▶
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onPointerDown={() => triggerVirtualKey("KeyS", true)}
              onPointerUp={() => triggerVirtualKey("KeyS", false)}
              onPointerLeave={() => triggerVirtualKey("KeyS", false)}
              className="inline-flex h-11 touch-none select-none items-center gap-1 rounded-lg border border-blue-400/40 bg-blue-500/20 px-3 text-xs font-bold text-blue-200 active:bg-blue-500"
            >
              <Shield className="h-3.5 w-3.5" />
              Block
            </button>
            <button
              type="button"
              onPointerDown={() => triggerVirtualKey("KeyF", true)}
              onPointerUp={() => triggerVirtualKey("KeyF", false)}
              className="inline-flex h-11 touch-none select-none items-center gap-1 rounded-lg border border-red-400/40 bg-red-500/25 px-3 text-xs font-bold text-red-100 active:bg-red-500"
            >
              <Swords className="h-3.5 w-3.5" />
              Attack
            </button>
            <button
              type="button"
              onPointerDown={() => triggerVirtualKey("KeyG", true)}
              onPointerUp={() => triggerVirtualKey("KeyG", false)}
              className="inline-flex h-11 touch-none select-none items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/25 px-3 text-xs font-bold text-amber-100 active:bg-amber-500"
            >
              <Zap className="h-3.5 w-3.5" />
              Special
            </button>
            {FIGHTERS[selectedP1].hasAmmo ? (
              <button
                type="button"
                onPointerDown={() => triggerVirtualKey("KeyR", true)}
                onPointerUp={() => triggerVirtualKey("KeyR", false)}
                className="inline-flex h-11 touch-none select-none items-center gap-1 rounded-lg border border-white/30 bg-white/15 px-3 text-xs font-bold text-white"
              >
                Reload
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Controls Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-steel dark:text-paper/80">
        <p>
          <strong className="text-ink dark:text-paper">P1:</strong> <kbd className="rounded border border-line px-1 font-mono dark:border-moss">A</kbd>/<kbd className="rounded border border-line px-1 font-mono dark:border-moss">D</kbd> Move · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">W</kbd> Jump · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">S</kbd> Block · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">F</kbd> Basic · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">G</kbd> Special · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">R</kbd> Reload
        </p>
        {gameMode === "2p" ? (
          <p>
            <strong className="text-ink dark:text-paper">P2:</strong> <kbd className="rounded border border-line px-1 font-mono dark:border-moss">←</kbd>/<kbd className="rounded border border-line px-1 font-mono dark:border-moss">→</kbd> Move · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">↑</kbd> Jump · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">↓</kbd> Block · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">K</kbd> Basic · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">L</kbd> Special · <kbd className="rounded border border-line px-1 font-mono dark:border-moss">P</kbd> Reload
          </p>
        ) : null}
      </div>
    </div>
  );
}
