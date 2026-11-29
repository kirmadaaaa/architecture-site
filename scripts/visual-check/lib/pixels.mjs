// Pixel checks for "thin line" bugs: seams, slivers and hairlines that only show at some
// widths / scale factors.

// Capture one row of the screen (1 CSS px tall) at device resolution and return the
// brightness (0–255) of every device pixel along it.
export async function captureRow(browser, y, width) {
  const png = await browser.screenshot({ clip: { x: 0, y, width, height: 1 } });
  return browser.evaluate(`(async () => {
    const res = await fetch('data:image/png;base64,${png.toString("base64")}');
    const bitmap = await createImageBitmap(await res.blob());
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0);
    const d = ctx.getImageData(0, 0, bitmap.width, 1).data;
    const lum = [];
    for (let i = 0; i < d.length; i += 4) lum.push(Math.round((d[i] + d[i + 1] + d[i + 2]) / 3));
    return lum;
  })()`);
}

// Split a row into dark/light runs and return the thin ones: a run no wider than
// `maxCss` CSS px with wider runs of the other colour on both sides — what the eye reads
// as a line. The last 2 device px are ignored (a fractional viewport width, e.g.
// 767 × 1.25 = 958.75, leaves a half-covered pixel at the edge of any screenshot).
export function thinRuns(lum, scale, { maxCss = 4, threshold = 128 } = {}) {
  const n = lum.length - 2;
  const maxPx = Math.ceil(maxCss * scale);
  const runs = [];
  for (let i = 0; i < n; i++) {
    const dark = lum[i] < threshold;
    const last = runs[runs.length - 1];
    if (last && last.dark === dark) last.len++;
    else runs.push({ dark, start: i, len: 1 });
  }
  const thin = [];
  for (let i = 1; i < runs.length - 1; i++) {
    const [prev, run, next] = [runs[i - 1], runs[i], runs[i + 1]];
    if (run.len <= maxPx && prev.len > maxPx && next.len > maxPx) {
      thin.push({ x: run.start, cssX: +(run.start / scale).toFixed(1), widthPx: run.len, dark: run.dark });
    }
  }
  return thin;
}

// Follow thin lines across animation frames sampled every `step` ms. A line that stays
// (same place, ±3 CSS px) for longer than `maxMs` is a bug; shorter ones are a moving edge
// passing through and can't be seen.
export function persistentLines(frames, scale, { step, maxMs = 34 } = {}) {
  const tracks = [];
  for (const { t, lines } of frames) {
    for (const line of lines) {
      const track = tracks.find(
        (tr) => tr.dark === line.dark && tr.last === t - step && Math.abs(tr.x - line.x) <= 3 * scale,
      );
      if (track) {
        track.last = t;
        track.x = line.x;
      } else {
        tracks.push({ x: line.x, cssX: line.cssX, dark: line.dark, first: t, last: t });
      }
    }
  }
  return tracks
    .map((tr) => ({ ...tr, ms: tr.last - tr.first + step }))
    .filter((tr) => tr.ms > maxMs)
    .map(({ cssX, dark, first, ms }) => ({ cssX, colour: dark ? "dark line" : "light line", fromMs: first, ms }));
}
