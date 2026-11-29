// Starts a headless Edge/Chrome and talks to it over the Chrome DevTools Protocol (CDP).
// No npm packages: uses Node's built-in fetch + WebSocket (Node 22+).
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const CANDIDATES = [
  process.env.VISUAL_CHECK_BROWSER,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
];

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function launchBrowser({ port = 9340 } = {}) {
  const executable = CANDIDATES.find((path) => path && existsSync(path));
  if (!executable) {
    throw new Error("No Edge or Chrome found. Set VISUAL_CHECK_BROWSER to the browser's .exe path.");
  }
  // Remove temporary profiles left by earlier runs that crashed, then make a fresh one
  for (const dir of readdirSync(tmpdir()).filter((d) => d.startsWith("visual-check-"))) {
    try { rmSync(join(tmpdir(), dir), { recursive: true, force: true }); } catch {}
  }
  const profile = mkdtempSync(join(tmpdir(), "visual-check-"));
  // Scrollbars stay visible on purpose: Windows users have them, and they change the layout width.
  // --disable-gpu: software rendering. Screenshots are ~20x faster (headless GPU capture
  // waits ~1s per shot), and sub-pixel seams and bleeds still reproduce.
  const proc = spawn(
    executable,
    ["--headless=new", "--disable-gpu", `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, "--no-first-run", "--disable-extensions", "about:blank"],
    { stdio: "ignore" },
  );

  let targets = [];
  for (let i = 0; i < 60; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      if (targets.some((t) => t.type === "page")) break;
    } catch {}
    await sleep(250);
  }
  const target = targets.find((t) => t.type === "page");
  if (!target) throw new Error("The browser started but no page target appeared.");

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });

  let nextId = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject, method } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(`${method}: ${msg.error.message}`)) : resolve(msg.result);
    } else if (msg.method) {
      (listeners.get(msg.method) || []).forEach((fn) => fn(msg.params));
    }
  });

  // Every command gets an answer or an error, never silence: a crashed or stuck browser
  // (usually out of memory) fails the current check instead of hanging the whole run.
  const TIMEOUT = 60_000;
  const failAll = (reason) => {
    for (const { reject } of pending.values()) reject(new Error(reason));
    pending.clear();
  };
  ws.addEventListener("close", () => failAll("browser connection closed (browser crashed?)"));

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`${method} got no answer in ${TIMEOUT / 1000}s (browser stuck, likely out of memory)`));
      }, TIMEOUT);
      pending.set(id, {
        resolve: (v) => { clearTimeout(timer); resolve(v); },
        reject: (e) => { clearTimeout(timer); reject(e); },
        method,
      });
      try { ws.send(JSON.stringify({ id, method, params })); } catch (e) { pending.get(id)?.reject(e); pending.delete(id); }
    });
  const on = (method, fn) => listeners.set(method, [...(listeners.get(method) || []), fn]);
  on("Inspector.targetCrashed", () => failAll("the page crashed (likely out of memory)"));

  // Run JavaScript in the page and return its (JSON) result
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };

  await send("Page.enable");
  await send("Runtime.enable");
  await send("Inspector.enable");

  let loaded = false;
  on("Page.loadEventFired", () => (loaded = true));

  const setViewport = (width, scale, height = 900) =>
    send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: scale, mobile: false });

  // Hides Astro's dev toolbar so it never shows up in screenshots or pixel scans
  const hideDevToolbar = () =>
    evaluate(`(() => { const s = document.createElement('style'); s.textContent = 'astro-dev-toolbar { display: none !important; }'; document.head.append(s); return true; })()`);

  const navigate = async (url) => {
    loaded = false;
    await send("Page.navigate", { url });
    for (let i = 0; i < 80 && !loaded; i++) await sleep(100);
    await evaluate("document.fonts.ready.then(() => true)");
    await hideDevToolbar();
    await sleep(150);
  };

  const screenshot = async ({ clip, format = "png", quality } = {}) => {
    const params = { format, captureBeyondViewport: false };
    if (quality) params.quality = quality;
    if (clip) params.clip = { scale: 1, ...clip };
    const { data } = await send("Page.captureScreenshot", params);
    return Buffer.from(data, "base64");
  };

  // Shut the browser down completely. On Windows, killing the main process leaves its
  // helper processes running (and eating memory), so close via CDP and then kill the tree.
  const close = async () => {
    try { await Promise.race([send("Browser.close"), sleep(2000)]); } catch {}
    try { ws.close(); } catch {}
    if (process.platform === "win32") {
      await new Promise((resolve) => spawn("taskkill", ["/pid", String(proc.pid), "/T", "/F"], { stdio: "ignore" }).on("exit", resolve));
      // Fallback: any browser process still using this run's temporary profile
      const leftover = `Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*${profile.replaceAll("'", "''")}*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }`;
      await new Promise((resolve) => spawn("powershell", ["-NoProfile", "-Command", leftover], { stdio: "ignore" }).on("exit", resolve));
    } else {
      proc.kill();
    }
    await sleep(500);
    try { rmSync(profile, { recursive: true, force: true }); } catch {}
  };

  return { send, on, evaluate, setViewport, navigate, screenshot, close };
}
