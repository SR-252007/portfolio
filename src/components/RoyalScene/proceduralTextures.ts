import * as THREE from 'three';

function createCanvas(size = 256) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

/** Ivory-white eagle feather texture with soft layered plume shading */
export function createWhiteFeatherTexture(): THREE.CanvasTexture {
  const c = createCanvas(256);
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#f8f4ea');
  grad.addColorStop(0.55, '#ede4d2');
  grad.addColorStop(1, '#d7cbb4');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle layered feather barbs
  ctx.strokeStyle = 'rgba(130, 114, 88, 0.16)';
  ctx.lineWidth = 1.5;
  for (let row = 0; row < 16; row++) {
    const y = row * 16;
    for (let col = 0; col < 10; col++) {
      const x = col * 28 + (row % 2) * 14;
      ctx.beginPath();
      ctx.ellipse(x, y, 12, 16, 0, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Warm golden-amber lion coat texture matching the Griffin reference */
export function createLionFurTexture(): THREE.CanvasTexture {
  const c = createCanvas(256);
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#c88342');
  grad.addColorStop(0.5, '#a8652e');
  grad.addColorStop(1, '#7e461f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Fine fur strokes
  for (let i = 0; i < 650; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const len = 8 + Math.random() * 14;
    ctx.strokeStyle =
      i % 2 === 0 ? 'rgba(232, 179, 108, 0.18)' : 'rgba(78, 39, 16, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 4, y + len);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Deep Royal Navy primary flight feather texture matching the Griffin reference wings */
export function createNavyFeatherTexture(): THREE.CanvasTexture {
  const c = createCanvas(256);
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#2a4d6d');
  grad.addColorStop(0.45, '#13284a');
  grad.addColorStop(1, '#09142b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Central shaft & diagonal vanes
  ctx.strokeStyle = 'rgba(200, 167, 94, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(128, 0);
  ctx.lineTo(128, 256);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(130, 175, 210, 0.14)';
  ctx.lineWidth = 1.2;
  for (let y = 8; y < 256; y += 7) {
    ctx.beginPath();
    ctx.moveTo(128, y);
    ctx.lineTo(12, y + 18);
    ctx.moveTo(128, y);
    ctx.lineTo(244, y + 18);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
