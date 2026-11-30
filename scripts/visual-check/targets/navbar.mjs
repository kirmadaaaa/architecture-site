// NAVBAR: layout at every width × scale.
// Desktop (≥ 992px): links shown, menu button hidden, nothing overflows, Contact flush right,
// box bottoms on the navbar border. Tablet/mobile: links hidden, MENU button flush right
// with no right border.
export async function checkNavbar(ctx, combos) {
  const { browser: b } = ctx;
  let loaded = false;
  for (const { width, scale } of combos) {
    ctx.at("navbar", width, scale);
    await b.setViewport(width, scale, 600);
    if (!loaded) {
      await b.navigate(ctx.base + "/");
      loaded = true;
    } else {
      await new Promise((r) => setTimeout(r, 200));
    }
    const where = { target: "navbar", width, scale };
    const m = await b.evaluate(`(() => {
      const box = (el) => el.getBoundingClientRect();
      const nav = box(document.querySelector('.navbar_component'));
      const container = document.querySelector('.navbar_container');
      const links = [...document.querySelectorAll('.navbar_menu .navbar_link')].map(box);
      const button = document.querySelector('.navbar_link.is-menu');
      return {
        navBottom: nav.bottom, navRight: nav.right,
        overflow: container.scrollWidth - container.clientWidth,
        desktop: getComputedStyle(document.querySelector('.navbar_menu')).display !== 'none',
        mobile: getComputedStyle(document.querySelector('.menu_component')).display !== 'none',
        lastLinkRight: links.length ? links[links.length - 1].right : null,
        linkBottoms: links.map((r) => r.bottom),
        button: button.offsetParent ? { right: box(button).right, bottom: box(button).bottom, borderRight: getComputedStyle(button).borderRightWidth } : null,
      };
    })()`);

    ctx.check(where, "navbar fits (no overflow)", m.overflow <= 0, `${m.overflow}px too wide`);
    if (width >= 992) {
      ctx.check(where, "desktop links shown, menu button hidden", m.desktop && !m.mobile, `links ${m.desktop}, menu ${m.mobile}`);
      ctx.check(where, "Contact flush right", Math.abs(m.lastLinkRight - m.navRight) <= 1, `Contact ends at ${m.lastLinkRight}, navbar at ${m.navRight}`);
      const off = m.linkBottoms.filter((bottom) => Math.abs(bottom - m.navBottom) > 1);
      ctx.check(where, "link boxes sit on the navbar border", off.length === 0, `bottoms ${m.linkBottoms.join(", ")} vs ${m.navBottom}`);
    } else {
      ctx.check(where, "links hidden, menu button shown", !m.desktop && m.mobile && !!m.button, `links ${m.desktop}, menu ${m.mobile}`);
      if (m.button) {
        ctx.check(where, "MENU button flush right, no right border", Math.abs(m.button.right - m.navRight) <= 1 && m.button.borderRight === "0px", `right ${m.button.right} vs ${m.navRight}, border ${m.button.borderRight}`);
        ctx.check(where, "MENU button sits on the navbar border", Math.abs(m.button.bottom - m.navBottom) <= 1, `${m.button.bottom} vs ${m.navBottom}`);
      }
    }
    await ctx.save(`navbar/${width}@${scale}x.png`, () =>
      b.screenshot({ clip: { x: 0, y: 0, width, height: Math.ceil(m.navBottom) + 16 } }),
    );
  }
}
