import { useEffect, type RefObject } from "react";

const SVG = "http://www.w3.org/2000/svg";

// A displacement map for a rounded slab of glass: flat in the middle, bending
// inwards near the rim. Red carries the x shift and green the y shift, with
// mid-grey meaning "don't move".
function lensMap(w: number, h: number, band: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const r = Math.min(w, h) / 2;
  const img = ctx.createImageData(w, h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      // Nearest point on the pill's spine, then outward from it
      const dx = Math.sign(px) * Math.max(Math.abs(px) - (w / 2 - r), 0);
      const len = Math.hypot(dx, py) || 1;
      const t = Math.min(Math.max(1 - (r - len) / band, 0), 1);
      const i = (y * w + x) * 4;
      img.data[i] = 128 - (dx / len) * t * t * 127;
      img.data[i + 1] = 128 - (py / len) * t * t * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

function make(name: string, attrs: Record<string, string | number>) {
  const el = document.createElementNS(SVG, name);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

// Only Chromium can run an SVG filter on a backdrop.
export function canRefract() {
  const nav = navigator as Navigator & { userAgentData?: { brands: { brand: string }[] } };
  return nav.userAgentData?.brands.some((b) => b.brand === "Chromium") ?? false;
}

// A hidden <svg> for the filters to live in
export function lensHost() {
  const host = make("svg", { width: 0, height: 0, "aria-hidden": "true", style: "position:absolute" });
  document.body.append(host);
  return host;
}

export async function lensFilter(id: string, href: string, width: number, height: number, scale: number, soften = 0) {
  // Decode first, so the filter never runs with an empty map
  const image = new Image();
  image.src = href;
  await image.decode().catch(() => {});
  const box = { x: 0, y: 0, width, height };
  const filter = make("filter", {
    id,
    ...box,
    filterUnits: "userSpaceOnUse",
    primitiveUnits: "userSpaceOnUse",
    "color-interpolation-filters": "sRGB",
  });
  filter.append(
    make("feImage", { ...box, href, preserveAspectRatio: "none", result: "map" }),
    make("feDisplacementMap", { in: "SourceGraphic", in2: "map", scale, xChannelSelector: "R", yChannelSelector: "G" }),
  );
  if (soften) filter.append(make("feGaussianBlur", { stdDeviation: soften }));
  return filter;
}

// Edge refraction for a pill-shaped .glass element. Browsers that
// can't refract keep the CSS blur and rim.
export function useLens(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !canRefract()) return;

    const host = lensHost();
    let live = true;
    let timer = 0;
    let serial = 0;

    const build = async () => {
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      const href = width && height ? lensMap(width, height, height * 0.42) : null;
      if (!href) return;
      const id = `nav-lens-${++serial}`;
      const filter = await lensFilter(id, href, width, height, height * 1.3);
      if (!live || el.offsetWidth !== width) return;
      host.replaceChildren(filter);
      el.style.setProperty("--lens", `url(#${id})`);
    };

    const observer = new ResizeObserver(() => {
      el.style.removeProperty("--lens");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => void build(), 120);
    });
    observer.observe(el);
    return () => {
      live = false;
      observer.disconnect();
      window.clearTimeout(timer);
      el.style.removeProperty("--lens");
      host.remove();
    };
  }, [ref]);
}
