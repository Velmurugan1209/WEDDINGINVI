import { WEDDING_MUSIC } from "../data/siteConfig";

export type WeddingMusicFlow = "invite" | "story";

let audio: HTMLAudioElement | null = null;
let activeFlow: WeddingMusicFlow | null = null;
let userPaused = false;

function trackUrl(flow: WeddingMusicFlow) {
  return WEDDING_MUSIC[flow];
}

function ensureAudio() {
  if (!audio) {
    audio = new Audio();
    audio.loop = true;
    audio.volume = 0.42;
    audio.preload = "auto";
  }
  return audio;
}

export async function playWeddingMusic(flow: WeddingMusicFlow): Promise<boolean> {
  const a = ensureAudio();
  const src = trackUrl(flow);
  if (activeFlow !== flow || a.getAttribute("src") !== src) {
    a.pause();
    a.src = src;
    a.load();
    activeFlow = flow;
  }
  userPaused = false;
  try {
    await a.play();
    return true;
  } catch {
    return false;
  }
}

export function pauseWeddingMusic() {
  userPaused = true;
  audio?.pause();
}

export async function resumeWeddingMusic(): Promise<boolean> {
  if (!audio || !activeFlow) return false;
  userPaused = false;
  try {
    await audio.play();
    return true;
  } catch {
    return false;
  }
}

export function stopWeddingMusic() {
  userPaused = false;
  activeFlow = null;
  if (audio) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
}

export function isWeddingMusicPlaying() {
  return Boolean(audio && !audio.paused);
}

export function getActiveMusicFlow() {
  return activeFlow;
}

export function isUserPausedMusic() {
  return userPaused;
}