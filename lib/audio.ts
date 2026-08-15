// Web Audio API Synthesizer for 8-bit Arcade Sound Effects & CRT Static Noise
// Zero external dependencies - uses browser Web Audio API

let audioCtx: AudioContext | null = null;
let staticNoiseNode: AudioNode | null = null;
let staticGainNode: GainNode | null = null;
let isAudioMuted = true; // Muted by default so audio doesn't auto-play unexpectedly

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isAudioEnabled(): boolean {
  return !isAudioMuted;
}

export function toggleAudioMute(enable?: boolean): boolean {
  if (enable !== undefined) {
    isAudioMuted = !enable;
  } else {
    isAudioMuted = !isAudioMuted;
  }

  if (isAudioMuted) {
    stopStaticNoise();
  } else {
    startStaticNoise();
  }

  return !isAudioMuted;
}

// Play an 8-bit Arcade Click / Blip SFX
export function play8BitClick(): void {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch (e) {
    // Ignore audio context errors
  }
}

// Play an 8-bit Selection / Power Up SFX
export function play8BitSelect(): void {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "square";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.setValueAtTime(330, now + 0.04);
    osc.frequency.setValueAtTime(440, now + 0.08);
    osc.frequency.setValueAtTime(660, now + 0.12);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.18);
  } catch (e) {
    // Ignore audio context errors
  }
}

// Play an 8-bit Hover Blip
export function play8BitHover(): void {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.03);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.03);
  } catch (e) {
    // Ignore audio errors
  }
}

// Synthesize low-volume subtle CRT static noise hum
export function startStaticNoise(): void {
  if (isAudioMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    if (staticNoiseNode) return; // Already playing

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);

    // Generate soft white/pink noise
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.02; // Very soft volume
      b6 = white * 0.115926;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = buffer;
    whiteNoise.loop = true;

    staticGainNode = ctx.createGain();
    staticGainNode.gain.setValueAtTime(0.012, ctx.currentTime); // Soft background CRT static hum

    whiteNoise.connect(staticGainNode);
    staticGainNode.connect(ctx.destination);

    whiteNoise.start(0);
    staticNoiseNode = whiteNoise;
  } catch (e) {
    // Ignore audio context errors
  }
}

export function stopStaticNoise(): void {
  if (staticNoiseNode) {
    try {
      (staticNoiseNode as AudioBufferSourceNode).stop();
      (staticNoiseNode as AudioBufferSourceNode).disconnect();
    } catch (e) {}
    staticNoiseNode = null;
  }
}
