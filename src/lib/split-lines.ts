// SPLIT LINES — wraps each rendered line of a text element in a mask + line pair, so the
// lines can slide up out of their masks one after another (page-load / scroll reveals).
// The text is read as words, the words are grouped by where the browser wrapped them, and
// each group becomes:  <span class="{mask}"><span class="{line}">words…</span></span>
// Screen readers get the original text from a visually hidden copy (class visually-hidden,
// client-first.css); the line spans are aria-hidden. (aria-label isn't allowed on a <p>, so
// screen readers could ignore it.)
// Run it after the font has loaded (the wrapping depends on it); call it again after a resize
// if the reveal hasn't played yet (the lines wrap differently).
export function splitLines(element: HTMLElement, maskClass: string, lineClass: string): HTMLElement[] {
  const text = element.dataset.text ?? element.textContent!.trim();
  element.dataset.text = text;

  // 1. One span per word, to read where the browser wraps
  const words = text.split(/\s+/);
  element.replaceChildren(
    ...words.flatMap((word, i) => {
      const span = document.createElement("span");
      span.textContent = word;
      return i ? [" ", span] : [span];
    }),
  );
  const groups: string[][] = [];
  let lastTop = NaN;
  element.querySelectorAll("span").forEach((span) => {
    if (span.offsetTop !== lastTop) groups.push([]);
    lastTop = span.offsetTop;
    groups[groups.length - 1].push(span.textContent!);
  });

  // 2. Rebuild as lines
  const lines = groups.map((group) => {
    const mask = document.createElement("span");
    mask.className = maskClass;
    mask.setAttribute("aria-hidden", "true");
    const line = document.createElement("span");
    line.className = lineClass;
    line.textContent = group.join(" ");
    mask.append(line);
    return line;
  });
  const readable = document.createElement("span");
  readable.className = "visually-hidden";
  readable.textContent = text;
  element.replaceChildren(readable, ...lines.map((line) => line.parentElement!));
  return lines;
}
