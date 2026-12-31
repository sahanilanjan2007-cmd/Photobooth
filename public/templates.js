/**
 * StripTemplates — 8 high-resolution 4-photo strip templates
 * Includes the 3 user-provided reference templates + 5 designer templates.
 */

const STRIP_TEMPLATES = [
  {
    id: 'rainbow-stars',
    name: 'Rainbow Starry Dream',
    tag: 'Reference • Pastel Stars',
    swatch: 'linear-gradient(135deg, #62c8ff, #f7a8d8, #a8f0c6, #ffb88c)',
    defaultCaption: 'MOOD SHOT'
  },
  {
    id: 'film-35mm',
    name: 'Classic 35mm Film',
    tag: 'Reference • Cinema Strip',
    swatch: 'repeating-linear-gradient(90deg, #1b1918 0 14px, #35312e 14px 18px)',
    defaultCaption: '35MM MOOD'
  },
  {
    id: 'festive-red',
    name: 'Festive Anniversary',
    tag: 'Reference • Crimson Sparkle',
    swatch: 'linear-gradient(160deg, #b81414, #d92323, #8c0c0c)',
    defaultCaption: 'HAPPY Anniversary'
  },
  {
    id: 'minimal-white',
    name: 'Minimalist Polaroid',
    tag: 'Designer • Gallery White',
    swatch: 'linear-gradient(135deg, #ffffff, #eef0f5)',
    defaultCaption: 'MOOD SHOT STUDIO'
  },
  {
    id: 'y2k-pink',
    name: 'Retro Y2K Pink',
    tag: 'Designer • Cyber Cute',
    swatch: 'linear-gradient(135deg, #ff70b8, #ffb3dc, #ff4da6)',
    defaultCaption: 'Y2K MOOD ♥'
  },
  {
    id: 'neon-noir',
    name: 'Midnight Neon Noir',
    tag: 'Designer • Cyber Glow',
    swatch: 'linear-gradient(135deg, #090b16, #191538, #090b16)',
    defaultCaption: 'AFTER HOURS'
  },
  {
    id: 'sage-gold',
    name: 'Botanical Sage & Gold',
    tag: 'Designer • Elegant Foil',
    swatch: 'linear-gradient(135deg, #8aa68e, #b7cbb9)',
    defaultCaption: 'GOLDEN MEMORIES'
  },
  {
    id: 'checker-pop',
    name: 'Checkerboard Pop',
    tag: 'Designer • Street Pop',
    swatch: 'repeating-conic-gradient(#141414 0% 25%, #fff6df 0% 50%) 50% / 18px 18px',
    defaultCaption: 'POP MOOD!'
  },
  {
    id: 'spider-night',
    name: 'Hero Night Skyline',
    tag: 'Reference • Comic Night',
    swatch: 'linear-gradient(160deg, #1e1b4b, #312e81, #0f172a)',
    defaultCaption: 'HERO MOOD'
  },
  {
    id: 'sunny-clouds',
    name: 'Sunny Sky & Clouds',
    tag: 'Reference • Daydream Sky',
    swatch: 'linear-gradient(180deg, #bfe9ff 0%, #9cdbff 65%, #ffffff 100%)',
    defaultCaption: 'SUNNY MOOD'
  },
  {
    id: 'floral-lace',
    name: 'Vintage Floral Lace',
    tag: 'Reference • Lace Negative',
    swatch: 'linear-gradient(90deg, #d8c7c7 0 18%, #3c1e22 18% 82%, #d8c7c7 82% 100%)',
    defaultCaption: 'TIMELESS MOOD'
  },
  {
    id: 'kawaii-bow',
    name: 'Kawaii Pink Bow',
    tag: 'Reference • Sweet Ribbon',
    swatch: 'radial-gradient(circle, #ff99cc 20%, #ffd6eb 21%) 0 0 / 16px 16px',
    defaultCaption: 'SWEET MEMORIES'
  },
  {
    id: 'aurora-glow',
    name: 'Aurora Borealis',
    tag: 'Designer • Northern Lights',
    swatch: 'linear-gradient(135deg, #064e3b, #0284c7, #6d28d9)',
    defaultCaption: 'AURORA NIGHTS'
  },
  {
    id: 'confetti-party',
    name: 'Golden Confetti',
    tag: 'Designer • Party Bash',
    swatch: 'linear-gradient(135deg, #18181b, #27272a)',
    defaultCaption: 'CELEBRATE!'
  },
  {
    id: 'pink-gingham-coquette',
    name: 'Pink Gingham Coquette',
    tag: 'Pinterest • Ribbon & Bunny',
    swatch: 'repeating-conic-gradient(#f5b7ca 0% 25%, #ffffff 0% 50%) 0 0 / 16px 16px',
    defaultCaption: 'COQUETTE MOOD'
  },
  {
    id: 'apple-stripes',
    name: 'Gingham Apple Stripes',
    tag: 'Pinterest • Retro Apple',
    swatch: 'repeating-linear-gradient(90deg, #faf7ec 0 12px, #d7eaf3 12px 24px)',
    defaultCaption: 'APPLE SWEET'
  },
  {
    id: 'blue-gingham',
    name: 'Blue Gingham System',
    tag: 'Pinterest • Denim & Bunny',
    swatch: 'repeating-conic-gradient(#a6c8eb 0% 25%, #ffffff 0% 50%) 0 0 / 16px 16px',
    defaultCaption: 'BLUE COLOR SYSTEM'
  },
  {
    id: 'ios-photo-cards',
    name: 'Today 8:15 PM Cards',
    tag: 'Pinterest • iOS Memories',
    swatch: 'linear-gradient(135deg, #efefef, #dcdcdc)',
    defaultCaption: 'TODAY • 8:15 PM'
  },
  // 12 Illustrated Templates (from uploaded PDFs)
  {
    id: 'pastel-scallop-ribbon',
    name: 'Pastel Scallop Ribbon',
    tag: '1×4 Strip • Scallop & Bows',
    swatch: 'linear-gradient(180deg, #fbcfe8 0%, #fef08a 33%, #bae6fd 66%, #a7f3d0 100%)',
    defaultCaption: 'SWEET DAY',
    layoutType: '1x4'
  },
  {
    id: 'retro-fruit-checker',
    name: 'Retro Fruit Checker',
    tag: '1×4 Strip • Strawberry & Cherry',
    swatch: 'linear-gradient(135deg, #fb923c, #ec4899, #14b8a6, #facc15)',
    defaultCaption: 'BERRY CUTE',
    layoutType: '1x4'
  },
  {
    id: 'pink-love-letters',
    name: 'Pink Love Letters',
    tag: '1×4 Strip • Hearts & Roses',
    swatch: 'linear-gradient(180deg, #fce7f3, #fbcfe8, #f9a8d4)',
    defaultCaption: 'LOVE NOTES',
    layoutType: '1x4'
  },
  {
    id: 'crimson-birds-roses',
    name: 'Crimson Birds & Roses',
    tag: '1×4 Strip • Pearl & Flowers',
    swatch: 'linear-gradient(160deg, #db2777, #f43f5e, #fb923c)',
    defaultCaption: 'ROMANTIC MOOD',
    layoutType: '1x4'
  },
  {
    id: 'happy-sunshine-friends',
    name: 'Happy Sunshine Friends',
    tag: '1×4 Strip • Rainbow & Paws',
    swatch: 'linear-gradient(180deg, #fef9c3, #e0f2fe, #ccfbf1)',
    defaultCaption: 'GOOD VIBES',
    layoutType: '1x4'
  },
  {
    id: 'pastel-kitten-camera',
    name: 'Pastel Kitten & Camera',
    tag: '2×2 Grid • Clouds & Paws',
    swatch: 'linear-gradient(135deg, #fce7f3, #e9d5ff, #dbeafe)',
    defaultCaption: 'MEOW & FLASH',
    layoutType: '2x2'
  },
  {
    id: 'bear-bakery-cafe',
    name: 'Bear Bakery Cafe',
    tag: '2×2 Grid • Beige Gingham',
    swatch: 'repeating-conic-gradient(#e7d3be 0% 25%, #fdf6ee 0% 50%) 0 0 / 16px 16px',
    defaultCaption: 'BAKERY MOOD',
    layoutType: '2x2'
  },
  {
    id: 'y2k-bunny-flipphone',
    name: 'Y2K Bunny Flip-Phone',
    tag: '1×4 Strip • Pink Checker',
    swatch: 'linear-gradient(135deg, #fbcfe8, #bae6fd, #e9d5ff)',
    defaultCaption: 'Y2K VIBES',
    layoutType: '1x4'
  },
  {
    id: 'cottagecore-frog',
    name: 'Cottagecore Frog & Leaf',
    tag: '2×2 Grid • Mushrooms & Bees',
    swatch: 'linear-gradient(180deg, #dcfce7, #d1fae5)',
    defaultCaption: 'FROG GARDEN',
    layoutType: '2x2'
  },
  {
    id: 'red-bow-kitty-milk',
    name: 'Red Bow Kitty & Milk',
    tag: '2×2 Grid • Polka & Gingham',
    swatch: 'linear-gradient(135deg, #dbeafe 0 50%, #fecdd3 50% 100%)',
    defaultCaption: 'KITTY CLUB',
    layoutType: '2x2'
  },
  {
    id: 'sky-blue-robocat',
    name: 'Sky-Blue Robo-Cat',
    tag: '2×2 Grid • Clouds & Bells',
    swatch: 'linear-gradient(180deg, #7dd3fc, #38bdf8, #bae6fd)',
    defaultCaption: 'FUTURE FRIENDS',
    layoutType: '2x2'
  },
  {
    id: 'sakura-cat-cloudpup',
    name: 'Sakura Cat & Cloud Pup',
    tag: '2×2 Grid • Twilight Pastel',
    swatch: 'linear-gradient(135deg, #e9d5ff, #fce7f3, #dbeafe)',
    defaultCaption: 'DREAMY SAKURA',
    layoutType: '2x2'
  }
];

function drawStar(ctx, cx, cy, outerR, innerR, points = 5, fill = '#ffffff') {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / points) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImage(ctx, img, x, y, w, h) {
  const imgRatio = img.width / img.height;
  const boxRatio = w / h;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

// Deterministic pseudo-random helper so stars/sparkles don't flicker on redraw
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function drawGingham(ctx, W, H, lightHex, darkHex, size = 22) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += size) {
    if ((y / size) % 2 === 0) {
      ctx.fillStyle = lightHex;
      ctx.fillRect(0, y, W, size);
    }
  }
  for (let x = 0; x < W; x += size) {
    if ((x / size) % 2 === 0) {
      ctx.fillStyle = darkHex;
      ctx.fillRect(x, 0, size, H);
    }
  }
}

function drawSatinBow(ctx, cx, cy, color, highlight, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  // Tails
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-4, 4); ctx.lineTo(-22, 34); ctx.lineTo(-8, 28); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(4, 4); ctx.lineTo(22, 34); ctx.lineTo(8, 28); ctx.closePath(); ctx.fill();
  // Loops
  ctx.beginPath();
  ctx.ellipse(-20, -2, 20, 13, -0.35, 0, Math.PI * 2);
  ctx.ellipse(20, -2, 20, 13, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = highlight;
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMiniCamera(ctx, cx, cy, bodyColor, accentColor) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = bodyColor;
  drawRoundedRect(ctx, -28, -18, 56, 36, 9);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(0, 1, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = accentColor;
  ctx.beginPath(); ctx.arc(0, 1, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = accentColor;
  ctx.fillRect(14, -13, 8, 5);
  ctx.restore();
}

function drawGinghamApple(ctx, cx, cy, r = 24) {
  ctx.save();
  ctx.translate(cx, cy);
  // Apple body
  ctx.fillStyle = '#dc6b57';
  ctx.beginPath();
  ctx.arc(-r * 0.32, 0, r * 0.72, 0, Math.PI * 2);
  ctx.arc(r * 0.32, 0, r * 0.72, 0, Math.PI * 2);
  ctx.fill();
  // Gingham grid inside apple
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2;
  for (let i = -r; i <= r; i += 7) {
    ctx.beginPath(); ctx.moveTo(i, -r * 0.65); ctx.lineTo(i, r * 0.65); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r * 0.85, i); ctx.lineTo(r * 0.85, i); ctx.stroke();
  }
  // Leaf + stem
  ctx.strokeStyle = '#7c4a2d';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0, -r * 0.55); ctx.lineTo(3, -r * 0.95); ctx.stroke();
  ctx.fillStyle = '#9ac962';
  ctx.beginPath(); ctx.ellipse(9, -r * 0.78, 8, 4, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawChromeStar(ctx, cx, cy, r = 34) {
  ctx.save();
  ctx.translate(cx, cy);
  const grad = ctx.createLinearGradient(-r, -r, r, r);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.35, '#9ca3af');
  grad.addColorStop(0.65, '#4b5563');
  grad.addColorStop(1, '#f3f4f6');
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 10;
  drawStar(ctx, 0, 0, r, r * 0.48, 5, grad);
  ctx.restore();
}

const OVERLAY_CACHE = new Map();

function drawOverlayIfReady(ctx, overlayImageUrl, W, H, onReady) {
  if (!overlayImageUrl) return;
  const cached = OVERLAY_CACHE.get(overlayImageUrl);
  if (cached && cached.complete && cached.naturalWidth > 0) {
    ctx.drawImage(cached, 0, 0, W, H);
    return;
  }
  if (!cached) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (typeof onReady === 'function') onReady();
    };
    img.src = overlayImageUrl;
    OVERLAY_CACHE.set(overlayImageUrl, img);
  }
}

function getLayoutConfig(layout, templateId) {
  const mode = layout || '1x4';
  const sidePad = templateId === 'film-35mm' ? 92 : 56;

  if (mode === '2x2') {
    const W = 980;
    const H = 1220;
    const padX = templateId === 'film-35mm' ? 88 : 56;
    const gap = 28;
    const topOffset = 100;
    const slotW = (W - padX * 2 - gap) / 2;
    const slotH = 440;
    return {
      W,
      H,
      slots: [
        { x: padX, y: topOffset, w: slotW, h: slotH },
        { x: padX + slotW + gap, y: topOffset, w: slotW, h: slotH },
        { x: padX, y: topOffset + slotH + gap, w: slotW, h: slotH },
        { x: padX + slotW + gap, y: topOffset + slotH + gap, w: slotW, h: slotH }
      ],
      footerY: topOffset + slotH * 2 + gap + 68
    };
  }

  if (mode === '1x2') {
    const W = 600;
    const H = 980;
    const slotW = W - sidePad * 2;
    const slotH = 360;
    const gap = 36;
    const topOffset = 72;
    return {
      W,
      H,
      slots: [
        { x: sidePad, y: topOffset, w: slotW, h: slotH },
        { x: sidePad, y: topOffset + slotH + gap, w: slotW, h: slotH }
      ],
      footerY: topOffset + slotH * 2 + gap + 68
    };
  }

  if (mode === '1x1') {
    const W = 720;
    const H = 860;
    const pad = templateId === 'film-35mm' ? 92 : 56;
    const slotW = W - pad * 2;
    const slotH = 600;
    const topOffset = 68;
    return {
      W,
      H,
      slots: [{ x: pad, y: topOffset, w: slotW, h: slotH }],
      footerY: topOffset + slotH + 80
    };
  }

  // Default: 1x4 vertical strip
  const W = 600;
  const H = 1760;
  const slotW = W - sidePad * 2;
  const slotH = 340;
  const slotGap = 32;
  const topOffset = 68;
  return {
    W,
    H,
    slots: [0, 1, 2, 3].map((i) => ({
      x: sidePad,
      y: topOffset + i * (slotH + slotGap),
      w: slotW,
      h: slotH
    })),
    footerY: topOffset + 4 * (slotH + slotGap) + 64
  };
}

function drawEmojiScatter(ctx, emojis, positions, size = 34) {
  ctx.save();
  ctx.font = `${size}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  positions.forEach(([x, y], i) => {
    ctx.fillText(emojis[i % emojis.length], x, y);
  });
  ctx.restore();
}

const CUTOUT_CACHE = new Map();

function getKeyedTemplateCanvas(img, overlayImageUrl, slotBoxes, W, H) {
  const mode = slotBoxes.cutoutMode === 'dark' ? 'dark' : 'light';
  const cacheKey = `${overlayImageUrl}|${mode}|${W}x${H}`;
  if (CUTOUT_CACHE.has(cacheKey)) {
    return CUTOUT_CACHE.get(cacheKey);
  }
  const off = document.createElement('canvas');
  off.width = W;
  off.height = H;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0, W, H);

  try {
    // Only key out white (or black) pixels strictly INSIDE each slot rectangle
    // so white clouds/bunnies/borders and ALL corner artwork remain 100% intact on top!
    slotBoxes.slots.forEach((box) => {
      const rx = Math.max(0, Math.floor(box.x * W));
      const ry = Math.max(0, Math.floor(box.y * H));
      const rw = Math.min(W - rx, Math.ceil(box.w * W));
      const rh = Math.min(H - ry, Math.ceil(box.h * H));
      if (rw <= 0 || rh <= 0) return;

      const imgData = octx.getImageData(rx, ry, rw, rh);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        if (mode === 'dark') {
          const maxC = Math.max(r, g, b);
          if (maxC <= 26) {
            d[i + 3] = 0;
          } else if (maxC <= 46) {
            d[i + 3] = Math.round(((maxC - 26) / 20) * 255);
          }
        } else {
          const minC = Math.min(r, g, b);
          if (minC >= 242) {
            d[i + 3] = 0;
          } else if (minC >= 224) {
            d[i + 3] = Math.round(((242 - minC) / 18) * 255);
          }
        }
      }
      octx.putImageData(imgData, rx, ry);
    });
  } catch {
    // Fallback if canvas tainted by CORS (returns unmodified image)
  }

  CUTOUT_CACHE.set(cacheKey, off);
  return off;
}

function renderPhotoStrip(canvas, { templateId, photos, caption, layout = '1x4', overlayImageUrl, slotBoxes, onOverlayLoaded }) {
  // Exact-artwork image template mode:
  // Draws captured photos inside each exact window, then composites keyed artwork ON TOP
  // so every corner bow, bear ear, ribbon, heart & border remains 100% crisp and uncovered!
  if (overlayImageUrl && slotBoxes && Array.isArray(slotBoxes.slots) && slotBoxes.slots.length) {
    const W = slotBoxes.w || 768;
    const H = slotBoxes.h || 1024;
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = slotBoxes.cutoutMode === 'dark' ? '#0b0c12' : '#ffffff';
    ctx.fillRect(0, 0, W, H);

    // 1. Draw captured photos underneath each slot rectangle
    slotBoxes.slots.forEach((box, idx) => {
      const photo = photos[idx];
      if (!photo) return;
      const sx = Math.max(0, Math.floor(box.x * W));
      const sy = Math.max(0, Math.floor(box.y * H));
      const sw = Math.min(W - sx, Math.ceil(box.w * W));
      const sh = Math.min(H - sy, Math.ceil(box.h * H));
      ctx.save();
      ctx.beginPath();
      ctx.rect(sx, sy, sw, sh);
      ctx.clip();
      drawCoverImage(ctx, photo, sx, sy, sw, sh);
      ctx.restore();
    });

    // 2. Composite exact keyed artwork RIGHT ON TOP (corners never covered!)
    const cached = OVERLAY_CACHE.get(overlayImageUrl);
    if (cached && cached.complete && cached.naturalWidth > 0) {
      const keyed = getKeyedTemplateCanvas(cached, overlayImageUrl, slotBoxes, W, H);
      ctx.drawImage(keyed, 0, 0, W, H);
    } else if (!cached) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (typeof onOverlayLoaded === 'function') onOverlayLoaded();
      };
      img.src = overlayImageUrl;
      OVERLAY_CACHE.set(overlayImageUrl, img);
    }
    return;
  }

  const cfg = getLayoutConfig(layout, templateId);
  if (canvas.width !== cfg.W || canvas.height !== cfg.H) {
    canvas.width = cfg.W;
    canvas.height = cfg.H;
  }
  const ctx = canvas.getContext('2d');
  const W = cfg.W;
  const H = cfg.H;
  const slots = cfg.slots;
  const footerY = cfg.footerY;
  ctx.clearRect(0, 0, W, H);

  const rand = seededRandom(42026);
  const dateLabel = new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  // 1. Background & Template Decorations
  if (templateId === 'rainbow-stars') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#5bc8ff');
    grad.addColorStop(0.22, '#c89bff');
    grad.addColorStop(0.42, '#ff9ec4');
    grad.addColorStop(0.62, '#a3f0c1');
    grad.addColorStop(0.82, '#ffbf9b');
    grad.addColorStop(1, '#78d9e8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 95; i++) {
      const sx = rand() * W;
      const sy = rand() * H;
      const r = 6 + rand() * 10;
      ctx.globalAlpha = 0.7 + rand() * 0.3;
      drawStar(ctx, sx, sy, r, r * 0.45, 5, '#ffffff');
    }
    ctx.globalAlpha = 1;
  } else if (templateId === 'film-35mm') {
    ctx.fillStyle = '#1b1817';
    ctx.fillRect(0, 0, W, H);

    // Sprocket holes down left and right sides
    const holeW = 42;
    const holeH = 30;
    const holeStep = 56;
    ctx.fillStyle = '#f3f4f6';
    for (let y = 26; y < H - 30; y += holeStep) {
      drawRoundedRect(ctx, 20, y, holeW, holeH, 6);
      ctx.fill();
      drawRoundedRect(ctx, W - 20 - holeW, y, holeW, holeH, 6);
      ctx.fill();
    }

    // Amber frame numbers like 4, 3A, 3, 2A
    const markers = ['4', '3A', '3', '2A'];
    ctx.fillStyle = '#e5a93c';
    ctx.font = 'bold 20px "Space Mono", monospace';
    ctx.textAlign = 'center';
    slots.forEach((s, idx) => {
      const cy = s.y + s.h / 2;
      ctx.fillText(markers[idx], 77, cy);
      ctx.fillText(markers[idx], W - 77, cy);
    });
  } else if (templateId === 'festive-red') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#c41616');
    grad.addColorStop(0.5, '#d61f1f');
    grad.addColorStop(1, '#990d0d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Snowflakes / sparkles
    for (let i = 0; i < 110; i++) {
      const sx = rand() * W;
      const sy = rand() * H;
      const r = 2 + rand() * 5;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.25 + rand() * 0.5})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (templateId === 'minimal-white') {
    ctx.fillStyle = '#fafafa';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 4;
    ctx.strokeRect(14, 14, W - 28, H - 28);
  } else if (templateId === 'y2k-pink') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#ff66b3');
    grad.addColorStop(0.5, '#ffa6d5');
    grad.addColorStop(1, '#ff4da6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Y2K grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < W; x += 30) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 30) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    for (let i = 0; i < 36; i++) {
      drawStar(ctx, rand() * W, rand() * H, 10, 3, 4, 'rgba(255,255,255,0.85)');
    }
  } else if (templateId === 'neon-noir') {
    ctx.fillStyle = '#090b14';
    ctx.fillRect(0, 0, W, H);

    const glow = ctx.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, H * 0.65);
    glow.addColorStop(0, 'rgba(124, 92, 255, 0.2)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
  } else if (templateId === 'sage-gold') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#96b099');
    grad.addColorStop(1, '#7c9980');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#e6c875';
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 22, W - 44, H - 44);
  } else if (templateId === 'checker-pop') {
    const cell = 30;
    for (let y = 0; y < H; y += cell) {
      for (let x = 0; x < W; x += cell) {
        const dark = ((x / cell) + (y / cell)) % 2 === 0;
        ctx.fillStyle = dark ? '#18181b' : '#fef3c7';
        ctx.fillRect(x, y, cell, cell);
      }
    }
  } else if (templateId === 'spider-night') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#17153b');
    grad.addColorStop(0.55, '#2b2763');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Subtle comic rays from top center
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
    for (let i = 0; i < 16; i++) {
      const a1 = (i * Math.PI) / 8;
      const a2 = a1 + 0.14;
      ctx.beginPath();
      ctx.moveTo(W / 2, 120);
      ctx.lineTo(W / 2 + Math.cos(a1) * 1900, 120 + Math.sin(a1) * 1900);
      ctx.lineTo(W / 2 + Math.cos(a2) * 1900, 120 + Math.sin(a2) * 1900);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Night stars
    for (let i = 0; i < 75; i++) {
      ctx.fillStyle = `rgba(255, 255, 255, ${0.35 + rand() * 0.6})`;
      ctx.beginPath();
      ctx.arc(rand() * W, rand() * (H - 220), 1.2 + rand() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Spiderweb arcs in top-right and bottom-left
    const drawWeb = (ox, oy, maxR) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
      ctx.lineWidth = 1.5;
      for (let r = 35; r <= maxR; r += 32) {
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + Math.cos(a) * maxR, oy + Math.sin(a) * maxR);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawWeb(W - 20, 20, 180);
    drawWeb(30, H - 150, 210);

    // City skyline silhouette at bottom
    const bWidths = [56, 70, 48, 82, 60, 74, 52, 86, 72];
    let bx = 0;
    bWidths.forEach((bw, idx) => {
      const bh = 110 + ((idx * 37) % 95);
      const by = H - bh;
      ctx.fillStyle = '#090d1a';
      ctx.fillRect(bx, by, bw - 3, bh);
      // Lit windows
      for (let wy = by + 12; wy < H - 16; wy += 18) {
        for (let wx = bx + 8; wx < bx + bw - 14; wx += 14) {
          if (rand() > 0.45) {
            ctx.fillStyle = rand() > 0.5 ? '#fde047' : '#e2e8f0';
            ctx.fillRect(wx, wy, 7, 10);
          }
        }
      }
      bx += bw;
    });
  } else if (templateId === 'sunny-clouds') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#bfe9ff');
    grad.addColorStop(1, '#98d8ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Hand-drawn golden sun in top-left
    ctx.save();
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(62, 56, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
      ctx.beginPath();
      ctx.moveTo(62 + Math.cos(a) * 66, 56 + Math.sin(a) * 66);
      ctx.lineTo(62 + Math.cos(a) * 92, 56 + Math.sin(a) * 92);
      ctx.stroke();
    }
    ctx.restore();

    // Bottom cloud bank
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 5;
    for (let cx = 20; cx <= W; cx += 72) {
      ctx.beginPath();
      ctx.arc(cx, H - 55, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillRect(0, H - 62, W, 62);
    ctx.restore();
  } else if (templateId === 'floral-lace') {
    ctx.fillStyle = '#381b20';
    ctx.fillRect(0, 0, W, H);

    // Ornate scalloped floral lace down left & right sides
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 244, 244, 0.72)';
    ctx.fillStyle = 'rgba(255, 244, 244, 0.18)';
    ctx.lineWidth = 2;
    for (let y = 26; y < H - 20; y += 44) {
      // Left lace medallion
      ctx.beginPath();
      ctx.arc(26, y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(26, y, 6, 0, Math.PI * 2);
      ctx.stroke();

      // Right lace medallion
      ctx.beginPath();
      ctx.arc(W - 26, y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(W - 26, y, 6, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Inner cream film strip
    ctx.fillStyle = '#faf7f5';
    ctx.fillRect(50, 28, W - 100, H - 56);
  } else if (templateId === 'kawaii-bow') {
    ctx.fillStyle = '#ffe4f2';
    ctx.fillRect(0, 0, W, H);

    // Polka dots
    ctx.fillStyle = 'rgba(255, 128, 191, 0.28)';
    for (let y = 20; y < H; y += 44) {
      for (let x = 20; x < W; x += 44) {
        ctx.beginPath();
        ctx.arc(x + ((y / 44) % 2 === 0 ? 0 : 22), y, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let i = 0; i < 32; i++) {
      drawStar(ctx, rand() * W, rand() * H, 9, 4, 4, '#ff66b3');
    }
  } else if (templateId === 'aurora-glow') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#042f2e');
    grad.addColorStop(0.45, '#075985');
    grad.addColorStop(0.8, '#4c1d95');
    grad.addColorStop(1, '#0f172a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const ribbon = ctx.createRadialGradient(W * 0.3, H * 0.35, 30, W * 0.5, H * 0.5, 600);
    ribbon.addColorStop(0, 'rgba(52, 211, 153, 0.35)');
    ribbon.addColorStop(0.6, 'rgba(56, 189, 248, 0.2)');
    ribbon.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = ribbon;
    ctx.fillRect(0, 0, W, H);
  } else if (templateId === 'confetti-party') {
    ctx.fillStyle = '#18181b';
    ctx.fillRect(0, 0, W, H);
    const colors = ['#facc15', '#ff4d8d', '#38bdf8', '#34d399', '#c084fc'];
    for (let i = 0; i < 140; i++) {
      ctx.save();
      ctx.translate(rand() * W, rand() * H);
      ctx.rotate(rand() * Math.PI);
      ctx.fillStyle = colors[Math.floor(rand() * colors.length)];
      ctx.fillRect(-7, -3, 14, 6);
      ctx.restore();
    }
  } else if (templateId === 'pink-gingham-coquette') {
    drawGingham(ctx, W, H, 'rgba(245, 183, 202, 0.5)', 'rgba(244, 143, 177, 0.45)', 22);
  } else if (templateId === 'apple-stripes') {
    ctx.fillStyle = '#faf7ec';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#dcecf4';
    for (let x = 0; x < W; x += 32) {
      ctx.fillRect(x, 0, 14, H);
    }
    // Scattered gingham apples around borders & bottom
    const appleSpots = [
      [115, 28, 22], [495, 42, 20], [32, 340, 22], [568, 520, 22],
      [34, 880, 22], [566, 1120, 22], [85, 1595, 26], [315, 1635, 26], [515, 1590, 24]
    ];
    appleSpots.forEach(([ax, ay, ar]) => drawGinghamApple(ctx, ax, ay, ar));
  } else if (templateId === 'blue-gingham') {
    drawGingham(ctx, W, H, 'rgba(166, 200, 235, 0.55)', 'rgba(134, 180, 228, 0.45)', 22);
  } else if (templateId === 'ios-photo-cards') {
    ctx.fillStyle = '#ededed';
    ctx.fillRect(0, 0, W, H);
    drawChromeStar(ctx, W - 55, H * 0.25, 42);
    drawChromeStar(ctx, 55, H * 0.72, 42);
  } else if (templateId === 'pastel-scallop-ribbon') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#ffe4f1');
    grad.addColorStop(0.35, '#fef9c3');
    grad.addColorStop(0.7, '#e0f2fe');
    grad.addColorStop(1, '#dcfce7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    const colors = ['#f9a8d4', '#fde047', '#93c5fd', '#86efac'];
    for (let x = 20; x < W; x += 48) {
      ctx.fillStyle = colors[(x / 48) % colors.length | 0];
      ctx.beginPath(); ctx.arc(x, 10, 22, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, H - 10, 22, 0, Math.PI * 2); ctx.fill();
    }
    for (let y = 24; y < H; y += 52) {
      ctx.fillStyle = colors[(y / 52) % colors.length | 0];
      ctx.beginPath(); ctx.arc(10, y, 20, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(W - 10, y, 20, 0, Math.PI * 2); ctx.fill();
    }
    drawEmojiScatter(ctx, ['🎀', '☁️', '⭐', '🌸', '💖'], [[40, 40], [W - 40, 44], [38, H * 0.5], [W - 38, H * 0.5], [44, H - 40], [W - 44, H - 40]], 30);
  } else if (templateId === 'retro-fruit-checker') {
    const c = 24;
    for (let y = 0; y < H; y += c) {
      for (let x = 0; x < W; x += c) {
        const edge = x < 42 || x > W - 42 || y < 42 || y > H - 42;
        if (edge) {
          ctx.fillStyle = ((x / c) + (y / c)) % 2 === 0 ? '#ec4899' : '#ffffff';
        } else {
          ctx.fillStyle = (Math.floor(y / 220) % 2 === 0) ? '#fb923c' : '#14b8a6';
        }
        ctx.fillRect(x, y, c, c);
      }
    }
    drawEmojiScatter(ctx, ['🍓', '🍒', '🌼', '🎀', '⭐', '☁️'], [[42, 42], [W - 44, 44], [34, H * 0.3], [W - 34, H * 0.5], [42, H * 0.75], [W - 42, H - 42]], 34);
  } else if (templateId === 'pink-love-letters') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#fce7f3');
    grad.addColorStop(0.5, '#fbcfe8');
    grad.addColorStop(1, '#f9a8d4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 5;
    ctx.strokeRect(18, 18, W - 36, H - 36);
    drawEmojiScatter(ctx, ['💌', '🌹', '🎀', '💖', '🏹', '✨'], [[42, 42], [W - 44, 42], [32, H * 0.33], [W - 32, H * 0.45], [32, H * 0.72], [W - 42, H - 42], [44, H - 42]], 32);
  } else if (templateId === 'crimson-birds-roses') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#db2777');
    grad.addColorStop(0.5, '#f43f5e');
    grad.addColorStop(1, '#fb923c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawEmojiScatter(ctx, ['🐦', '🌹', '💖', '🎀', '✨', '💌'], [[W / 2, 34], [40, 42], [W - 42, 42], [34, H * 0.4], [W - 34, H * 0.55], [46, H - 44], [W - 46, H - 44]], 34);
  } else if (templateId === 'happy-sunshine-friends') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#fef9c3');
    grad.addColorStop(0.5, '#e0f2fe');
    grad.addColorStop(1, '#ccfbf1');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawEmojiScatter(ctx, ['🌞', '🌈', '🐾', '😊', '🧸', '🐱', '🐶', '🎀'], [[48, 38], [W / 2, 32], [W - 48, 38], [32, H * 0.36], [W - 32, H * 0.36], [32, H * 0.7], [W - 32, H * 0.7], [60, H - 44], [W - 60, H - 44]], 34);
  } else if (templateId === 'pastel-kitten-camera') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#fce7f3');
    grad.addColorStop(0.5, '#e9d5ff');
    grad.addColorStop(1, '#dbeafe');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawEmojiScatter(ctx, ['🐱', '📸', '🐶', '🌈', '🍓', '☁️', '💖', '⭐'], [[110, 56], [W - 140, 56], [W - 70, 56], [36, H * 0.32], [W - 36, H * 0.45], [88, H - 56], [W - 88, H - 56]], 42);
  } else if (templateId === 'bear-bakery-cafe') {
    drawGingham(ctx, W, H, '#f4e8d8', '#ead7c1', 28);
    drawEmojiScatter(ctx, ['🧸', '🥐', '☕', '🍰', '🍓', '🎀', '🍞'], [[100, 56], [W - 100, 56], [38, H * 0.35], [W - 38, H * 0.45], [88, H - 52], [W - 88, H - 52], [W / 2, H * 0.5]], 42);
  } else if (templateId === 'y2k-bunny-flipphone') {
    drawGingham(ctx, W, H, '#fde4f2', '#fbcfe8', 22);
    const inner = ctx.createLinearGradient(34, 34, W - 34, H - 34);
    inner.addColorStop(0, '#fce7f3');
    inner.addColorStop(0.5, '#dbeafe');
    inner.addColorStop(1, '#f3e8ff');
    ctx.fillStyle = inner;
    ctx.fillRect(28, 28, W - 56, H - 56);
    drawEmojiScatter(ctx, ['🐰', '📱', '💿', '🦋', '📼', '🎀', '📸', '⭐'], [[46, 44], [W - 46, 44], [32, H * 0.35], [W - 32, H * 0.35], [32, H * 0.68], [W - 32, H * 0.68], [56, H - 44], [W - 56, H - 44]], 34);
  } else if (templateId === 'cottagecore-frog') {
    ctx.fillStyle = '#e0f2e1';
    ctx.fillRect(0, 0, W, H);
    drawEmojiScatter(ctx, ['🐸', '🍄', '🐝', '🌼', '🍓', '🐌', '🍀', '🎀'], [[110, 58], [W - 110, 58], [38, H * 0.36], [W - 38, H * 0.46], [88, H - 54], [W - 88, H - 54]], 42);
  } else if (templateId === 'red-bow-kitty-milk') {
    ctx.fillStyle = '#dbeafe';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    for (let y = 16; y < H; y += 34) {
      for (let x = 16; x < W; x += 34) {
        ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawEmojiScatter(ctx, ['🐱', '🎀', '🍎', '🥛', '📸', '🐾', '❤️'], [[110, 58], [W / 2, 60], [W - 100, 58], [38, H * 0.45], [W - 38, H * 0.45], [90, H - 56], [W - 90, H - 56]], 42);
  } else if (templateId === 'sky-blue-robocat') {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#5bbbff');
    grad.addColorStop(0.55, '#8bd2ff');
    grad.addColorStop(1, '#d6f1ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawEmojiScatter(ctx, ['🤖', '🔔', '☁️', '📸', '⭐', '🥞', '✨'], [[110, 58], [W - 110, 58], [38, H * 0.35], [W - 38, H * 0.35], [88, H - 56], [W - 88, H - 56], [W / 2, H * 0.5]], 42);
  } else if (templateId === 'sakura-cat-cloudpup') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#e9d5ff');
    grad.addColorStop(0.45, '#fce7f3');
    grad.addColorStop(1, '#dbeafe');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    drawEmojiScatter(ctx, ['🌸', '🐱', '🐶', '🌙', '📸', '☁️', '✨', '🎀'], [[110, 58], [W - 110, 58], [38, H * 0.42], [W - 38, H * 0.42], [90, H - 54], [W - 90, H - 54], [W / 2, H * 0.5]], 42);
  }

  // 2. Draw 4 Photo Slots
  slots.forEach((slot, idx) => {
    const photo = photos[idx];
    ctx.save();

    // Frame outer border
    if (templateId === 'neon-noir') {
      ctx.shadowColor = idx % 2 === 0 ? '#00f0ff' : '#ff2e93';
      ctx.shadowBlur = 18;
      ctx.fillStyle = idx % 2 === 0 ? '#00f0ff' : '#ff2e93';
      ctx.fillRect(slot.x - 5, slot.y - 5, slot.w + 10, slot.h + 10);
      ctx.shadowBlur = 0;
    } else if (templateId === 'festive-red') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(slot.x - 8, slot.y - 8, slot.w + 16, slot.h + 16);
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 2;
      ctx.strokeRect(slot.x - 4, slot.y - 4, slot.w + 8, slot.h + 8);
    } else if (templateId === 'checker-pop') {
      ctx.fillStyle = idx % 2 === 0 ? '#ff4d8d' : '#facc15';
      ctx.fillRect(slot.x - 10, slot.y - 10, slot.w + 20, slot.h + 20);
    } else if (templateId === 'sage-gold') {
      ctx.fillStyle = '#e6c875';
      ctx.fillRect(slot.x - 5, slot.y - 5, slot.w + 10, slot.h + 10);
    } else if (templateId === 'minimal-white') {
      ctx.shadowColor = 'rgba(0,0,0,0.12)';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(slot.x - 4, slot.y - 4, slot.w + 8, slot.h + 8);
      ctx.shadowBlur = 0;
    } else if (templateId === 'spider-night') {
      drawRoundedRect(ctx, slot.x - 5, slot.y - 5, slot.w + 10, slot.h + 10, 22);
      ctx.fillStyle = '#e11d48';
      ctx.fill();
      drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 18);
      ctx.clip();
    } else if (templateId === 'sunny-clouds') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(slot.x - 6, slot.y - 6, slot.w + 12, slot.h + 12);
    } else if (templateId === 'floral-lace') {
      ctx.fillStyle = '#261417';
      ctx.fillRect(slot.x - 3, slot.y - 3, slot.w + 6, slot.h + 6);
    } else if (templateId === 'kawaii-bow') {
      ctx.fillStyle = '#ff85c0';
      ctx.fillRect(slot.x - 8, slot.y - 8, slot.w + 16, slot.h + 16);
    } else if (templateId === 'aurora-glow') {
      ctx.shadowColor = '#34d399';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#5eead4';
      ctx.fillRect(slot.x - 4, slot.y - 4, slot.w + 8, slot.h + 8);
      ctx.shadowBlur = 0;
    } else if (templateId === 'confetti-party') {
      ctx.fillStyle = '#facc15';
      ctx.fillRect(slot.x - 7, slot.y - 7, slot.w + 14, slot.h + 14);
    } else if (templateId === 'pink-gingham-coquette') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(slot.x - 6, slot.y - 6, slot.w + 12, slot.h + 12);
    } else if (templateId === 'apple-stripes') {
      drawRoundedRect(ctx, slot.x - 5, slot.y - 5, slot.w + 10, slot.h + 10, 34);
      ctx.fillStyle = '#d97a63';
      ctx.fill();
      drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 30);
      ctx.clip();
    } else if (templateId === 'blue-gingham') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(slot.x - 6, slot.y - 6, slot.w + 12, slot.h + 12);
    } else if (templateId === 'ios-photo-cards') {
      const angle = idx % 2 === 0 ? -0.025 : 0.025;
      ctx.translate(slot.x + slot.w / 2, slot.y + slot.h / 2);
      ctx.rotate(angle);
      ctx.translate(-(slot.x + slot.w / 2), -(slot.y + slot.h / 2));
      ctx.shadowColor = 'rgba(0,0,0,0.14)';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(slot.x - 10, slot.y - 36, slot.w + 20, slot.h + 68);
      ctx.shadowBlur = 0;

      // iOS top bar: <  Today / 8:15 PM  Edit
      ctx.fillStyle = '#007aff';
      ctx.font = '600 18px "Outfit", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('‹', slot.x, slot.y - 12);
      ctx.textAlign = 'right';
      ctx.font = '500 14px "Outfit", sans-serif';
      ctx.fillText('Edit', slot.x + slot.w, slot.y - 13);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#111827';
      ctx.font = '700 13px "Outfit", sans-serif';
      ctx.fillText('Today', slot.x + slot.w / 2, slot.y - 19);
      ctx.fillStyle = '#6b7280';
      ctx.font = '500 10px "Outfit", sans-serif';
      ctx.fillText('8:15 PM', slot.x + slot.w / 2, slot.y - 7);

      // iOS bottom bar: Share  ♡  Trash
      ctx.fillStyle = '#007aff';
      ctx.font = '15px "Outfit", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('↑', slot.x + 6, slot.y + slot.h + 22);
      ctx.textAlign = 'center';
      ctx.fillText('♡', slot.x + slot.w / 2, slot.y + slot.h + 22);
      ctx.textAlign = 'right';
      ctx.fillText('🗑', slot.x + slot.w - 6, slot.y + slot.h + 22);
    } else if (templateId !== 'film-35mm') {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(slot.x - 6, slot.y - 6, slot.w + 12, slot.h + 12);
    }

    // Slot interior
    if (photo) {
      drawCoverImage(ctx, photo, slot.x, slot.y, slot.w, slot.h);
    } else {
      ctx.fillStyle = templateId === 'minimal-white' ? '#f1f5f9' : '#1f2330';
      ctx.fillRect(slot.x, slot.y, slot.w, slot.h);
      ctx.fillStyle = templateId === 'minimal-white' ? '#94a3b8' : 'rgba(255,255,255,0.45)';
      ctx.font = 'bold 28px "Outfit", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(`SHOT ${idx + 1}`, slot.x + slot.w / 2, slot.y + slot.h / 2);
    }

    ctx.restore();

    // Post-slot overlay accents for Sunny Clouds, Kawaii Bow & Floral Lace
    if (templateId === 'sunny-clouds') {
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 4;
      const sideX = idx % 2 === 0 ? slot.x - 6 : slot.x + slot.w + 6;
      const cloudY = slot.y + slot.h - 24;
      ctx.beginPath();
      ctx.arc(sideX, cloudY, 26, 0, Math.PI * 2);
      ctx.arc(sideX + (idx % 2 === 0 ? 22 : -22), cloudY + 10, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (templateId === 'kawaii-bow') {
      ctx.save();
      const bx = idx % 2 === 0 ? slot.x + 12 : slot.x + slot.w - 12;
      const by = slot.y - 2;
      ctx.fillStyle = '#ff3399';
      ctx.beginPath();
      ctx.ellipse(bx - 12, by, 12, 8, -0.3, 0, Math.PI * 2);
      ctx.ellipse(bx + 12, by, 12, 8, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe4f2';
      ctx.beginPath();
      ctx.arc(bx, by, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (templateId === 'floral-lace') {
      ctx.save();
      ctx.translate(W - 56, slot.y + slot.h / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = '#78716c';
      ctx.font = 'bold 10px "Space Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('FILM NEGATIVE', 0, 0);
      ctx.restore();
    } else if (templateId === 'pink-gingham-coquette') {
      if (idx === 0) {
        drawSatinBow(ctx, slot.x + slot.w - 28, slot.y - 8, '#f9a8d4', '#fdf2f8', 1.15);
      } else if (idx === 1) {
        drawSatinBow(ctx, slot.x + 22, slot.y - 6, '#f472b6', '#fce7f3', 1.2);
        drawMiniCamera(ctx, slot.x + slot.w - 30, slot.y - 12, '#fbcfe8', '#ec4899');
      } else if (idx === 2) {
        drawStar(ctx, slot.x + 14, slot.y - 6, 30, 14, 5, '#ec4899');
        drawStar(ctx, slot.x + 36, slot.y + 16, 16, 7, 5, '#f9a8d4');
      }
    } else if (templateId === 'blue-gingham') {
      if (idx === 0) {
        drawStar(ctx, slot.x + 10, slot.y + 8, 28, 13, 5, '#4b7bec');
        drawMiniCamera(ctx, slot.x + slot.w - 24, slot.y - 6, '#dbeafe', '#2563eb');
      } else if (idx === 1) {
        drawSatinBow(ctx, slot.x + 18, slot.y - 4, '#60a5fa', '#eff6ff', 1.15);
      } else if (idx === 3) {
        drawStar(ctx, slot.x + slot.w - 16, slot.y + slot.h - 4, 28, 13, 5, '#3b82f6');
      }
      // "Blue color system" label strip under frame
      ctx.save();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(W / 2 - 86, slot.y + slot.h + 4, 172, 22);
      ctx.fillStyle = '#60a5fa';
      ctx.font = 'italic 600 13px "Cormorant Garamond", serif';
      ctx.textAlign = 'center';
      ctx.fillText('Blue color system', W / 2, slot.y + slot.h + 19);
      ctx.restore();
    }
  });

  // 3. Footer Caption & Date
  const displayCaption = (caption || 'FLASHIFY').trim();

  ctx.save();
  ctx.textAlign = 'center';

  if (templateId === 'festive-red') {
    ctx.fillStyle = '#ffffff';
    ctx.font = '48px "Pacifico", cursive';
    ctx.fillText(displayCaption, W / 2, footerY + 12);
    ctx.font = '600 18px "Outfit", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillText(`MOOD SHOT PHOTOBOOTH • ${dateLabel}`, W / 2, footerY + 56);
  } else if (templateId === 'film-35mm') {
    ctx.fillStyle = '#e5a93c';
    ctx.font = 'bold 30px "Space Mono", monospace';
    ctx.fillText(displayCaption.toUpperCase(), W / 2, footerY + 8);
    ctx.font = '18px "Space Mono", monospace';
    ctx.fillStyle = '#a8a29e';
    ctx.fillText(`MOOD SHOT • ${dateLabel}`, W / 2, footerY + 46);
  } else if (templateId === 'minimal-white') {
    ctx.fillStyle = '#111827';
    ctx.font = '800 32px "Outfit", sans-serif';
    ctx.fillText(displayCaption.toUpperCase(), W / 2, footerY + 8);
    ctx.fillStyle = '#6b7280';
    ctx.font = '500 18px "Outfit", sans-serif';
    ctx.fillText(dateLabel, W / 2, footerY + 44);
  } else if (templateId === 'sage-gold') {
    ctx.fillStyle = '#fff9e6';
    ctx.font = 'italic 600 42px "Cormorant Garamond", serif';
    ctx.fillText(displayCaption, W / 2, footerY + 10);
    ctx.font = '600 17px "Outfit", sans-serif';
    ctx.fillStyle = '#f5e1a4';
    ctx.fillText(`MOOD SHOT • ${dateLabel}`, W / 2, footerY + 48);
  } else if (templateId === 'checker-pop') {
    ctx.fillStyle = '#18181b';
    drawRoundedRect(ctx, 90, footerY - 32, W - 180, 96, 16);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.font = '800 30px "Outfit", sans-serif';
    ctx.fillText(displayCaption.toUpperCase(), W / 2, footerY + 8);
    ctx.fillStyle = '#ffffff';
    ctx.font = '500 17px "Outfit", sans-serif';
    ctx.fillText(`MOOD SHOT • ${dateLabel}`, W / 2, footerY + 42);
  } else if (templateId === 'floral-lace') {
    ctx.fillStyle = '#381b20';
    ctx.font = 'italic 600 38px "Cormorant Garamond", serif';
    ctx.fillText(displayCaption, W / 2, footerY + 10);
    ctx.font = '600 16px "Outfit", sans-serif';
    ctx.fillStyle = '#78716c';
    ctx.fillText(`MOOD SHOT • ${dateLabel}`, W / 2, footerY + 46);
  } else if (templateId === 'sunny-clouds') {
    ctx.fillStyle = '#0369a1';
    ctx.font = '800 34px "Outfit", sans-serif';
    ctx.fillText(displayCaption.toUpperCase(), W / 2, footerY + 10);
    ctx.font = '600 17px "Outfit", sans-serif';
    ctx.fillStyle = '#0284c7';
    ctx.fillText(`MOOD SHOT • ${dateLabel}`, W / 2, footerY + 46);
  } else if (templateId === 'kawaii-bow') {
    ctx.fillStyle = '#db2777';
    ctx.font = '40px "Pacifico", cursive';
    ctx.fillText(displayCaption, W / 2, footerY + 12);
    ctx.font = '600 17px "Outfit", sans-serif';
    ctx.fillStyle = '#be185d';
    ctx.fillText(`MOOD SHOT • ${dateLabel}`, W / 2, footerY + 52);
  } else if (templateId === 'pink-gingham-coquette') {
    ctx.fillStyle = '#db2777';
    ctx.font = 'italic 600 38px "Playfair Display", serif';
    ctx.fillText(displayCaption, W / 2, footerY + 10);
    ctx.font = '600 16px "Outfit", sans-serif';
    ctx.fillStyle = '#be185d';
    ctx.fillText(`FLASHIFY • ${dateLabel}`, W / 2, footerY + 46);
  } else if (templateId === 'apple-stripes') {
    ctx.fillStyle = '#c2410c';
    ctx.font = '700 32px "Playfair Display", serif';
    ctx.fillText(displayCaption, W / 2, footerY + 10);
    ctx.font = '600 16px "Outfit", sans-serif';
    ctx.fillStyle = '#9a3412';
    ctx.fillText(`FLASHIFY • ${dateLabel}`, W / 2, footerY + 46);
  } else if (templateId === 'blue-gingham') {
    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'italic 600 34px "Cormorant Garamond", serif';
    ctx.fillText(displayCaption, W / 2, footerY + 10);
    ctx.font = '600 15px "Outfit", sans-serif';
    ctx.fillStyle = '#3b82f6';
    ctx.fillText(`FLASHIFY • ${dateLabel}`, W / 2, footerY + 46);
  } else if (templateId === 'ios-photo-cards') {
    ctx.fillStyle = '#111827';
    ctx.font = '700 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(displayCaption, W / 2, footerY + 18);
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#6b7280';
    ctx.fillText(`FLASHIFY • ${dateLabel}`, W / 2, footerY + 50);
  } else {
    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 10;
    ctx.font = '800 34px "Outfit", sans-serif';
    ctx.fillText(displayCaption.toUpperCase(), W / 2, footerY + 8);
    ctx.font = '600 18px "Outfit", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fillText(`FLASHIFY • ${dateLabel}`, W / 2, footerY + 46);
  }

  ctx.restore();

  // If this template uses a custom PNG overlay uploaded to Supabase Storage, draw it on top
  if (overlayImageUrl) {
    drawOverlayIfReady(ctx, overlayImageUrl, W, H, onOverlayLoaded);
  }
}

window.STRIP_TEMPLATES = STRIP_TEMPLATES;
window.renderPhotoStrip = renderPhotoStrip;
