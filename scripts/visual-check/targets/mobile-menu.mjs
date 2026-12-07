// MOBILE MENU (≤ 991px): behaviour + a frame-by-frame scan of the strip animation.
//
// The animation is frozen at every STEP ms (all animations paused and seeked), the page
// content and menu text are hidden, and one row of pixels across the panel is checked.
// Only page (light) and strips (dark) remain, so any thin line that stays on screen is
// caught: seams between strips, a hidden strip bleeding through its clip, or the slow end
// of a slide leaving a sliver of page between two strips.
import { captureRow, thinRuns, persistentLines } from "../lib/pixels.mjs";
import { sleep } from "../lib/browser.mjs";

const STEP = 8; // ms between sampled frames (a 60fps frame is ~16.7ms)
const HIDE_CONTENT = "visual-check-hide-content";
// Only the menu's own animations (inside the navbar): the page may run endless ones (the home
// Studio ticker), which would never finish and would stretch the frame scan.
const MENU_ANIMATIONS = `document.getAnimations().filter((a) => a.effect?.target?.closest?.('.navbar_component'))`;

export async function checkMobileMenu(ctx, combos) {
  const { browser: b } = ctx;
  for (const { width, scale } of combos.filter((c) => c.width <= 991)) {
    ctx.at("mobile-menu", width, scale);
    const where = { target: "mobile-menu", width, scale };
    const height = 800;
    await b.setViewport(width, scale, height);
    await b.navigate(ctx.base + "/");
    const shot = (name) => ctx.save(`mobile-menu/${width}@${scale}x-${name}.png`, () => b.screenshot());

    const seek = async (t) => {
      await b.evaluate(`${MENU_ANIMATIONS}.forEach((a) => { a.pause(); a.currentTime = ${t}; }), true`);
      await sleep(16);
    };
    const timing = () =>
      b.evaluate(`(() => {
        const all = ${MENU_ANIMATIONS};
        const end = (a) => a.effect.getTiming().delay + a.effect.getTiming().duration;
        const strips = all.filter((a) => a.effect.target.classList.contains('menu_strip'));
        return { total: Math.max(...all.map(end)), stripStart: Math.min(...strips.map((a) => a.effect.getTiming().delay)), stripEnd: Math.max(...strips.map(end)) };
      })()`);
    const setContentHidden = (hidden) =>
      b.evaluate(`(() => {
        document.getElementById('${HIDE_CONTENT}')?.remove();
        if (${hidden}) {
          const s = document.createElement('style'); s.id = '${HIDE_CONTENT}';
          s.textContent = '.main-wrapper, .footer_component, .menu_scroll { visibility: hidden !important; }';
          document.head.append(s);
        }
        return true;
      })()`);
    const finish = async () => {
      await b.evaluate(`Promise.all(${MENU_ANIMATIONS}.map((a) => { a.play(); return a.finished; })).then(() => true)`);
      await sleep(100);
    };

    await shot("1-closed");

    // ---- Open ----
    const navBottom = await b.evaluate(`(document.querySelector('.navbar_link.is-menu').click(),
      ${MENU_ANIMATIONS}.forEach((a) => a.pause()),
      document.querySelector('.navbar_component').getBoundingClientRect().bottom)`);
    const row = Math.round(navBottom + 120); // a row across the middle of the panel
    let tm = await timing();

    const state = () =>
      b.evaluate(`(() => {
        const panel = document.getElementById('menu-panel');
        const button = document.querySelector('.navbar_link.is-menu');
        return {
          expanded: button.getAttribute('aria-expanded'),
          focus: document.activeElement === document.querySelector('.menu_link') ? 'first link' : document.activeElement === button ? 'button' : document.activeElement.className,
          panelHidden: panel.hidden,
          panelTop: panel.getBoundingClientRect().top,
          scrollLocked: document.documentElement.style.overflow === 'hidden',
          pageInert: document.querySelector('.main-wrapper').inert,
        };
      })()`);
    let s = await state();
    ctx.check(where, "open: aria-expanded true, focus on first link", s.expanded === "true" && s.focus === "first link", `aria ${s.expanded}, focus ${s.focus}`);
    ctx.check(where, "open: page can't scroll or be tabbed to", s.scrollLocked && s.pageInert, `scroll locked ${s.scrollLocked}, inert ${s.pageInert}`);
    ctx.check(where, "panel starts at the navbar's bottom edge", Math.abs(s.panelTop - navBottom) <= 1, `panel ${s.panelTop}, navbar ${navBottom}`);

    await setContentHidden(true);
    const openFrames = [];
    for (let t = 0; t <= tm.stripEnd + 2 * STEP; t += STEP) {
      await seek(t);
      openFrames.push({ t, lines: thinRuns(await captureRow(b, row, width), scale) });
    }
    let lines = persistentLines(openFrames, scale, { step: STEP });
    ctx.check(where, "open: no lines between/at strips", lines.length === 0, JSON.stringify(lines.slice(0, 5)));
    await seek(tm.total);
    const solid = (await captureRow(b, row, width)).slice(0, -2).filter((v) => v >= 128).length;
    ctx.check(where, "open: panel is one solid surface", solid === 0, `${solid} light device px in the open panel`);
    await setContentHidden(false);

    await seek(Math.round((tm.stripStart + tm.stripEnd) / 2));
    await shot("2-open-strips");
    await seek(tm.stripEnd + 250);
    await shot("3-open-content");
    await seek(tm.total);
    await shot("4-open");
    await finish();

    const fit = await b.evaluate(`(() => {
      const scroller = document.querySelector('.menu_scroll');
      const tooWide = [...document.querySelectorAll('.menu_link')].filter((a) =>
        a.querySelector('.menu_label').getBoundingClientRect().right > a.querySelector('.menu_link-icon').getBoundingClientRect().left);
      return { overflow: scroller.scrollWidth - scroller.clientWidth, tooWide: tooWide.map((a) => a.getAttribute('aria-label')) };
    })()`);
    ctx.check(where, "menu labels fit their rows", fit.overflow <= 0 && fit.tooWide.length === 0, `overflow ${fit.overflow}px, overlapping arrow: ${fit.tooWide.join(", ")}`);

    // Email + socials block: below the links, never overlapping them, at a normal and at a
    // short screen height (phone in landscape). If it doesn't fit, the panel scrolls to it.
    const bottomLayout = () =>
      b.evaluate(`(() => {
        const scroller = document.querySelector('.menu_scroll');
        scroller.scrollTop = scroller.scrollHeight;
        const list = document.querySelector('.menu_list').getBoundingClientRect();
        const block = document.querySelector('.menu_bottom').getBoundingClientRect();
        const socials = document.querySelector('.menu_social-list').getBoundingClientRect();
        const panel = scroller.getBoundingClientRect();
        const r = { gap: Math.round(block.top - list.bottom), socialsBottom: socials.bottom, panelBottom: panel.bottom,
          scrolls: scroller.scrollHeight > scroller.clientHeight, visible: getComputedStyle(document.querySelector('.menu_bottom')).opacity };
        scroller.scrollTop = 0;
        return r;
      })()`);
    for (const h of [height, 360]) {
      if (h !== height) {
        await b.setViewport(width, scale, h);
        await sleep(200);
      }
      const l = await bottomLayout();
      const label = h === height ? `${h}px tall` : `short screen (${h}px tall)`;
      ctx.check(where, `email/socials below the links, no overlap — ${label}`, l.gap >= 0, `block starts ${l.gap}px below the links`);
      ctx.check(where, `email/socials reachable at the panel bottom — ${label}`, l.visible === "1" && l.socialsBottom <= l.panelBottom + 0.5, `socials end ${l.socialsBottom}, panel ${l.panelBottom}, opacity ${l.visible}, scrolls ${l.scrolls}`);
      if (h !== height) {
        await ctx.save(`mobile-menu/${width}@${scale}x-6-short-screen.png`, () => b.screenshot());
        await b.setViewport(width, scale, height);
        await sleep(200);
      }
    }

    // ---- Close (Esc) ----
    for (const type of ["keyDown", "keyUp"]) {
      await b.send("Input.dispatchKeyEvent", { type, key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
    }
    await b.evaluate(`${MENU_ANIMATIONS}.forEach((a) => a.pause()), true`);
    tm = await timing();
    s = await state();
    ctx.check(where, "Esc: aria-expanded false, focus back on button", s.expanded === "false" && s.focus === "button", `aria ${s.expanded}, focus ${s.focus}`);

    await setContentHidden(true);
    const closeFrames = [];
    for (let t = Math.max(0, tm.stripStart - 2 * STEP); t <= tm.stripEnd + 2 * STEP; t += STEP) {
      await seek(t);
      closeFrames.push({ t, lines: thinRuns(await captureRow(b, row, width), scale) });
    }
    lines = persistentLines(closeFrames, scale, { step: STEP });
    ctx.check(where, "close: no lines between/at strips", lines.length === 0, JSON.stringify(lines.slice(0, 5)));
    await setContentHidden(false);
    await seek(Math.round((tm.stripStart + tm.stripEnd) / 2));
    await shot("5-close-strips");
    await finish();

    s = await state();
    ctx.check(where, "closed: panel hidden, page usable again", s.panelHidden && !s.scrollLocked && !s.pageInert, `hidden ${s.panelHidden}, scroll locked ${s.scrollLocked}, inert ${s.pageInert}`);
  }
}
