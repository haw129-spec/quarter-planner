// A topographic contour field drawn at the canvas's actual pixel density.
export function drawTerrain(canvas) {
  const paint = () => {
    const box = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;
    const w = box.width,
      h = box.height;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);
    const contour = (x, y) =>
      0.42 * Math.sin(5 * x + 2.4 * y) +
      0.32 * Math.cos(7 * x - 3 * y) +
      0.24 * Math.sin(10 * x + 4 * y) +
      0.38 * y +
      0.86 * x;
    const color = ctx.createLinearGradient(0, 0, w, 0);
    color.addColorStop(0, "#39796a00");
    color.addColorStop(0.28, "#5c978178");
    color.addColorStop(1, "#86b29d99");
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.85;
    const step = 6;
    for (let z = -1; z < 2.8; z += 0.06) {
      ctx.beginPath();
      for (let y = -step; y < h; y += step)
        for (let x = -step; x < w; x += step) {
          const points = [
            [x, y],
            [x + step, y],
            [x + step, y + step],
            [x, y + step],
          ];
          const vals = points.map(([a, b]) => contour(a / w, b / h));
          const hits = [];
          for (let i = 0; i < 4; i++) {
            const j = (i + 1) % 4;
            if (vals[i] < z === vals[j] < z) continue;
            const t = (z - vals[i]) / (vals[j] - vals[i]);
            hits.push([
              points[i][0] + t * (points[j][0] - points[i][0]),
              points[i][1] + t * (points[j][1] - points[i][1]),
            ]);
          }
          for (let i = 1; i < hits.length; i += 2) {
            ctx.moveTo(...hits[i - 1]);
            ctx.lineTo(...hits[i]);
          }
        }
      ctx.stroke();
    }
    const stops = trailStops(Number(canvas.dataset.years || 4));
    ctx.strokeStyle = "#d5e6ac";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    stops.forEach(([x, y], i) =>
      i ? ctx.lineTo(x * w, y * h) : ctx.moveTo(x * w, y * h),
    );
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [x, y] of stops) {
      ctx.beginPath();
      ctx.arc(x * w, y * h, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#c8df9e";
      ctx.fill();
      ctx.strokeStyle = "#214c41";
      ctx.stroke();
    }
  };
  new ResizeObserver(paint).observe(canvas);
  new MutationObserver(paint).observe(canvas, {
    attributes: true,
    attributeFilter: ["data-years"],
  });
}

export function trailStops(count) {
  return Array.from({ length: count }, (_, i) => [
    count === 1 ? 0.55 : 0.2 + (0.65 * i) / (count - 1),
    0.72 - (0.36 * i) / Math.max(1, count - 1) - (i % 2) * 0.14,
  ]);
}
