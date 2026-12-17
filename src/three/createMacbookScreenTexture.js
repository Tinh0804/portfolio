import * as THREE from 'three';

const TECH_ICON_URLS = [
  { name: 'Java', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'Spring', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
  { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
  { name: 'Docker', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'PostgreSQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
];

function drawSquircle(ctx, x, y, size, r) {
  const radius = r ?? size * 0.24;
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + size, y, x + size, y + size, radius);
  ctx.arcTo(x + size, y + size, x, y + size, radius);
  ctx.arcTo(x, y + size, x, y, radius);
  ctx.arcTo(x, y, x + size, y, radius);
  ctx.closePath();
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

// 1. Authentic macOS Finder Icon
function drawFinderIcon(ctx, x, y, s) {
  ctx.save();
  drawSquircle(ctx, x, y, s);
  ctx.clip();

  // Left blue half
  const gLeft = ctx.createLinearGradient(x, y, x, y + s);
  gLeft.addColorStop(0, '#5ac8fa');
  gLeft.addColorStop(1, '#1c7ed6');
  ctx.fillStyle = gLeft;
  ctx.fillRect(x, y, s, s);

  // Right light-silver half with curved nose profile
  const gRight = ctx.createLinearGradient(x + s * 0.5, y, x + s, y + s);
  gRight.addColorStop(0, '#f8fafc');
  gRight.addColorStop(1, '#dbeafe');
  ctx.fillStyle = gRight;
  ctx.beginPath();
  ctx.moveTo(x + s * 0.54, y);
  ctx.lineTo(x + s, y);
  ctx.lineTo(x + s, y + s);
  ctx.lineTo(x + s * 0.48, y + s);
  ctx.quadraticCurveTo(x + s * 0.44, y + s * 0.64, x + s * 0.56, y + s * 0.54);
  ctx.lineTo(x + s * 0.46, y + s * 0.54);
  ctx.quadraticCurveTo(x + s * 0.48, y + s * 0.22, x + s * 0.54, y);
  ctx.closePath();
  ctx.fill();

  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.roundRect(x + s * 0.29, y + s * 0.28, s * 0.065, s * 0.16, s * 0.03);
  ctx.roundRect(x + s * 0.65, y + s * 0.28, s * 0.065, s * 0.16, s * 0.03);
  ctx.fill();

  // Smile
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = s * 0.055;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x + s * 0.5, y + s * 0.48, s * 0.29, 0.22 * Math.PI, 0.78 * Math.PI);
  ctx.stroke();

  ctx.restore();
}

// 2. Authentic VS Code Icon
function drawVSCodeIcon(ctx, x, y, s) {
  ctx.save();
  drawSquircle(ctx, x, y, s);
  const bg = ctx.createLinearGradient(x, y, x + s, y + s);
  bg.addColorStop(0, '#0f172a');
  bg.addColorStop(1, '#1e293b');
  ctx.fillStyle = bg;
  ctx.fill();

  // Back ribbon
  ctx.strokeStyle = '#0065A9';
  ctx.lineWidth = s * 0.14;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x + s * 0.22, y + s * 0.36);
  ctx.lineTo(x + s * 0.72, y + s * 0.76);
  ctx.lineTo(x + s * 0.72, y + s * 0.24);
  ctx.stroke();

  // Front bright cyan ribbon
  ctx.strokeStyle = '#29B6F6';
  ctx.lineWidth = s * 0.14;
  ctx.beginPath();
  ctx.moveTo(x + s * 0.22, y + s * 0.64);
  ctx.lineTo(x + s * 0.72, y + s * 0.24);
  ctx.lineTo(x + s * 0.72, y + s * 0.76);
  ctx.stroke();

  // Highlight bar on right
  ctx.strokeStyle = '#60d5ff';
  ctx.lineWidth = s * 0.12;
  ctx.beginPath();
  ctx.moveTo(x + s * 0.74, y + s * 0.24);
  ctx.lineTo(x + s * 0.74, y + s * 0.76);
  ctx.stroke();

  ctx.restore();
}

// 3. Authentic Claude Icon (Terracotta + Signature Sunburst Asterisk)
function drawClaudeIcon(ctx, x, y, s) {
  ctx.save();
  drawSquircle(ctx, x, y, s);
  const bg = ctx.createLinearGradient(x, y, x + s, y + s);
  bg.addColorStop(0, '#E28562');
  bg.addColorStop(1, '#C96442');
  ctx.fillStyle = bg;
  ctx.fill();

  const cx = x + s * 0.5;
  const cy = y + s * 0.5;
  ctx.strokeStyle = '#FFFDF9';
  ctx.lineCap = 'round';
  const rays = 12;
  for (let i = 0; i < rays; i++) {
    const angle = (i * Math.PI * 2) / rays + 0.15;
    const len = i % 2 === 0 ? s * 0.32 : s * 0.24;
    ctx.lineWidth = i % 2 === 0 ? s * 0.068 : s * 0.05;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * s * 0.06, cy + Math.sin(angle) * s * 0.06);
    ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
    ctx.stroke();
  }
  ctx.restore();
}

// 4. Authentic Antigravity Icon (Sleek Dark Squircle + Glowing Multi-Color Orbital A-Spark)
function drawAntigravityIcon(ctx, x, y, s) {
  ctx.save();
  drawSquircle(ctx, x, y, s);
  const bg = ctx.createLinearGradient(x, y, x + s, y + s);
  bg.addColorStop(0, '#0b1021');
  bg.addColorStop(1, '#1a1f3d');
  ctx.fillStyle = bg;
  ctx.fill();

  const cx = x + s * 0.5;
  const cy = y + s * 0.52;

  // Floating luminous rainbow arc / A-curve
  const grad = ctx.createLinearGradient(x + s * 0.2, y + s * 0.8, x + s * 0.82, y + s * 0.2);
  grad.addColorStop(0, '#4285F4');
  grad.addColorStop(0.42, '#38bdf8');
  grad.addColorStop(0.75, '#a78bfa');
  grad.addColorStop(1, '#f472b6');

  ctx.strokeStyle = grad;
  ctx.lineWidth = s * 0.13;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x + s * 0.24, y + s * 0.74);
  ctx.quadraticCurveTo(cx, y + s * 0.08, x + s * 0.76, y + s * 0.74);
  ctx.stroke();

  // Floating glowing orb inside apex
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy + s * 0.1, s * 0.09, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// 5. Authentic Google Chrome Icon
function drawChromeIcon(ctx, x, y, s) {
  ctx.save();
  drawSquircle(ctx, x, y, s);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  const cx = x + s * 0.5;
  const cy = y + s * 0.5;
  const r = s * 0.38;

  // Red top sector
  ctx.fillStyle = '#EA4335';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, r, -Math.PI * 0.88, -Math.PI * 0.12);
  ctx.closePath();
  ctx.fill();

  // Yellow right-bottom sector
  ctx.fillStyle = '#FBBC05';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, r, -Math.PI * 0.12, Math.PI * 0.54);
  ctx.closePath();
  ctx.fill();

  // Green left-bottom sector
  ctx.fillStyle = '#34A853';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, r, Math.PI * 0.54, Math.PI * 1.12);
  ctx.closePath();
  ctx.fill();

  // White ring + Blue center orb
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.48, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#4285F4';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.38, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// 6. Authentic macOS Terminal Icon
function drawTerminalIcon(ctx, x, y, s) {
  ctx.save();
  drawSquircle(ctx, x, y, s);
  const rim = ctx.createLinearGradient(x, y, x, y + s);
  rim.addColorStop(0, '#e2e8f0');
  rim.addColorStop(1, '#94a3b8');
  ctx.fillStyle = rim;
  ctx.fill();

  const pad = s * 0.08;
  drawSquircle(ctx, x + pad, y + pad, s - pad * 2, s * 0.18);
  ctx.fillStyle = '#111318';
  ctx.fill();

  // >_ prompt
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = s * 0.075;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(x + s * 0.24, y + s * 0.3);
  ctx.lineTo(x + s * 0.43, y + s * 0.44);
  ctx.lineTo(x + s * 0.24, y + s * 0.58);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + s * 0.5, y + s * 0.58);
  ctx.lineTo(x + s * 0.72, y + s * 0.58);
  ctx.stroke();

  ctx.restore();
}

// 7. Authentic Zalo Icon
function drawZaloIcon(ctx, x, y, s) {
  ctx.save();
  drawSquircle(ctx, x, y, s);
  const bg = ctx.createLinearGradient(x, y, x + s, y + s);
  bg.addColorStop(0, '#1A8CFF');
  bg.addColorStop(1, '#005BE0');
  ctx.fillStyle = bg;
  ctx.fill();

  // White chat bubble inside
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(x + s * 0.52, y + s * 0.48, s * 0.36, s * 0.31, 0, 0, Math.PI * 2);
  ctx.fill();

  // Speech tail bottom-left
  ctx.beginPath();
  ctx.moveTo(x + s * 0.26, y + s * 0.65);
  ctx.lineTo(x + s * 0.18, y + s * 0.8);
  ctx.lineTo(x + s * 0.4, y + s * 0.74);
  ctx.closePath();
  ctx.fill();

  // Bold "Zalo" text inside bubble
  ctx.fillStyle = '#0068FF';
  ctx.font = `800 ${Math.round(s * 0.29)}px system-ui, -apple-system, BlinkMacSystemFont, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Zalo', x + s * 0.52, y + s * 0.49);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  ctx.restore();
}

function paintWallpaper(ctx, width, height, avatarImg, techImgs) {
  ctx.save();
  ctx.clearRect(0, 0, width, height);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // 1. Rich Vibrant macOS Retina Wallpaper
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#040712');
  bgGrad.addColorStop(0.45, '#0b1838');
  bgGrad.addColorStop(0.78, '#132859');
  bgGrad.addColorStop(1, '#09142c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Vivid Ambient Aurora Ribbons
  const aurora1 = ctx.createRadialGradient(
    width * 0.72,
    height * 0.46,
    60,
    width * 0.72,
    height * 0.46,
    880
  );
  aurora1.addColorStop(0, 'rgba(56, 189, 248, 0.44)');
  aurora1.addColorStop(0.46, 'rgba(99, 102, 241, 0.24)');
  aurora1.addColorStop(1, 'rgba(4, 7, 18, 0)');
  ctx.fillStyle = aurora1;
  ctx.fillRect(0, 0, width, height);

  const aurora2 = ctx.createRadialGradient(
    width * 0.16,
    height * 0.8,
    40,
    width * 0.16,
    height * 0.8,
    720
  );
  aurora2.addColorStop(0, 'rgba(139, 92, 246, 0.26)');
  aurora2.addColorStop(0.5, 'rgba(14, 165, 233, 0.12)');
  aurora2.addColorStop(1, 'rgba(4, 7, 18, 0)');
  ctx.fillStyle = aurora2;
  ctx.fillRect(0, 0, width, height);

  // 2. Crisp macOS Top Menu Bar
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(0, 0, width, 68);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fillRect(0, 68, width, 2);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 28px system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Tỉnh.OS', 54, 44);

  ctx.fillStyle = 'rgba(241, 245, 249, 0.72)';
  ctx.font = '500 25px system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Portfolio     Projects     Architecture', 214, 44);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#e0f2fe';
  ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('100%', width - 54, 44);
  ctx.textAlign = 'left';

  // 3. Larger, Higher Cutout Avatar Portrait (Unconstrained Right Side)
  if (avatarImg && avatarImg.naturalWidth > 0) {
    const targetH = 1560;
    const aspect = avatarImg.naturalWidth / avatarImg.naturalHeight;
    const targetW = targetH * aspect;
    const drawX = width * 0.74 - targetW * 0.5;
    const drawY = 82; // Raised higher right under the menu bar

    const temp = document.createElement('canvas');
    temp.width = Math.ceil(targetW);
    temp.height = Math.ceil(targetH);
    const tctx = temp.getContext('2d');
    if (tctx) {
      tctx.imageSmoothingEnabled = true;
      tctx.imageSmoothingQuality = 'high';
      tctx.filter = 'contrast(1.06) saturate(1.06) brightness(1.02)';
      tctx.drawImage(avatarImg, 0, 0, temp.width, temp.height);
      tctx.filter = 'none';

      // Soft bottom blend near dock
      tctx.globalCompositeOperation = 'destination-in';
      const fadeGrad = tctx.createLinearGradient(0, 0, 0, temp.height);
      fadeGrad.addColorStop(0, 'rgba(0,0,0,1)');
      fadeGrad.addColorStop(0.76, 'rgba(0,0,0,1)');
      fadeGrad.addColorStop(0.92, 'rgba(0,0,0,0.3)');
      fadeGrad.addColorStop(1, 'rgba(0,0,0,0)');
      tctx.fillStyle = fadeGrad;
      tctx.fillRect(0, 0, temp.width, temp.height);

      ctx.drawImage(temp, drawX, drawY);
    }
  }

  // 4. Clean Redesigned Left Editorial Layout (NO pill+dot cards!)
  // Eyebrow tracked label
  ctx.fillStyle = '#38bdf8';
  ctx.font = '700 28px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText('FULLSTACK SOFTWARE ENGINEER', 136, 360);

  // Main Display Name (Bold & High-Impact)
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 138px system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Lê Hoàng', 136, 524);
  ctx.fillText('Quách Tỉnh', 136, 672);
  ctx.restore();

  // Clean Subtitle Line
  ctx.fillStyle = 'rgba(226, 232, 240, 0.82)';
  ctx.font = '500 36px system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Distributed Systems  ·  Cloud  ·  Real-time Web', 136, 756);

  // Subtle Gradient Accent Line
  const barGrad = ctx.createLinearGradient(136, 810, 740, 810);
  barGrad.addColorStop(0, '#38bdf8');
  barGrad.addColorStop(0.6, '#818cf8');
  barGrad.addColorStop(1, 'rgba(129, 140, 248, 0)');
  ctx.fillStyle = barGrad;
  ctx.fillRect(136, 808, 620, 4);

  // Pure Tech Icons Row (NO rounded dot+text chips!)
  const tileSize = 104;
  const tileGap = 28;
  const rowY = 874;
  TECH_ICON_URLS.forEach((item, i) => {
    const tx = 136 + i * (tileSize + tileGap);
    drawSquircle(ctx, tx, rowY, tileSize, 26);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.09)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    const loaded = techImgs[item.name];
    if (loaded && loaded.naturalWidth > 0) {
      const pad = 20;
      ctx.drawImage(loaded, tx + pad, rowY + pad, tileSize - pad * 2, tileSize - pad * 2);
    }
  });

  // 5. Authentic macOS Frosted Glass Dock (Finder, VS Code, Claude, Antigravity, Chrome, Terminal, Zalo)
  const dockIcons = [
    { draw: drawFinderIcon, active: true },
    { draw: drawVSCodeIcon, active: true },
    { draw: drawClaudeIcon, active: true },
    { draw: drawAntigravityIcon, active: true },
    { draw: drawChromeIcon, active: true },
    { draw: drawTerminalIcon, active: false },
    { draw: drawZaloIcon, active: false },
  ];

  const iconS = 82;
  const iconGap = 28;
  const dockPadX = 36;
  const dockW = dockIcons.length * iconS + (dockIcons.length - 1) * iconGap + dockPadX * 2;
  const dockH = 122;
  const dockX = (width - dockW) / 2;
  const dockY = height - dockH - 34;

  // Frosted Glass Dock Backing
  drawRoundedRect(ctx, dockX, dockY, dockW, dockH, 34);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.62)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  dockIcons.forEach((app, idx) => {
    const ix = dockX + dockPadX + idx * (iconS + iconGap);
    const iy = dockY + 14;

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    app.draw(ctx, ix, iy, iconS);
    ctx.restore();

    // Subtle macOS running app indicator dot
    if (app.active) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(ix + iconS / 2, dockY + dockH - 11, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  ctx.restore();
}

export function createMacbookScreenTexture() {
  const width = 2560;
  const height = 1600;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  let currentAvatar = null;
  const techImgs = {};

  if (ctx) {
    paintWallpaper(ctx, width, height, null, techImgs);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = true;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = 16;
  texture.needsUpdate = true;

  const loadAvatar = (avatarUrl = '/assets/images/avatar-cutout.png') => {
    let cancelled = false;
    const repaint = () => {
      if (cancelled || !ctx) return;
      paintWallpaper(ctx, width, height, currentAvatar, techImgs);
      texture.needsUpdate = true;
    };

    const avatar = new Image();
    avatar.crossOrigin = 'anonymous';
    avatar.onload = () => {
      currentAvatar = avatar;
      repaint();
    };
    avatar.src = avatarUrl;

    TECH_ICON_URLS.forEach((item) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        techImgs[item.name] = img;
        repaint();
      };
      img.src = item.url;
    });

    return () => {
      cancelled = true;
    };
  };

  return {
    texture,
    loadAvatar,
    dispose: () => {
      texture.dispose();
    },
  };
}
