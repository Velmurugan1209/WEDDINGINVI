export type Ripple = {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  strength: number;
};

export type Droplet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
};

export type SplashState = {
  ripples: Ripple[];
  droplets: Droplet[];
};

export function createSplashState(): SplashState {
  return { ripples: [], droplets: [] };
}

export function spawnFootSplash(
  state: SplashState,
  x: number,
  y: number,
  intensity = 1,
) {
  state.ripples.push({
    x,
    y,
    r: 4,
    maxR: 28 + intensity * 22,
    life: 1,
    strength: 0.35 + intensity * 0.25,
  });
  state.ripples.push({
    x: x + 8,
    y: y + 2,
    r: 2,
    maxR: 18 + intensity * 14,
    life: 1,
    strength: 0.2,
  });

  const count = 6 + Math.floor(intensity * 8);
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
    const speed = 1.2 + Math.random() * 2.8 * intensity;
    state.droplets.push({
      x,
      y: y - 2,
      vx: Math.cos(angle) * speed * (0.6 + Math.random()),
      vy: Math.sin(angle) * speed - 1.2,
      life: 0.7 + Math.random() * 0.4,
      size: 1.2 + Math.random() * 2.2,
    });
  }
}

export function stepSplashState(state: SplashState, dt: number) {
  state.ripples = state.ripples.filter((r) => {
    r.life -= dt * 0.85;
    r.r += dt * 42;
    return r.life > 0 && r.r < r.maxR;
  });
  state.droplets = state.droplets.filter((d) => {
    d.life -= dt;
    d.vy += dt * 9;
    d.x += d.vx;
    d.y += d.vy;
    d.vx *= 0.98;
    return d.life > 0 && d.y < 2000;
  });
}

export function drawWaterSurface(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  waterTop: number,
  progress: number,
  t: number,
) {
  const sandBlend = Math.max(0, (progress - 0.55) / 0.35);
  const grad = ctx.createLinearGradient(0, waterTop, 0, h);
  grad.addColorStop(0, `rgba(72, 168, 210, ${0.92 - sandBlend * 0.15})`);
  grad.addColorStop(0.35, `rgba(94, 180, 214, ${0.88 - sandBlend * 0.1})`);
  grad.addColorStop(1, `rgba(${200 + sandBlend * 30}, ${220 + sandBlend * 20}, ${210 + sandBlend * 15}, 0.95)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, waterTop, w, h - waterTop);

  ctx.save();
  ctx.globalAlpha = 0.25 + sandBlend * 0.1;
  for (let i = 0; i < 4; i++) {
    const y = waterTop + 18 + i * 22 + Math.sin(t * 1.2 + i) * 4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= w; x += 12) {
      const wave =
        Math.sin(x * 0.012 + t * 1.8 + i * 0.7) * 5 +
        Math.sin(x * 0.025 - t * 1.1) * 2;
      ctx.lineTo(x, y + wave);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = "rgba(255,255,255,0.12)";
    ctx.fill();
  }
  ctx.restore();
}

export function drawSplashes(
  ctx: CanvasRenderingContext2D,
  state: SplashState,
) {
  for (const r of state.ripples) {
    const alpha = r.life * r.strength;
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.65})`;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r.x, r.y, r.r * 0.72, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(200,235,255,${alpha * 0.35})`;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  for (const d of state.droplets) {
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(230,248,255,${d.life})`;
    ctx.fill();
  }
}