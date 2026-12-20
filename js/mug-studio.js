/* FUDJ Mug Photo Studio — in-browser crop, enhance, and subject tools for Photo Mug. */
(function (root) {
  const ASPECTS = [
    { id: 'mug', label: 'Mug Print', hint: '4:3 Front', ar: 4 / 3 },
    { id: 'square', label: 'Square', hint: '1:1', ar: 1 },
    { id: 'portrait', label: 'Portrait', hint: '4:5', ar: 4 / 5 },
    { id: 'wrap', label: 'Full Wrap', hint: '2:1', ar: 2 }
  ];
  const BGS = [
    { id: 'white', label: 'White Mug', color: '#ffffff' },
    { id: 'cream', label: 'Warm Cream', color: '#fbf6ef' },
    { id: 'blush', label: 'Soft Blush', color: '#f8ebe3' },
    { id: 'charcoal', label: 'Charcoal', color: '#2c1a12' }
  ];
  const SRC_MAX = 2400;
  const PRINT_MAX = 1600;
  const MASK_MAX = 280;

  let st = null;
  let drawing = false;
  let pointers = new Map();
  let pinch = null;
  let pan0 = null;
  let holdCompare = false;
  let maskTimer = 0;
  let boundDrop = null;

  const $ = s => document.querySelector(s);
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const aspectOf = id => ASPECTS.find(a => a.id === id) || ASPECTS[0];
  const bgOf = id => (BGS.find(b => b.id === id) || BGS[0]).color;

  function defaultEdit() {
    return {
      tab: 'crop',
      aspect: 'mug',
      zoom: 1,
      panX: 0,
      panY: 0,
      rot: 0,
      enhance: false,
      bright: 0,
      contrast: 0,
      vibrance: 0,
      autoBright: 8,
      autoContrast: 12,
      autoVibrance: 14,
      subjectMode: 'original',
      sx: 0.5,
      sy: 0.42,
      subjectSize: 58,
      feather: 28,
      bg: 'white',
      fineOpen: false
    };
  }

  function canvasOf(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, w | 0);
    c.height = Math.max(1, h | 0);
    return c;
  }

  function ctx2d(c, read) {
    return c.getContext('2d', read ? { willReadFrequently: true } : undefined);
  }

  async function loadOriented(file) {
    if (root.createImageBitmap) {
      try {
        return await createImageBitmap(file, { imageOrientation: 'from-image' });
      } catch (e) {
        try { return await createImageBitmap(file); } catch (e2) {}
      }
    }
    return await new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onload = () => { URL.revokeObjectURL(url); resolve(im); };
      im.onerror = () => { URL.revokeObjectURL(url); reject(new Error('unreadable')); };
      im.src = url;
    });
  }

  function sourceFromDrawable(src) {
    const w = src.width || src.naturalWidth;
    const h = src.height || src.naturalHeight;
    if (!w || !h) throw new Error('empty');
    const k = Math.min(1, SRC_MAX / Math.max(w, h));
    const c = canvasOf(Math.round(w * k), Math.round(h * k));
    const g = ctx2d(c);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.drawImage(src, 0, 0, c.width, c.height);
    if (src.close) try { src.close(); } catch (e) {}
    return c;
  }

  async function fileToSource(file) {
    const drawn = sourceFromDrawable(await loadOriented(file));
    return drawn;
  }

  function dataUrlToSource(url) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => {
        try { resolve(sourceFromDrawable(im)); } catch (e) { reject(e); }
      };
      im.onerror = () => reject(new Error('unreadable'));
      im.src = url;
    });
  }

  function rotatedSize() {
    const swap = st.edit.rot % 180 !== 0;
    return { w: swap ? st.src.height : st.src.width, h: swap ? st.src.width : st.src.height };
  }

  function viewMetrics() {
    const view = $('#mugView');
    const r = view.getBoundingClientRect();
    const pad = 16;
    const maxW = Math.max(80, r.width - pad * 2);
    const maxH = Math.max(80, r.height - pad * 2);
    const ar = aspectOf(st.edit.aspect).ar;
    let cw = maxW, ch = cw / ar;
    if (ch > maxH) { ch = maxH; cw = ch * ar; }
    return { vw: r.width, vh: r.height, cw, ch, x: (r.width - cw) / 2, y: (r.height - ch) / 2 };
  }

  function coverScale(cropW, cropH) {
    const { w, h } = rotatedSize();
    return Math.max(cropW / w, cropH / h);
  }

  function clampPan(cropW, cropH) {
    const { w, h } = rotatedSize();
    const s = coverScale(cropW, cropH) * st.edit.zoom;
    const maxX = Math.max(0, (w * s - cropW) / 2);
    const maxY = Math.max(0, (h * s - cropH) / 2);
    st.edit.panX = clamp(st.edit.panX, -maxX, maxX);
    st.edit.panY = clamp(st.edit.panY, -maxY, maxY);
  }

  function drawSource(g, cropW, cropH, panScale) {
    const { w, h } = rotatedSize();
    const s = coverScale(cropW, cropH) * st.edit.zoom;
    g.save();
    g.translate(cropW / 2 + st.edit.panX * panScale, cropH / 2 + st.edit.panY * panScale);
    g.rotate(st.edit.rot * Math.PI / 180);
    g.scale(s, s);
    g.drawImage(st.src, -st.src.width / 2, -st.src.height / 2);
    g.restore();
  }

  function rasterizeCrop(outW, outH) {
    const c = canvasOf(outW, outH);
    const g = ctx2d(c);
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    g.fillStyle = '#fff';
    g.fillRect(0, 0, outW, outH);
    const m = viewMetrics();
    const panScale = outW / Math.max(1, m.cw);
    drawSource(g, outW, outH, panScale);
    return c;
  }

  function lumOf(r, g, b) { return 0.2126 * r + 0.7152 * g + 0.0722 * b; }

  function analyzeCrop() {
    try {
      const c = rasterizeCrop(96, Math.max(48, Math.round(96 / aspectOf(st.edit.aspect).ar)));
      const { data } = ctx2d(c, true).getImageData(0, 0, c.width, c.height);
      const hist = new Uint32Array(256);
      let sat = 0, n = 0;
      for (let i = 0; i < data.length; i += 4) {
        const y = lumOf(data[i], data[i + 1], data[i + 2]) | 0;
        hist[y]++;
        const mx = Math.max(data[i], data[i + 1], data[i + 2]);
        const mn = Math.min(data[i], data[i + 1], data[i + 2]);
        sat += mx ? (mx - mn) / mx : 0;
        n++;
      }
      const pct = p => {
        let t = 0, need = n * p;
        for (let i = 0; i < 256; i++) { t += hist[i]; if (t >= need) return i; }
        return 255;
      };
      const p8 = pct(0.08), p50 = pct(0.5), p92 = pct(0.92);
      st.edit.autoBright = clamp(Math.round((118 - p50) * 0.35), -6, 22);
      st.edit.autoContrast = clamp(Math.round((150 - (p92 - p8)) * 0.22), 6, 22);
      st.edit.autoVibrance = clamp(Math.round((0.38 - sat / n) * 70), 8, 24);
    } catch (e) {
      st.edit.autoBright = 8;
      st.edit.autoContrast = 12;
      st.edit.autoVibrance = 14;
    }
  }

  function boxBlurGray(src, w, h, r) {
    const tmp = new Float32Array(w * h), out = new Float32Array(w * h);
    const span = r * 2 + 1;
    for (let y = 0; y < h; y++) {
      let acc = 0;
      for (let x = -r; x <= r; x++) acc += src[y * w + clamp(x, 0, w - 1)];
      for (let x = 0; x < w; x++) {
        tmp[y * w + x] = acc / span;
        acc += src[y * w + clamp(x + r + 1, 0, w - 1)] - src[y * w + clamp(x - r, 0, w - 1)];
      }
    }
    for (let x = 0; x < w; x++) {
      let acc = 0;
      for (let y = -r; y <= r; y++) acc += tmp[clamp(y, 0, h - 1) * w + x];
      for (let y = 0; y < h; y++) {
        out[y * w + x] = acc / span;
        acc += tmp[clamp(y + r + 1, 0, h - 1) * w + x] - tmp[clamp(y - r, 0, h - 1) * w + x];
      }
    }
    return out;
  }

  function boxBlurRGB(data, w, h, r) {
    const n = w * h;
    const R = new Float32Array(n), G = new Float32Array(n), B = new Float32Array(n);
    for (let i = 0, p = 0; i < n; i++, p += 4) { R[i] = data[p]; G[i] = data[p + 1]; B[i] = data[p + 2]; }
    const rR = boxBlurGray(R, w, h, r), rG = boxBlurGray(G, w, h, r), rB = boxBlurGray(B, w, h, r);
    const out = new Uint8ClampedArray(data.length);
    for (let i = 0, p = 0; i < n; i++, p += 4) {
      out[p] = rR[i]; out[p + 1] = rG[i]; out[p + 2] = rB[i]; out[p + 3] = 255;
    }
    return out;
  }

  function applyEnhance(c) {
    const g = ctx2d(c, true);
    const img = g.getImageData(0, 0, c.width, c.height);
    const d = img.data, w = c.width, h = c.height;
    const e = st.edit;
    const bright = (e.enhance ? e.autoBright : 0) + e.bright;
    const contrast = (e.enhance ? e.autoContrast : 0) + e.contrast;
    const vibrance = (e.enhance ? e.autoVibrance : 0) + e.vibrance;
    const cMul = 1 + contrast / 80;
    const bAdd = bright * 1.35;
    const vAmt = vibrance / 50;
    const warm = e.enhance ? 1 : 0;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i], gv = d[i + 1], b = d[i + 2];
      let y = lumOf(r, gv, b);
      if (e.enhance && y < 92) {
        const lift = (92 - y) / 92 * 16;
        r += lift; gv += lift; b += lift;
      }
      r = (r - 128) * cMul + 128 + bAdd;
      gv = (gv - 128) * cMul + 128 + bAdd;
      b = (b - 128) * cMul + 128 + bAdd;
      if (warm) { r *= 1.035; b *= 0.975; gv *= 1.008; }
      const mx = Math.max(r, gv, b), mn = Math.min(r, gv, b);
      const sat = mx <= 1 ? 0 : (mx - mn) / mx;
      const boost = vAmt * (1 - sat) * 0.85;
      const avg = (r + gv + b) / 3;
      r = avg + (r - avg) * (1 + boost);
      gv = avg + (gv - avg) * (1 + boost);
      b = avg + (b - avg) * (1 + boost);
      d[i] = r; d[i + 1] = gv; d[i + 2] = b;
    }
    if (e.enhance) {
      const blur = boxBlurRGB(d, w, h, w > 900 ? 2 : 1);
      const amt = 0.38;
      for (let i = 0; i < d.length; i += 4) {
        d[i] = d[i] + amt * (d[i] - blur[i]);
        d[i + 1] = d[i + 1] + amt * (d[i + 1] - blur[i + 1]);
        d[i + 2] = d[i + 2] + amt * (d[i + 2] - blur[i + 2]);
      }
    }
    g.putImageData(img, 0, 0);
  }

  function buildMask(crop) {
    const t0 = performance.now();
    const ar = crop.width / crop.height;
    let mw = MASK_MAX, mh = Math.max(48, Math.round(MASK_MAX / ar));
    if (mh > MASK_MAX) { mh = MASK_MAX; mw = Math.max(48, Math.round(MASK_MAX * ar)); }
    const small = canvasOf(mw, mh);
    const sg = ctx2d(small, true);
    sg.drawImage(crop, 0, 0, mw, mh);
    const { data } = sg.getImageData(0, 0, mw, mh);
    const n = mw * mh;
    const sx = clamp(Math.round(st.edit.sx * (mw - 1)), 0, mw - 1);
    const sy = clamp(Math.round(st.edit.sy * (mh - 1)), 0, mh - 1);
    let sr = 0, sgv = 0, sb = 0, sc = 0;
    for (let y = sy - 3; y <= sy + 3; y++) for (let x = sx - 3; x <= sx + 3; x++) {
      if (x < 0 || y < 0 || x >= mw || y >= mh) continue;
      const p = (y * mw + x) * 4;
      sr += data[p]; sgv += data[p + 1]; sb += data[p + 2]; sc++;
    }
    sr /= sc; sgv /= sc; sb /= sc;
    const seedDist = i => {
      const p = i * 4;
      return Math.abs(data[p] - sr) + Math.abs(data[p + 1] - sgv) + Math.abs(data[p + 2] - sb);
    };
    const border = [];
    const pushBorder = (x, y) => {
      const i = y * mw + x;
      if (seedDist(i) < 54) return;
      const p = i * 4;
      border.push(data[p], data[p + 1], data[p + 2]);
    };
    const cw = Math.max(4, Math.round(mw * 0.12)), ch = Math.max(4, Math.round(mh * 0.12));
    for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
      pushBorder(x, y); pushBorder(mw - 1 - x, y); pushBorder(x, mh - 1 - y); pushBorder(mw - 1 - x, mh - 1 - y);
    }
    if (border.length < 12) {
      for (let x = 0; x < mw; x += 3) { pushBorder(x, 0); pushBorder(x, mh - 1); }
    }
    const bgDist = i => {
      if (!border.length) return seedDist(i) < 70 ? 80 : 0;
      const p = i * 4;
      let best = 1e9;
      for (let b = 0; b < border.length; b += 3) {
        const d = Math.abs(data[p] - border[b]) + Math.abs(data[p + 1] - border[b + 1]) + Math.abs(data[p + 2] - border[b + 2]);
        if (d < best) best = d;
      }
      return best;
    };
    const fgCut = 34 + (92 - st.edit.subjectSize) * 0.28;
    const seedCut = 58 + st.edit.subjectSize * 0.45;
    const seen = new Uint8Array(n);
    const mask = new Float32Array(n);
    const qx = new Int16Array(n), qy = new Int16Array(n);
    let qh = 0, qt = 0;
    qx[qt] = sx; qy[qt] = sy; qt++;
    seen[sy * mw + sx] = 1;
    const sizeGate = 0.22 + st.edit.subjectSize / 130;
    while (qh < qt && performance.now() - t0 < 45) {
      const x = qx[qh], y = qy[qh]; qh++;
      const i = y * mw + x;
      const cx = x / mw - st.edit.sx, cy = y / mh - st.edit.sy;
      const radial = Math.sqrt(cx * cx + cy * cy);
      const nearTap = radial < 0.08;
      if ((bgDist(i) > fgCut || seedDist(i) < seedCut || nearTap) && radial < sizeGate * 1.55) {
        mask[i] = 1;
        const nbs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
        for (let k = 0; k < 8; k++) {
          const nx = x + nbs[k][0], ny = y + nbs[k][1];
          if (nx < 0 || ny < 0 || nx >= mw || ny >= mh) continue;
          const ni = ny * mw + nx;
          if (seen[ni]) continue;
          seen[ni] = 1;
          qx[qt] = nx; qy[qt] = ny; qt++;
        }
      }
    }
    let cover = 0;
    for (let i = 0; i < n; i++) cover += mask[i];
    if (cover < n * 0.1 || cover > n * 0.88 || performance.now() - t0 >= 45) {
      const rx = 0.22 + st.edit.subjectSize / 260;
      const ry = rx * 1.35;
      for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) {
        const i = y * mw + x;
        const dx = (x / mw - st.edit.sx) / rx, dy = (y / mh - st.edit.sy) / ry;
        const inside = dx * dx + dy * dy <= 1.15;
        mask[i] = inside && (bgDist(i) > fgCut * 0.7 || seedDist(i) < seedCut) ? 1 : (mask[i] || 0);
      }
    }
    const grow = Math.max(1, Math.round((st.edit.subjectSize - 42) / 10));
    let work = mask;
    const next = new Float32Array(n);
    for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) {
      let v = 0;
      for (let yy = -grow; yy <= grow && !v; yy++) for (let xx = -grow; xx <= grow; xx++) {
        const nx = x + xx, ny = y + yy;
        if (nx < 0 || ny < 0 || nx >= mw || ny >= mh) continue;
        if (work[ny * mw + nx]) { v = 1; break; }
      }
      next[y * mw + x] = v;
    }
    work = next;
    const featherR = Math.max(1, Math.round(st.edit.feather / 10));
    const soft = boxBlurGray(work, mw, mh, featherR);
    return { data: soft, w: mw, h: mh };
  }

  function sampleMask(mask, x, y, w, h) {
    const mx = x / (w - 1) * (mask.w - 1);
    const my = y / (h - 1) * (mask.h - 1);
    const x0 = mx | 0, y0 = my | 0;
    const x1 = Math.min(mask.w - 1, x0 + 1), y1 = Math.min(mask.h - 1, y0 + 1);
    const tx = mx - x0, ty = my - y0;
    const a = mask.data[y0 * mask.w + x0], b = mask.data[y0 * mask.w + x1];
    const c = mask.data[y1 * mask.w + x0], d = mask.data[y1 * mask.w + x1];
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  }

  function applySubject(c) {
    if (st.edit.subjectMode === 'original') return;
    if (!st.mask) st.mask = buildMask(c);
    const g = ctx2d(c, true);
    const img = g.getImageData(0, 0, c.width, c.height);
    const d = img.data, w = c.width, h = c.height;
    if (st.edit.subjectMode === 'portrait') {
      const blur = boxBlurRGB(d, w, h, w > 900 ? 16 : 10);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const m = clamp(sampleMask(st.mask, x, y, w, h), 0, 1);
        const i = (y * w + x) * 4;
        d[i] = blur[i] + (d[i] - blur[i]) * m;
        d[i + 1] = blur[i + 1] + (d[i + 1] - blur[i + 1]) * m;
        d[i + 2] = blur[i + 2] + (d[i + 2] - blur[i + 2]) * m;
      }
    } else if (st.edit.subjectMode === 'cutout') {
      const hex = bgOf(st.edit.bg);
      const br = parseInt(hex.slice(1, 3), 16), bgc = parseInt(hex.slice(3, 5), 16), bb = parseInt(hex.slice(5, 7), 16);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const m = clamp(sampleMask(st.mask, x, y, w, h), 0, 1);
        const i = (y * w + x) * 4;
        d[i] = br + (d[i] - br) * m;
        d[i + 1] = bgc + (d[i + 1] - bgc) * m;
        d[i + 2] = bb + (d[i + 2] - bb) * m;
      }
    }
    g.putImageData(img, 0, 0);
  }

  function processCrop(outW, outH, opts) {
    const c = rasterizeCrop(outW, outH);
    const comparing = opts && opts.compare;
    if (!comparing && (st.edit.enhance || st.edit.bright || st.edit.contrast || st.edit.vibrance)) applyEnhance(c);
    if (!comparing) applySubject(c);
    return c;
  }

  function drawGrid(g, x, y, w, h) {
    g.save();
    g.strokeStyle = 'rgba(255,250,244,.55)';
    g.lineWidth = 1;
    g.setLineDash([4, 5]);
    for (let i = 1; i < 3; i++) {
      g.beginPath(); g.moveTo(x + w * i / 3, y); g.lineTo(x + w * i / 3, y + h); g.stroke();
      g.beginPath(); g.moveTo(x, y + h * i / 3); g.lineTo(x + w, y + h * i / 3); g.stroke();
    }
    g.setLineDash([]);
    g.strokeStyle = 'rgba(232,113,44,.85)';
    g.lineWidth = 1.5;
    const m = Math.min(w, h) * 0.07;
    g.strokeRect(x + m, y + m, w - m * 2, h - m * 2);
    g.restore();
  }

  function paint() {
    if (!st || drawing) return;
    drawing = true;
    try {
      const view = $('#mugView');
      const canvas = $('#mugCanvas');
      if (!view || !canvas) return;
      const r = view.getBoundingClientRect();
      const dpr = Math.min(2, root.devicePixelRatio || 1);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      canvas.style.width = r.width + 'px';
      canvas.style.height = r.height + 'px';
      const g = canvas.getContext('2d');
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.fillStyle = '#2a1a12';
      g.fillRect(0, 0, r.width, r.height);
      const m = viewMetrics();
      clampPan(m.cw, m.ch);
      const comparing = holdCompare || st.compare;
      if (st.edit.tab === 'crop' && !comparing) {
        g.save();
        g.beginPath();
        g.rect(m.x, m.y, m.cw, m.ch);
        g.clip();
        g.translate(m.x, m.y);
        drawSource(g, m.cw, m.ch, 1);
        g.restore();
        g.fillStyle = 'rgba(42,26,18,.55)';
        g.beginPath();
        g.rect(0, 0, r.width, r.height);
        g.rect(m.x, m.y, m.cw, m.ch);
        g.fill('evenodd');
        g.strokeStyle = '#fffaf4';
        g.lineWidth = 2;
        g.strokeRect(m.x + 0.5, m.y + 0.5, m.cw - 1, m.ch - 1);
        drawGrid(g, m.x, m.y, m.cw, m.ch);
      } else {
        const preview = processCrop(Math.round(m.cw * dpr), Math.round(m.ch * dpr), { compare: comparing });
        g.drawImage(preview, m.x, m.y, m.cw, m.ch);
        g.strokeStyle = '#fffaf4';
        g.lineWidth = 2;
        g.strokeRect(m.x + 0.5, m.y + 0.5, m.cw - 1, m.ch - 1);
        if (st.edit.tab === 'subject' && st.edit.subjectMode !== 'original') {
          const px = m.x + st.edit.sx * m.cw, py = m.y + st.edit.sy * m.ch;
          g.beginPath();
          g.arc(px, py, 11, 0, Math.PI * 2);
          g.strokeStyle = '#e8712c';
          g.lineWidth = 2;
          g.stroke();
          g.beginPath();
          g.arc(px, py, 3, 0, Math.PI * 2);
          g.fillStyle = '#fff';
          g.fill();
        }
      }
      paintMugMini();
    } catch (e) {
      console.warn('Mug studio preview recovered', e);
    } finally {
      drawing = false;
    }
  }

  function paintMugMini() {
    const box = $('#mugMini');
    if (!box) return;
    const m = viewMetrics();
    const shot = processCrop(Math.round(m.cw), Math.round(m.ch), { compare: false });
    box.innerHTML = `<div class="mock mug"><img src="img/mug.jpg" alt="White mug"><div class="pz"><img src="${shot.toDataURL('image/jpeg', 0.82)}" alt="Mug preview"></div></div>`;
  }

  function scheduleMask() {
    st.mask = null;
    clearTimeout(maskTimer);
    maskTimer = setTimeout(() => {
      try {
        const m = viewMetrics();
        st.mask = buildMask(rasterizeCrop(Math.round(m.cw), Math.round(m.ch)));
      } catch (e) { st.mask = null; }
      paint();
    }, 30);
  }

  function studioHtml() {
    return `<div class="ms-shell">
      <header class="ms-top">
        <div><p class="ms-kicker">FUDJ Photo Mug</p><h2 id="mugStudioTitle">Mug Photo Studio</h2></div>
        <button type="button" class="x" id="mugClose" aria-label="Close studio">×</button>
      </header>
      <div class="ms-tabs" role="tablist">
        <button type="button" data-mtab="crop" class="on">Crop</button>
        <button type="button" data-mtab="enhance">Make It Better</button>
        <button type="button" data-mtab="subject">Subject Selection</button>
      </div>
      <div class="ms-body">
        <div class="ms-stage">
          <div class="ms-view" id="mugView"><canvas id="mugCanvas"></canvas></div>
          <p class="ms-hint" id="mugHint">Drag to pan, pinch or slide to zoom. Keep faces inside the orange safe-print guide.</p>
        </div>
        <div class="ms-side">
          <div class="ms-panel" id="mugPanel"></div>
          <div class="ms-miniwrap"><p class="lbl">Live mug preview</p><div class="ms-mini" id="mugMini"></div></div>
        </div>
      </div>
      <footer class="ms-foot">
        <button type="button" class="ghost" id="mugCancel">Cancel</button>
        <button type="button" id="mugApply">Apply Photo</button>
      </footer>
    </div>`;
  }

  function panelHtml() {
    const e = st.edit;
    if (e.tab === 'crop') {
      return `<p class="lbl">Print shape</p>
        <div class="chips ms-aspects">${ASPECTS.map(a => `<button type="button" data-maspect="${a.id}" class="${e.aspect === a.id ? 'on' : ''}">${a.label}<small>${a.hint}</small></button>`).join('')}</div>
        <label class="ms-slide"><span>Zoom</span><input id="mugZoom" type="range" min="1" max="3" step="0.01" value="${e.zoom}"></label>
        <div class="ms-row">
          <button type="button" class="ghost" id="mugRot">Rotate 90°</button>
          <button type="button" class="ghost" id="mugReset">Reset</button>
        </div>`;
    }
    if (e.tab === 'enhance') {
      return `<button type="button" class="ms-hero ${e.enhance ? 'on' : ''}" id="mugEnhance">${e.enhance ? 'Make It Better is on' : 'Make It Better'}</button>
        <p class="muted small">One tap lifts phone-camera shadows, warms colour and sharpens the print.</p>
        <button type="button" class="ghost full ${st.compare ? 'on' : ''}" id="mugCompare">Compare Original</button>
        <button type="button" class="ms-link" id="mugFine">${e.fineOpen ? 'Hide fine-tune' : 'Fine-tune brightness, contrast, vibrance'}</button>
        <div class="ms-fine" ${e.fineOpen ? '' : 'hidden'}>
          <label class="ms-slide"><span>Brightness</span><input id="mugBright" type="range" min="-40" max="40" value="${e.bright}"></label>
          <label class="ms-slide"><span>Contrast</span><input id="mugContrast" type="range" min="-40" max="40" value="${e.contrast}"></label>
          <label class="ms-slide"><span>Vibrance</span><input id="mugVibrance" type="range" min="-40" max="40" value="${e.vibrance}"></label>
        </div>`;
    }
    return `<p class="lbl">Studio look</p>
      <div class="chips">
        <button type="button" data-msub="original" class="${e.subjectMode === 'original' ? 'on' : ''}">Original</button>
        <button type="button" data-msub="portrait" class="${e.subjectMode === 'portrait' ? 'on' : ''}">Portrait Focus</button>
        <button type="button" data-msub="cutout" class="${e.subjectMode === 'cutout' ? 'on' : ''}">Subject Cutout</button>
      </div>
      ${e.subjectMode === 'cutout' ? `<p class="lbl">Mug background</p><div class="ms-bgs">${BGS.map(b => `<button type="button" data-mbg="${b.id}" class="${e.bg === b.id ? 'on' : ''}" style="--sw:${b.color}"><i></i>${b.label}</button>`).join('')}</div>` : ''}
      ${e.subjectMode !== 'original' ? `<p class="muted small">Tap or drag on the photo to re-centre the subject.</p>
        <label class="ms-slide"><span>Subject size</span><input id="mugSubSize" type="range" min="28" max="92" value="${e.subjectSize}"></label>
        <label class="ms-slide"><span>Feather</span><input id="mugFeather" type="range" min="6" max="60" value="${e.feather}"></label>` : `<p class="muted small">Keep the cropped photo as shot, or switch to Portrait Focus or Subject Cutout.</p>`}`;
  }

  function syncChrome() {
    $$tabs();
    const panel = $('#mugPanel');
    if (panel) panel.innerHTML = panelHtml();
    const hint = $('#mugHint');
    if (hint) {
      hint.textContent = st.edit.tab === 'subject' && st.edit.subjectMode !== 'original'
        ? 'Tap or drag on the photo to select the subject. Soft edges keep the print looking natural.'
        : st.edit.tab === 'enhance'
          ? 'Make It Better polishes phone photos for ceramic printing. Hold Compare Original to check the crop.'
          : 'Drag to pan, pinch or slide to zoom. Keep faces inside the orange safe-print guide.';
    }
  }

  function $$tabs() {
    document.querySelectorAll('[data-mtab]').forEach(b => b.classList.toggle('on', b.dataset.mtab === st.edit.tab));
  }

  function ensureDom() {
    let el = $('#mugStudio');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'mugStudio';
    el.className = 'mug-studio';
    el.hidden = true;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-labelledby', 'mugStudioTitle');
    el.tabIndex = -1;
    document.body.appendChild(el);
    el.addEventListener('click', onStudioClick);
    el.addEventListener('input', onStudioInput);
    el.addEventListener('pointerdown', onStudioPointer);
    return el;
  }

  function onStudioClick(ev) {
    const t = ev.target.closest('button');
    if (!t || !st) return;
    if (t.id === 'mugClose' || t.id === 'mugCancel') { close(); return; }
    if (t.id === 'mugApply') { apply(); return; }
    if (t.dataset.mtab) {
      st.edit.tab = t.dataset.mtab;
      if (st.edit.tab === 'enhance') analyzeCrop();
      if (st.edit.tab === 'subject' && st.edit.subjectMode !== 'original') scheduleMask();
      syncChrome(); paint(); return;
    }
    if (t.dataset.maspect) {
      st.edit.aspect = t.dataset.maspect;
      st.edit.panX = 0; st.edit.panY = 0;
      st.mask = null; syncChrome(); paint(); return;
    }
    if (t.id === 'mugRot') { st.edit.rot = (st.edit.rot + 90) % 360; st.edit.panX = 0; st.edit.panY = 0; st.mask = null; paint(); return; }
    if (t.id === 'mugReset') {
      const tab = st.edit.tab;
      st.edit = Object.assign(defaultEdit(), { tab });
      analyzeCrop(); st.mask = null; syncChrome(); paint(); return;
    }
    if (t.id === 'mugEnhance') {
      st.edit.enhance = !st.edit.enhance;
      if (st.edit.enhance) analyzeCrop();
      syncChrome(); paint(); return;
    }
    if (t.id === 'mugCompare') { st.compare = !st.compare; syncChrome(); paint(); return; }
    if (t.id === 'mugFine') { st.edit.fineOpen = !st.edit.fineOpen; syncChrome(); return; }
    if (t.dataset.msub) {
      st.edit.subjectMode = t.dataset.msub;
      if (st.edit.subjectMode !== 'original') scheduleMask(); else st.mask = null;
      syncChrome(); paint(); return;
    }
    if (t.dataset.mbg) { st.edit.bg = t.dataset.mbg; syncChrome(); paint(); return; }
  }

  function onStudioInput(ev) {
    if (!st) return;
    const t = ev.target;
    if (t.id === 'mugZoom') { st.edit.zoom = +t.value; paint(); }
    if (t.id === 'mugBright') { st.edit.bright = +t.value; paint(); }
    if (t.id === 'mugContrast') { st.edit.contrast = +t.value; paint(); }
    if (t.id === 'mugVibrance') { st.edit.vibrance = +t.value; paint(); }
    if (t.id === 'mugSubSize') { st.edit.subjectSize = +t.value; scheduleMask(); }
    if (t.id === 'mugFeather') { st.edit.feather = +t.value; scheduleMask(); }
  }

  function viewPoint(ev) {
    const view = $('#mugView');
    const r = view.getBoundingClientRect();
    return { x: ev.clientX - r.left, y: ev.clientY - r.top };
  }

  function setSubjectFromEvent(ev) {
    const m = viewMetrics();
    const p = viewPoint(ev);
    st.edit.sx = clamp((p.x - m.x) / m.cw, 0.04, 0.96);
    st.edit.sy = clamp((p.y - m.y) / m.ch, 0.04, 0.96);
    scheduleMask();
  }

  function onStudioPointer(ev) {
    if (!st) return;
    const compareBtn = ev.target.closest('#mugCompare');
    if (compareBtn) {
      holdCompare = true;
      paint();
      const up = () => { holdCompare = false; paint(); root.removeEventListener('pointerup', up); };
      root.addEventListener('pointerup', up);
    }
  }

  function bindCanvas() {
    const view = $('#mugView');
    if (!view || view.dataset.bound) return;
    view.dataset.bound = '1';
    view.addEventListener('pointerdown', ev => {
      if (!st) return;
      view.setPointerCapture(ev.pointerId);
      pointers.set(ev.pointerId, viewPoint(ev));
      if (pointers.size === 2) {
        const pts = [...pointers.values()];
        pinch = { d: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y), z: st.edit.zoom };
        pan0 = null;
        return;
      }
      if (st.edit.tab === 'subject' && st.edit.subjectMode !== 'original') {
        setSubjectFromEvent(ev);
        pan0 = { sub: true };
        return;
      }
      pan0 = { x: ev.clientX, y: ev.clientY, panX: st.edit.panX, panY: st.edit.panY };
    });
    view.addEventListener('pointermove', ev => {
      if (!st || !pointers.has(ev.pointerId)) return;
      pointers.set(ev.pointerId, viewPoint(ev));
      if (pointers.size === 2 && pinch) {
        const pts = [...pointers.values()];
        const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        st.edit.zoom = clamp(pinch.z * (d / Math.max(1, pinch.d)), 1, 3);
        const z = $('#mugZoom'); if (z) z.value = st.edit.zoom;
        paint();
        return;
      }
      if (pan0 && pan0.sub) { setSubjectFromEvent(ev); return; }
      if (pan0 && st.edit.tab === 'crop') {
        st.edit.panX = pan0.panX + (ev.clientX - pan0.x);
        st.edit.panY = pan0.panY + (ev.clientY - pan0.y);
        paint();
      }
    });
    const end = ev => {
      pointers.delete(ev.pointerId);
      if (pointers.size < 2) pinch = null;
      if (!pointers.size) pan0 = null;
    };
    view.addEventListener('pointerup', end);
    view.addEventListener('pointercancel', end);
    view.addEventListener('wheel', ev => {
      if (!st) return;
      ev.preventDefault();
      st.edit.zoom = clamp(st.edit.zoom + (ev.deltaY < 0 ? 0.08 : -0.08), 1, 3);
      const z = $('#mugZoom'); if (z) z.value = st.edit.zoom;
      paint();
    }, { passive: false });
  }

  function exportPrint() {
    const ar = aspectOf(st.edit.aspect).ar;
    let w = PRINT_MAX, h = Math.round(PRINT_MAX / ar);
    if (h > PRINT_MAX) { h = PRINT_MAX; w = Math.round(PRINT_MAX * ar); }
    const c = processCrop(w, h, { compare: false });
    return { url: c.toDataURL('image/jpeg', 0.86), w: c.width, h: c.height };
  }

  function snapshotEdit() {
    const e = st.edit;
    return {
      tab: 'crop', aspect: e.aspect, zoom: e.zoom, panX: e.panX, panY: e.panY, rot: e.rot,
      enhance: e.enhance, bright: e.bright, contrast: e.contrast, vibrance: e.vibrance,
      autoBright: e.autoBright, autoContrast: e.autoContrast, autoVibrance: e.autoVibrance,
      subjectMode: e.subjectMode, sx: e.sx, sy: e.sy, subjectSize: e.subjectSize, feather: e.feather,
      bg: e.bg, fineOpen: e.fineOpen
    };
  }

  function openWithSource(src, edit, srcUrl) {
    const el = ensureDom();
    st = {
      src,
      srcUrl: srcUrl || src.toDataURL('image/jpeg', 0.9),
      edit: Object.assign(defaultEdit(), edit || {}),
      compare: false,
      mask: null
    };
    analyzeCrop();
    el.innerHTML = studioHtml();
    el.hidden = false;
    document.body.classList.add('mug-studio-open');
    bindCanvas();
    syncChrome();
    requestAnimationFrame(() => { paint(); $('#mugStudio')?.focus(); });
  }

  async function openFromFile(file) {
    if (!file) return;
    try {
      const src = await fileToSource(file);
      openWithSource(src, defaultEdit());
    } catch (e) {
      const err = document.getElementById('pdErr');
      if (err) err.textContent = 'That photo could not be read. Try a JPG or PNG from your camera or gallery.';
    }
  }

  async function openExisting(srcUrl, edit) {
    if (!srcUrl) return;
    try {
      const src = await dataUrlToSource(srcUrl);
      openWithSource(src, edit || defaultEdit(), srcUrl);
    } catch (e) {
      const err = document.getElementById('pdErr');
      if (err) err.textContent = 'The saved photo could not be reopened. Please choose it again.';
    }
  }

  function close() {
    const el = $('#mugStudio');
    if (el) el.hidden = true;
    document.body.classList.remove('mug-studio-open');
    st = null;
    pointers.clear();
    pinch = pan0 = null;
    holdCompare = false;
  }

  function apply() {
    if (!st) return;
    try {
      if (st.edit.subjectMode !== 'original' && !st.mask) {
        const m = viewMetrics();
        st.mask = buildMask(rasterizeCrop(Math.round(m.cw), Math.round(m.ch)));
      }
      const out = exportPrint();
      const payload = { photo: out.url, src: st.srcUrl, edit: snapshotEdit(), w: out.w, h: out.h };
      close();
      if (typeof root.FUDJ_ON_MUG_PHOTO === 'function') root.FUDJ_ON_MUG_PHOTO(payload);
    } catch (e) {
      const err = document.getElementById('pdErr');
      if (err) err.textContent = 'The photo could not be prepared. Try Reset, then Apply Photo again.';
    }
  }

  function bindDropZone() {
    const zone = document.getElementById('mugDrop');
    if (!zone || boundDrop === zone) return;
    boundDrop = zone;
    zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('is-drag'); });
    zone.addEventListener('dragleave', () => zone.classList.remove('is-drag'));
    zone.addEventListener('drop', e => {
      e.preventDefault();
      zone.classList.remove('is-drag');
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) openFromFile(file);
    });
  }

  root.addEventListener('resize', () => { if (st) paint(); });
  root.FUDJ_MUG_STUDIO = {
    openFromFile,
    openExisting,
    close,
    isOpen: () => !!st,
    bindDropZone
  };
})(window);
