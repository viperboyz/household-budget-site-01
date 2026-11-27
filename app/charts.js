// RumahBudget charts: small canvas drawings, no library. Two kinds only —
// a donut for spending by category and bars for income against spending.

const PALETTE = [
  '#1d4d3b', '#e8a13a', '#4a7fa5', '#c96f4a',
  '#7a9e7e', '#8a6fb8', '#b8455a', '#3f8f7b',
  '#d9a441', '#6b7c93',
];

function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = height + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

export function drawDonut(canvas, slices) {
  // slices: [{ label, value }] — only positive values are drawn.
  const { ctx, width, height } = setupCanvas(canvas, 220);
  const total = slices.reduce((s, x) => s + x.value, 0);
  const cx = width / 2;
  const cy = height / 2;
  const r = Math.min(width, height) / 2 - 14;
  ctx.clearRect(0, 0, width, height);
  if (total <= 0) {
    ctx.fillStyle = '#8a8378';
    ctx.font = '14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('No spending yet this month', cx, cy);
    return;
  }
  let start = -Math.PI / 2;
  slices.forEach((s, i) => {
    if (s.value <= 0) return;
    const sweep = (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + sweep);
    ctx.closePath();
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    ctx.fill();
    start += sweep;
  });
  // Punch the hole.
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
  // Centre label.
  ctx.fillStyle = '#2b2b26';
  ctx.font = '700 20px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('$' + Math.round(total).toLocaleString('en-US'), cx, cy - 2);
  ctx.fillStyle = '#8a8378';
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillText('spent', cx, cy + 16);
}

export function drawBars(canvas, bars) {
  // bars: [{ label, income, spending }]
  const { ctx, width, height } = setupCanvas(canvas, 220);
  ctx.clearRect(0, 0, width, height);
  const max = Math.max(1, ...bars.flatMap((b) => [b.income, b.spending]));
  const padL = 46;
  const padB = 26;
  const plotW = width - padL - 10;
  const plotH = height - padB - 12;
  const groupW = plotW / bars.length;
  const barW = Math.min(22, (groupW - 14) / 2);
  // Gridlines.
  ctx.strokeStyle = '#e9e2d4';
  ctx.fillStyle = '#8a8378';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  for (let i = 0; i <= 4; i++) {
    const y = 6 + (plotH * i) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(width - 10, y);
    ctx.stroke();
    ctx.fillText('$' + Math.round((max * (4 - i)) / 4).toLocaleString('en-US'), padL - 6, y + 4);
  }
  bars.forEach((b, i) => {
    const gx = padL + i * groupW + (groupW - barW * 2 - 6) / 2;
    const ih = (b.income / max) * plotH;
    const sh = (b.spending / max) * plotH;
    ctx.fillStyle = '#1d4d3b';
    ctx.fillRect(gx, 6 + plotH - ih, barW, ih);
    ctx.fillStyle = '#e8a13a';
    ctx.fillRect(gx + barW + 6, 6 + plotH - sh, barW, sh);
    ctx.fillStyle = '#2b2b26';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(b.label, padL + i * groupW + groupW / 2, height - 8);
  });
}

export function paletteFor(index) {
  return PALETTE[index % PALETTE.length];
}
