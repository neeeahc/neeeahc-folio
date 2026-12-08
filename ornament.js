// ornament.js — 페이지마다 다른 그래픽 (2026-12-08 학생이 고름)
// 메인: 마우스를 따라오는 나비 (가로지르는 구름은 학생 요청으로 뺌) · 전체 작업: 격자 양옆 두루마리 풍경
// 작업 상세: 마우스를 따라오는 나비만 · 소개: 가지가 도구 · 수상 · 활동 줄을 따라 뻗는 소나무
// 그림 디테일: 빛 번짐 · 흰빛 가장자리 · 굵은 입자(ls-glow 필터, 새 레퍼런스 7장) + ① 가는 결 선(잎맥 · 날개 무늬 · 솔잎 · 준법 선)
(() => {
  const DEFS = "<defs><linearGradient id=\"ls-sky\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"900\"><stop offset=\"0\" style=\"stop-color: var(--color-bg)\"/><stop offset=\"0.5\" style=\"stop-color: var(--color-bg)\"/><stop offset=\"0.78\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 14%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--color-holo-b) 22%, var(--color-bg))\"/></linearGradient><linearGradient id=\"ls-sun\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 78%, var(--color-bg))\"/><stop offset=\"0.6\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 50%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 18%, var(--color-bg))\"/></linearGradient><linearGradient id=\"ls-far\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 42%, var(--color-bg))\"/><stop offset=\"0.7\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 14%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: var(--color-bg)\"/></linearGradient><linearGradient id=\"ls-mid\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: color-mix(in oklch, color-mix(in oklch, var(--o-ja) 50%, var(--color-holo-b)) 62%, var(--color-bg))\"/><stop offset=\"0.75\" style=\"stop-color: color-mix(in oklch, var(--color-holo-b) 16%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: var(--color-bg)\"/></linearGradient><linearGradient id=\"ls-near\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 72%, var(--color-ink))\"/><stop offset=\"0.35\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 55%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 10%, var(--color-bg))\"/></linearGradient><linearGradient id=\"ls-pond\" gradientUnits=\"userSpaceOnUse\" x1=\"0\" y1=\"770\" x2=\"0\" y2=\"900\"><stop offset=\"0\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 22%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 52%, var(--color-bg))\"/></linearGradient><linearGradient id=\"ls-petal\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--color-holo-a)\"/><stop offset=\"0.55\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 55%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: var(--color-bg)\"/></linearGradient><linearGradient id=\"ls-petal-back\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--o-ja)\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 22%, var(--color-bg))\"/></linearGradient><linearGradient id=\"ls-leaf\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--color-holo-b)\"/><stop offset=\"0.7\" style=\"stop-color: color-mix(in oklch, var(--color-holo-b) 70%, var(--o-nok))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--o-nok) 80%, var(--color-ink))\"/></linearGradient><linearGradient id=\"ls-trunk\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" style=\"stop-color: var(--color-ink)\"/><stop offset=\"0.6\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 45%, var(--color-ink))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 70%, var(--color-ink))\"/></linearGradient><linearGradient id=\"ls-pine\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: color-mix(in oklch, var(--o-nok) 85%, var(--color-bg))\"/><stop offset=\"0.55\" style=\"stop-color: color-mix(in oklch, var(--color-holo-b) 80%, var(--o-nok))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--color-holo-b) 60%, var(--color-ink))\"/></linearGradient><linearGradient id=\"ls-cloud\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 75%, var(--color-bg))\"/><stop offset=\"0.5\" style=\"stop-color: color-mix(in oklch, var(--o-ja) 62%, var(--color-bg))\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--color-holo-b) 85%, var(--color-bg))\"/></linearGradient><linearGradient id=\"ls-wing\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--color-holo-a)\"/><stop offset=\"0.55\" style=\"stop-color: var(--o-ja)\"/><stop offset=\"1\" style=\"stop-color: var(--color-holo-b)\"/></linearGradient><linearGradient id=\"ls-spark\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" style=\"stop-color: var(--color-bg)\"/><stop offset=\"1\" style=\"stop-color: color-mix(in oklch, var(--color-holo-a) 45%, var(--color-bg))\"/></linearGradient><filter id=\"ls-grain\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\">\n  <feTurbulence type=\"fractalNoise\" baseFrequency=\".85\" numOctaves=\"2\" stitchTiles=\"stitch\" result=\"n\"/>\n  <feColorMatrix in=\"n\" type=\"saturate\" values=\"0\" result=\"ng\"/>\n  <feComposite in=\"ng\" in2=\"SourceGraphic\" operator=\"in\" result=\"ni\"/>\n  <feComposite in=\"SourceGraphic\" in2=\"ni\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\".26\" k4=\"-.13\"/>\n</filter>\n<filter id=\"ls-mist\" x=\"-20%\" y=\"-50%\" width=\"140%\" height=\"200%\"><feGaussianBlur stdDeviation=\"22\"/></filter></defs>";
  // 빛 번짐(오라) + 흰빛으로 빛나는 가장자리 + 굵은 입자 (2026-12-08 새 레퍼런스 7장 · 붓 얼룩은 뺌) · 물 · 구름 그라데이션
  const EXTRA = `<defs>
<filter id="ls-glow" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="soft"/>
  <feMorphology in="SourceAlpha" operator="erode" radius="3" result="er"/>
  <feGaussianBlur in="er" stdDeviation="6" result="erB"/>
  <feComposite in="SourceAlpha" in2="erB" operator="out" result="rim"/>
  <feGaussianBlur in="rim" stdDeviation="3" result="rimB"/>
  <feFlood style="flood-color: var(--color-bg)" result="white"/>
  <feComposite in="white" in2="rimB" operator="in" result="rimW"/>
  <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="halo0"/>
  <feComponentTransfer in="halo0" result="halo"><feFuncA type="linear" slope=".8"/></feComponentTransfer>
  <feMerge result="lit"><feMergeNode in="halo"/><feMergeNode in="soft"/><feMergeNode in="rimW"/></feMerge>
  <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0" result="ng"/>
  <feComposite in="ng" in2="lit" operator="in" result="ni"/>
  <feComposite in="lit" in2="ni" operator="arithmetic" k1="0" k2="1" k3=".4" k4="-.2"/>
</filter>
<linearGradient id="ls-petal2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color: var(--color-bg)"/><stop offset=".35" style="stop-color: color-mix(in oklch, var(--color-holo-a) 50%, var(--color-bg))"/><stop offset=".75" style="stop-color: var(--color-holo-a)"/><stop offset="1" style="stop-color: color-mix(in oklch, var(--o-ja) 70%, var(--color-ink))"/></linearGradient>
<linearGradient id="ls-petal2-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color: var(--color-bg)"/><stop offset=".5" style="stop-color: color-mix(in oklch, var(--o-ja) 40%, var(--color-bg))"/><stop offset="1" style="stop-color: var(--o-ja)"/></linearGradient>
<radialGradient id="ls-wing2" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="82"><stop offset="0" style="stop-color: color-mix(in oklch, var(--o-ja) 70%, var(--color-ink))"/><stop offset=".3" style="stop-color: var(--o-ja)"/><stop offset=".58" style="stop-color: var(--color-holo-a)"/><stop offset=".82" style="stop-color: color-mix(in oklch, var(--color-holo-a) 30%, var(--color-bg))"/><stop offset="1" style="stop-color: var(--color-bg)"/></radialGradient>
<radialGradient id="ls-side" gradientUnits="userSpaceOnUse" cx="-2" cy="-12" r="96"><stop offset="0" style="stop-color: color-mix(in oklch, var(--color-holo-b) 55%, var(--color-bg))"/><stop offset=".45" style="stop-color: color-mix(in oklch, var(--color-holo-a) 22%, var(--color-bg))"/><stop offset="1" style="stop-color: var(--color-bg)"/></radialGradient>
<radialGradient id="ls-wing-light" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="82"><stop offset="0" style="stop-color: color-mix(in oklch, var(--color-holo-b) 55%, var(--color-bg))"/><stop offset=".45" style="stop-color: color-mix(in oklch, var(--color-holo-a) 22%, var(--color-bg))"/><stop offset="1" style="stop-color: var(--color-bg)"/></radialGradient>
<radialGradient id="ls-leaf2"><stop offset="0" style="stop-color: color-mix(in oklch, var(--o-nok) 70%, var(--color-ink))"/><stop offset=".45" style="stop-color: var(--color-holo-b)"/><stop offset="1" style="stop-color: var(--color-bg)"/></radialGradient>
<linearGradient id="ls-pine2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color: var(--color-bg)"/><stop offset=".5" style="stop-color: var(--color-holo-b)"/><stop offset="1" style="stop-color: color-mix(in oklch, var(--o-nok) 70%, var(--color-ink))"/></linearGradient>
<radialGradient id="ls-bubble"><stop offset="0" style="stop-color: var(--color-bg)" stop-opacity="0"/><stop offset=".7" style="stop-color: color-mix(in oklch, var(--color-holo-b) 30%, var(--color-bg))" stop-opacity=".3"/><stop offset="1" style="stop-color: var(--color-bg)"/></radialGradient>
<linearGradient id="ls-ray" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color: var(--color-bg)"/><stop offset=".4" style="stop-color: var(--color-holo-a)"/><stop offset="1" style="stop-color: var(--color-holo-a)" stop-opacity="0"/></linearGradient>
<filter id="ls-haze" x="-25%" y="-60%" width="150%" height="220%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="soft"/>
  <feMorphology in="SourceAlpha" operator="erode" radius="7" result="er"/>
  <feGaussianBlur in="er" stdDeviation="10" result="erB"/>
  <feComposite in="SourceAlpha" in2="erB" operator="out" result="rim"/>
  <feGaussianBlur in="rim" stdDeviation="4" result="rimB"/>
  <feFlood style="flood-color: color-mix(in oklch, var(--o-ja) 85%, var(--color-ink))" result="deep"/>
  <feComposite in="deep" in2="rimB" operator="in" result="rimC0"/>
  <feComponentTransfer in="rimC0" result="rimC"><feFuncA type="linear" slope=".85"/></feComponentTransfer>
  <feGaussianBlur in="SourceAlpha" stdDeviation="3.2" result="softA"/>
  <feComposite in="rimC" in2="softA" operator="in" result="rimIn"/>
  <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="halo0"/>
  <feComponentTransfer in="halo0" result="halo"><feFuncA type="linear" slope=".6"/></feComponentTransfer>
  <feMerge result="lit"><feMergeNode in="halo"/><feMergeNode in="soft"/><feMergeNode in="rimIn"/></feMerge>
  <feTurbulence type="fractalNoise" baseFrequency=".95" numOctaves="2" stitchTiles="stitch" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0" result="ng"/>
  <feComposite in="ng" in2="lit" operator="in" result="ni"/>
  <feComposite in="lit" in2="ni" operator="arithmetic" k1="0" k2="1" k3=".5" k4="-.25"/>
</filter>
<linearGradient id="ls-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color: color-mix(in oklch, var(--color-holo-b) 30%, var(--color-bg))"/><stop offset=".5" style="stop-color: color-mix(in oklch, var(--color-holo-a) 26%, var(--color-bg))"/><stop offset="1" style="stop-color: color-mix(in oklch, var(--color-holo-a) 55%, var(--color-bg))"/></linearGradient>
<linearGradient id="ls-peak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color: color-mix(in oklch, var(--o-ja) 60%, var(--color-bg))"/><stop offset=".55" style="stop-color: color-mix(in oklch, var(--color-holo-b) 30%, var(--color-bg))"/><stop offset="1" style="stop-color: var(--color-bg)"/></linearGradient>
</defs>`;

  const body = document.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.getElementById('ls-grain')) body.insertAdjacentHTML('afterbegin', `<svg class="deco-defs" width="0" height="0" aria-hidden="true" focusable="false">${DEFS}</svg>`);
  body.insertAdjacentHTML('afterbegin', `<svg class="deco-defs" width="0" height="0" aria-hidden="true" focusable="false">${EXTRA}</svg>`);

  // ---------- 그리는 도구 ----------
  const f = n => (+n).toFixed(1);
  const mix = (x, p, y) => `color-mix(in oklch, ${x} ${p}%, ${y})`;
  const BG = 'var(--color-bg)', INK = 'var(--color-ink)', A = 'var(--color-holo-a)', B = 'var(--color-holo-b)', JA = 'var(--o-ja)', NOK = 'var(--o-nok)';
  const rnd = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const PAINT = 'filter="url(#ls-glow)"';

  // ---------- 굽기: 빛 번짐 · 입자 필터가 걸린 그림을 처음 한 번만 계산해 그림(PNG)으로 바꿔 끼움 ----------
  // (2026-12-08 학생 선택 ④ — 움직일 때마다 필터를 다시 계산하던 렉을 줄임. 움직임 · 모양은 그대로)
  const ANIM = '.ls-fly,.ls-spark,.ls-cloud,.wing-l,.wing-r,.pine-cl,.pine-br,.bf,.bf-front,.bf-side';
  const NS = 'http://www.w3.org/2000/svg';
  const bakeQ = [];
  let scratch = null;
  const idle = cb => (window.requestIdleCallback ? requestIdleCallback(cb, { timeout: 120 }) : setTimeout(cb, 16));
  const refsOf = (el, seen = new Set()) => {
    const html = el.outerHTML || '';
    for (const m of html.matchAll(/url\((?:&quot;|["'])?#([^)"'&]+)|href="#([^"]+)"/g)) {
      const id = m[1] || m[2];
      if (seen.has(id)) continue;
      const d = document.getElementById(id); if (!d) continue;
      seen.add(id); refsOf(d, seen);
    }
    return seen;
  };
  const region = (el, bb) => {
    const m = (el.getAttribute('filter') || '').match(/url\(#([^)]+)\)/), fe = m && document.getElementById(m[1]);
    const p = (a, d) => { const v = fe && fe.getAttribute(a); return v == null ? d : v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v); };
    const fx = p('x', -.1), fy = p('y', -.1), fw = p('width', 1.2), fh = p('height', 1.2);
    return { x: bb.x + bb.width * fx - 4, y: bb.y + bb.height * fy - 4, w: bb.width * fw + 8, h: bb.height * fh + 8 };
  };
  const bakeOne = el => new Promise(done => {
    if (!el.isConnected || el.dataset.baked) return done();
    el.dataset.baked = '1';
    const clone = el.cloneNode(true);
    clone.removeAttribute('transform'); clone.removeAttribute('class'); clone.removeAttribute('data-baked');
    // 부모에게서 물려받던 칠 · 선 값은 그림 안에 직접 적어 둠 (따로 떼어 그리면 사라지므로)
    const cs = getComputedStyle(el);
    ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin'].forEach(pr => {
      if (clone.hasAttribute(pr) || clone.style.getPropertyValue(pr)) return;
      clone.style.setProperty(pr, cs.getPropertyValue(pr).replace(/url\(["']?[^#"')]*#([^"')]+)["']?\)/g, 'url(#$1)'));
    });
    if (!scratch) { scratch = document.createElementNS(NS, 'svg'); scratch.setAttribute('aria-hidden', 'true'); scratch.style.cssText = 'position:absolute;left:-9999px;top:0;width:10px;height:10px;visibility:hidden;pointer-events:none'; body.appendChild(scratch); }
    scratch.appendChild(clone);
    let bb; try { bb = clone.getBBox(); } catch (e) { bb = null; }
    clone.remove();
    if (!bb || !bb.width || !bb.height) return done();
    const R = region(el, bb);
    const ctm = el.getScreenCTM && el.getScreenCTM();
    const k = ctm && (ctm.a || ctm.b) ? Math.hypot(ctm.a, ctm.b) : 1;
    let sc = Math.max(1, k) * Math.min(2, window.devicePixelRatio || 1);
    sc = Math.min(sc, 4096 / R.w, 4096 / R.h, Math.sqrt(6e6 / (R.w * R.h)));
    const pw = Math.max(1, Math.round(R.w * sc)), ph = Math.max(1, Math.round(R.h * sc));
    const defs = [...refsOf(clone)].map(id => new XMLSerializer().serializeToString(document.getElementById(id))).join('');
    const body0 = new XMLSerializer().serializeToString(clone);
    const root = getComputedStyle(document.documentElement);
    const vars = [...new Set((defs + body0).match(/--[a-z0-9-]+/g) || [])].map(v => `${v}: ${root.getPropertyValue(v).trim()};`).join(' ');
    const svg = `<svg xmlns="${NS}" width="${pw}" height="${ph}" viewBox="${R.x} ${R.y} ${R.w} ${R.h}"><style>svg { ${vars} }</style><defs>${defs}</defs>${body0}</svg>`;
    const src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const img = new Image();
    const swap = href => {
      if (!el.isConnected) return done();
      const g = document.createElementNS(NS, 'g');
      ['transform', 'class', 'style'].forEach(a => { if (el.hasAttribute(a) && !(a === 'style' && el.tagName !== 'g')) g.setAttribute(a, el.getAttribute(a)); });
      if (el.tagName !== 'g' && el.getAttribute('style')) g.removeAttribute('style');
      g.dataset.baked = '1';
      const im = document.createElementNS(NS, 'image');
      im.setAttribute('href', href); im.setAttribute('x', R.x); im.setAttribute('y', R.y); im.setAttribute('width', R.w); im.setAttribute('height', R.h); im.setAttribute('preserveAspectRatio', 'none');
      g.appendChild(im);
      el.replaceWith(g);
      done();
    };
    img.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = pw; c.height = ph;
        c.getContext('2d').drawImage(img, 0, 0, pw, ph);
        c.toBlob(b => { if (b) { URL.revokeObjectURL(src); swap(URL.createObjectURL(b)); } else swap(src); }, 'image/png');
      } catch (e) { swap(src); }   // 그림으로 못 바꾸면 SVG 그림 그대로라도 끼움
    };
    img.onerror = () => { URL.revokeObjectURL(src); delete el.dataset.baked; done(); };
    img.src = src;
  });
  // 화면에 먼저 보이는 것부터: 마우스 나비 → 첫 화면 풍경 · 격자 그래픽 → 메뉴 구름 → 두루마리 · 소나무
  const rank = el => el.closest('.mbf') ? 0 : el.closest('.landscape, .deco-cell') ? 1 : el.closest('.menu-panel') ? 2 : 3;
  let inFlight = 0;
  // 굽는 동안에는 그래픽 속 움직임을 잠깐 멈춰 둠 (굽기 전 효과를 매 장면 다시 계산하지 않게) — 다 구우면 다시 움직임
  const pump = () => {
    document.documentElement.classList.toggle('is-baking', bakeQ.length + inFlight > 0);
    while (inFlight < 3 && bakeQ.length) {
      bakeQ.sort((a, b) => rank(a) - rank(b));
      const el = bakeQ.shift();
      inFlight++;
      idle(() => bakeOne(el).then(() => { inFlight--; pump(); }));
    }
  };
  const bake = root => {
    root.querySelectorAll('svg [filter]').forEach(el => {
      if (el.closest('defs') || el.dataset.baked) return;
      if (el.parentElement.closest('[filter]')) return;           // 바깥쪽 필터만 구움
      if (el.querySelector(ANIM)) return;                          // 안에서 따로 움직이는 부분이 있으면 그대로 둠
      bakeQ.push(el);
    });
    pump();
  };

  // 나비 — 날개 결 선 · 가장자리 점 · 진한 테두리 (학생 선택 ①②)
  const WING = '<path d="M0 -4 C-14 -44 -52 -62 -70 -48 C-82 -36 -68 -8 -34 4 C-20 8 -8 4 0 0 Z"/><path d="M0 4 C-14 10 -40 16 -44 36 C-46 52 -26 56 -14 42 C-6 32 -2 16 0 8 Z"/>';
  const VEIN = [[-60, -52, -30, -36], [-72, -38, -36, -24], [-66, -18, -34, -12], [-44, -2, -24, -2], [-40, 42, -22, 22], [-26, 50, -14, 26], [-14, 40, -8, 22]]
    .map(([x, y, cx, cy]) => `<path d="M-2 ${y > 0 ? 6 : -2} Q${cx} ${cy} ${x} ${y}"/>`).join('');
  const SPOT = [[-64, -50, 2.6], [-73, -40, 2.4], [-74, -29, 2], [-68, -18, 1.8], [-40, 44, 2.2], [-31, 51, 2], [-21, 50, 1.6]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
  const HALF = `<g ${PAINT}><g fill="url(#ls-wing2)">${WING}</g></g><g fill="none" stroke-width="1.2" style="stroke: ${BG}" opacity=".9">${WING}</g>`
    + `<g fill="none" style="stroke: ${BG}" stroke-width="1.3" stroke-linecap="round" opacity=".8">${VEIN}</g><g style="fill: ${BG}" opacity=".9">${SPOT}</g>`;
  const BODY = `<g style="fill: ${mix(JA, 55, INK)}"><ellipse cy="6" rx="3.6" ry="20"/><circle cy="-17" r="4.6"/></g>`
    + `<g fill="none" style="stroke: ${BG}" stroke-width=".9" opacity=".6"><path d="M-3 -2 h6 M-3.4 6 h6.8 M-3 14 h6"/></g>`
    + `<g fill="none" style="stroke: ${INK}" stroke-width="1.4" stroke-linecap="round"><path d="M-2 -21 C-6 -38 -16 -46 -22 -42 C-26 -38 -20 -34 -18 -38"/><path d="M2 -21 C6 -38 16 -46 22 -42 C26 -38 20 -34 18 -38"/></g>`;
  // 날갯짓 기준점이 몸통(0,0)에 붙도록 작은 뷰포트로 감쌈 (날개가 떨어져 보이던 문제 수정)
  const butterfly = () => `<svg class="bf" overflow="visible" width="1" height="1" viewBox="0 0 1 1"><g class="ls-fly"><g class="wing-l">${HALF}</g><g class="wing-r" transform="scale(-1 1)">${HALF}</g>${BODY}</g></svg>`;

  // 말린 구름 — 봉우리마다 소용돌이 · 아래 결 선
  let cid = 0;
  function cloud(w, h, seed, x = 0, y = 0) {
    const r = rnd(seed), n = Math.max(3, Math.round(w / (h * 1.1))), step = w / n, base = h;
    let d = `M0 ${base}`; const tops = [];
    let px = 0, py = base;
    for (let i = 1; i <= n; i++) {
      const nx = i === n ? w : i * step + (r() - .5) * step * .3;
      const ny = i === n ? base : base - h * (.35 + r() * .35);
      const rad = Math.hypot(nx - px, ny - py) / 2 * (1.02 + r() * .2);
      d += ` A${f(rad)} ${f(rad)} 0 0 1 ${f(nx)} ${f(ny)}`;
      tops.push([(px + nx) / 2, (py + ny) / 2 - rad * .12, rad]);
      px = nx; py = ny;
    }
    d += ` C${f(w + h * .5)} ${f(base + h * .12)} ${f(w + h * .9)} ${f(base - h * .1)} ${f(w + h * .6)} ${f(base - h * .28)} C${f(w + h * .4)} ${f(base - h * .4)} ${f(w + h * .2)} ${f(base - h * .15)} ${f(w + h * .4)} ${f(base - h * .1)} C${f(w * .6)} ${f(base + 6)} ${f(w * .3)} ${f(base + 6)} 0 ${base} Z`;
    const id = `lsc${++cid}`;
    const swirl = tops.map(([cx, cy, rad]) => { const s = Math.max(4, rad * .2); return `<path d="M${f(cx - s * 1.6)} ${f(cy + s * .9)} C${f(cx - s * 1.8)} ${f(cy - s * .6)} ${f(cx - s * .2)} ${f(cy - s * 1.3)} ${f(cx + s * .7)} ${f(cy - s * .4)} C${f(cx + s * 1.3)} ${f(cy + s * .3)} ${f(cx + s * .4)} ${f(cy + s)} ${f(cx - s * .2)} ${f(cy + s * .4)} C${f(cx - s * .6)} ${f(cy)} ${f(cx - s * .1)} ${f(cy - s * .5)} ${f(cx + s * .2)} ${f(cy - s * .2)}"/>`; }).join('');
    const lines = [.22, .45].map((t, i) => `<path d="M${f(w * (.18 + i * .12))} ${f(base - h * t * .4 - 4)} Q${f(w * .5)} ${f(base - h * t * .4 - 10)} ${f(w * (.78 - i * .1))} ${f(base - h * t * .4 - 4)}"/>`).join('');
    return `<g transform="translate(${f(x)} ${f(y)})"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${f(w)}" y2="0"><stop offset="0" style="stop-color: ${mix(A, 70, BG)}"/><stop offset=".5" style="stop-color: ${mix(JA, 55, BG)}"/><stop offset="1" style="stop-color: ${mix(B, 80, BG)}"/></linearGradient></defs>`
      + `<g ${PAINT}><path fill="url(#${id})" d="${d}"/><path fill="none" stroke-width="1.4" style="stroke: ${BG}" opacity=".9" d="${d}"/></g>`
      + `<g fill="none" style="stroke: ${BG}" stroke-width="${f(Math.max(1.4, h / 40))}" stroke-linecap="round" opacity=".9">${swirl}${lines}</g></g>`;
  }

  // 운문 구름 (2026-12-08 구름 레퍼런스 3장) — 겹겹이 쌓인 둥근 덩어리 + 길게 흐르는 꼬리 띠 + 안쪽 소용돌이
  // 위는 크림빛 · 아래는 진한 보라 · 민트, 흰 하이라이트 선, 빛 번짐 · 입자
  function cloud2(w, h, seed) {
    const r = rnd(seed), id = `lc2_${++cid}`;
    const CREAM = mix(A, 6, BG);
    let defs = `<radialGradient id="${id}l" cx=".36" cy=".28" r=".78"><stop offset="0" style="stop-color: ${CREAM}"/><stop offset=".45" style="stop-color: ${mix(B, 40, BG)}"/><stop offset="1" style="stop-color: ${mix(JA, 85, BG)}"/></radialGradient>`
      + `<linearGradient id="${id}t" gradientUnits="userSpaceOnUse" x1="${f(w * .2)}" y1="0" x2="${f(w)}" y2="0"><stop offset="0" style="stop-color: ${mix(JA, 80, BG)}"/><stop offset=".55" style="stop-color: ${mix(B, 45, BG)}"/><stop offset="1" style="stop-color: ${CREAM}" stop-opacity=".2"/></linearGradient>`;
    // 꼬리 띠 3줄
    let tails = '';
    [[.76, .74, .12], [.9, .6, .085], [.6, .8, .07]].forEach(([ty, len, th], i) => {
      const x0 = w * (.22 + r() * .1), y0 = h * ty, L = w * len, t = h * th, a = h * .05 * (r() + .4);
      tails += `<path fill="url(#${id}t)" d="M${f(x0)} ${f(y0 - t)} C${f(x0 + L * .3)} ${f(y0 - t - a)} ${f(x0 + L * .62)} ${f(y0 - t + a)} ${f(x0 + L)} ${f(y0 - t * .2)} q${f(L * .05)} ${f(-t * .9)} ${f(-L * .04)} ${f(-t * 1.3)} q${f(L * .07)} ${f(t * .3)} ${f(L * .06)} ${f(t * 1.5)} C${f(x0 + L * .62)} ${f(y0 + t + a)} ${f(x0 + L * .3)} ${f(y0 + t - a)} ${f(x0)} ${f(y0 + t)} Z"/>`;
    });
    // 몸통 덩어리 (아래 줄 크게 · 위 줄 작게)
    let lobes = '', hi = '', sw = '';
    const n = 5;
    const row = (count, y, size, x0, x1) => {
      for (let i = 0; i < count; i++) {
        const k = count === 1 ? .5 : i / (count - 1), bulge = 1 - Math.abs(k - .5) * .7;
        const rad = h * size * bulge * (.85 + r() * .3), cx = w * (x0 + (x1 - x0) * k) + (r() - .5) * h * .08, cy = h * y - rad * .5 + (r() - .5) * h * .05;
        lobes += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(rad)}" fill="url(#${id}l)"/>`;
        hi += `<path d="M${f(cx - rad * .7)} ${f(cy - rad * .35)} A${f(rad * .82)} ${f(rad * .82)} 0 0 1 ${f(cx - rad * .05)} ${f(cy - rad * .8)}"/>`;
        if (rad > h * .2 && r() > .35) { const s2 = rad * .32; sw += `<path d="M${f(cx - s2 * 1.4)} ${f(cy + s2)} C${f(cx - s2 * 1.6)} ${f(cy - s2 * .4)} ${f(cx)} ${f(cy - s2 * 1.2)} ${f(cx + s2 * .8)} ${f(cy - s2 * .3)} C${f(cx + s2 * 1.3)} ${f(cy + s2 * .4)} ${f(cx + s2 * .3)} ${f(cy + s2)} ${f(cx - s2 * .2)} ${f(cy + s2 * .4)} C${f(cx - s2 * .5)} ${f(cy)} ${f(cx)} ${f(cy - s2 * .5)} ${f(cx + s2 * .3)} ${f(cy - s2 * .1)}"/>`; }
      }
    };
    row(3, .82, .36, .1, .4);
    row(2, .5, .27, .16, .34);
    return `<g><defs>${defs}</defs><g opacity=".92">${tails}</g><g fill="none" style="stroke: ${BG}" stroke-width="${f(Math.max(1, h / 100))}" opacity=".85">${tails.replace(/fill="url\([^)]*\)"/g, '')}</g><g ${PAINT}><ellipse cx="${f(w * .25)}" cy="${f(h * .76)}" rx="${f(w * .24)}" ry="${f(h * .17)}" fill="url(#${id}l)"/>${lobes}</g>`
      + `<g fill="none" style="stroke: ${BG}" stroke-width="${f(Math.max(1.2, h / 90))}" stroke-linecap="round" opacity=".75">${hi}</g>`
      + `<g fill="none" style="stroke: ${mix(JA, 70, BG)}" stroke-width="${f(Math.max(1, h / 110))}" stroke-linecap="round" opacity=".55">${sw}</g></g>`;
  }

  // 운문 띠구름 (2026-12-08) — 모양: 전통 운문(둥근 봉우리 · 안쪽 소용돌이 · 겹겹의 결 · 양 끝 가는 꼬리)
  // 색 · 질감: 가운데 크림빛 → 가장자리 보라 · 푸른빛, 뿌연 번짐 · 굵은 입자 (ls-haze)
  function cloud3(w, h, seed) {
    const r = rnd(seed), id = `lc3_${++cid}`;
    const CREAM = mix(A, 6, BG), BLUE = `color-mix(in oklch, ${B} 45%, ${JA})`;
    const x0 = w * (.14 + r() * .06), x1 = w * (.8 + r() * .06), base = h * .76, topY = h * .5;
    const n = 4 + Math.floor(r() * 3), step = (x1 - x0) / n, heads = [];
    // 위: 왼쪽 꼬리 → 봉우리들 → 오른쪽 꼬리
    let d = `M0 ${f(h * .66)} C${f(w * .05)} ${f(h * .6)} ${f(x0 * .7)} ${f(h * .66)} ${f(x0)} ${f(topY + h * .06)}`;
    let px = x0;
    for (let i = 1; i <= n; i++) {
      const nx = i === n ? x1 : x0 + step * i + (r() - .5) * step * .25;
      const big = 1 - Math.abs(i / n - .4) * .9;
      const ny = topY + (i === n ? h * .06 : -h * .05 * r());
      const rad = Math.hypot(nx - px, ny - (i === 1 ? topY + h * .06 : topY)) / 2 * (1.0 + big * .12);
      d += ` A${f(rad)} ${f(rad)} 0 0 1 ${f(nx)} ${f(ny)}`;
      heads.push([(px + nx) / 2, (ny + topY) / 2 - rad * .38, rad]);
      px = nx;
    }
    d += ` C${f(x1 + w * .06)} ${f(topY + h * .02)} ${f(w * .9)} ${f(h * .52)} ${f(w)} ${f(h * .5)}`;
    // 아래: 오른쪽 꼬리 → 물결진 아랫선 → 왼쪽 꼬리
    d += ` C${f(w * .92)} ${f(h * .56)} ${f(x1 + w * .04)} ${f(base - h * .02)} ${f(x1)} ${f(base)}`;
    const m = 3 + Math.floor(r() * 2), bs = (x1 - x0) / m;
    for (let i = 1; i <= m; i++) d += ` Q${f(x1 - bs * (i - .5))} ${f(base + h * (.07 + r() * .05))} ${f(x1 - bs * i)} ${f(base + (i === m ? 0 : h * .01))}`;
    d += ` C${f(x0 * .7)} ${f(base + h * .02)} ${f(w * .06)} ${f(h * .7)} 0 ${f(h * .66)} Z`;
    // 겹겹의 결 (몸통 안 가로 물결)
    const layers = [.58, .66].map((t, i) => `<path d="M${f(x0 + step * .3)} ${f(h * t)} q${f(step * .6)} ${f(-h * .06)} ${f(step * 1.2)} 0 t${f(step * 1.2)} 0 t${f(step * 1.2)} 0${i ? '' : ` t${f(step * 1.1)} 0`}"/>`).join('');
    // 봉우리 안 소용돌이
    const curls = heads.filter((_, i) => i % 2 === 0 || r() > .5).map(([cx, cy, rad]) => { const s2 = Math.max(4, rad * .38); return `<path d="M${f(cx - s2 * 1.5)} ${f(cy + s2 * .9)} C${f(cx - s2 * 1.7)} ${f(cy - s2 * .5)} ${f(cx)} ${f(cy - s2 * 1.25)} ${f(cx + s2 * .8)} ${f(cy - s2 * .35)} C${f(cx + s2 * 1.3)} ${f(cy + s2 * .35)} ${f(cx + s2 * .3)} ${f(cy + s2)} ${f(cx - s2 * .2)} ${f(cy + s2 * .4)} C${f(cx - s2 * .5)} ${f(cy)} ${f(cx)} ${f(cy - s2 * .5)} ${f(cx + s2 * .3)} ${f(cy - s2 * .1)}"/>`; }).join('');
    return `<g><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(h * .1)}" x2="0" y2="${f(h * .86)}"><stop offset="0" style="stop-color: ${mix(BLUE, 55, BG)}"/><stop offset=".3" style="stop-color: ${mix(A, 10, BG)}"/><stop offset=".55" style="stop-color: ${CREAM}"/><stop offset=".8" style="stop-color: ${mix(BLUE, 60, BG)}"/><stop offset="1" style="stop-color: ${mix(JA, 85, BG)}"/></linearGradient>`
      + `<linearGradient id="${id}x" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${w}" y2="0"><stop offset="0" style="stop-color: ${mix(JA, 70, BG)}"/><stop offset=".25" style="stop-color: ${BG}" stop-opacity="0"/><stop offset=".75" style="stop-color: ${BG}" stop-opacity="0"/><stop offset="1" style="stop-color: ${mix(BLUE, 70, BG)}"/></linearGradient></defs>`
      + `<g filter="url(#ls-haze)"><path fill="url(#${id})" d="${d}"/><path fill="url(#${id}x)" d="${d}"/>`
      + `<g fill="none" style="stroke: ${mix(JA, 55, BG)}" stroke-width="${f(h * .035)}" stroke-linecap="round" opacity=".7">${layers}</g>`
      + `<g fill="none" style="stroke: ${mix(BLUE, 70, BG)}" stroke-width="${f(h * .03)}" stroke-linecap="round" opacity=".8">${curls}</g></g></g>`;
  }

  // 솔잎 덩어리 — 둥근 잎 판 위에 가는 솔잎 선을 부채꼴로 (①)
  function needles(cx, cy, rx, ry, rot, seed) {
    const r = rnd(seed), k = Math.round(10 + rx / 3);
    const pad = `M${-rx} 0 C${-rx} ${-ry * 1.35} ${rx} ${-ry * 1.35} ${rx} 0 Q0 ${ry * .38} ${-rx} 0 Z`;
    let light = '', dark = '';
    for (let j = 0; j <= k; j++) {
      const t = Math.PI * (1.04 + .92 * j / k), ex = Math.cos(t) * rx * (.96 + r() * .2), ey = Math.sin(t) * ry * (1.05 + r() * .35);
      const seg = `<path d="M${f(ex * .18)} ${f(ry * .12)} L${f(ex)} ${f(ey)}"/>`;
      if (j % 3 === 1) dark += seg; else light += seg;
    }
    return `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(rot)})"><path fill="url(#ls-pine2)" ${PAINT} d="${pad}"/>`
      + `<g fill="none" stroke-linecap="round" stroke-width="1"><g style="stroke: ${mix(B, 55, BG)}" opacity=".75">${light}</g><g style="stroke: ${BG}" opacity=".8">${dark}</g></g></g>`;
  }

  // 연꽃 — 꽃잎마다 잎맥 (①)
  const PET = 'M0 -120 C30 -84 34 -26 0 0 C-34 -26 -30 -84 0 -120 Z';
  const PVEIN = `<g fill="none" style="stroke: ${BG}" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M0 -6 L0 -108"/><path d="M-2 -8 Q-14 -50 -10 -96"/><path d="M2 -8 Q14 -50 10 -96"/><path d="M-3 -10 Q-22 -40 -20 -74"/><path d="M3 -10 Q22 -40 20 -74"/></g>`;
  const petal = (rot, back) => `<g transform="rotate(${rot})"><path fill="url(#${back ? 'ls-petal2-back' : 'ls-petal2'})" ${PAINT} d="${PET}"/><path fill="none" style="stroke: ${BG}" stroke-width="1.6" opacity=".85" d="${PET}"/>${PVEIN}</g>`;
  const lotus = (x, y, s) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})">${[-62, 62, -34, 34].map(a => petal(a, true)).join('')}${[-18, 18, 0].map(a => petal(a)).join('')}<ellipse cy="-6" rx="16" ry="7" style="fill: ${mix(A, 40, INK)}" opacity=".7"/></g>`;
  const bud = (x, y, s, rot) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${f(s)})"><path fill="url(#ls-petal2)" ${PAINT} d="M0 -60 C18 -40 18 -10 0 0 C-18 -10 -18 -40 0 -60 Z"/><path fill="none" style="stroke: ${BG}" stroke-width="2" opacity=".7" d="M0 -4 L0 -54 M-3 -6 Q-10 -30 -6 -50 M3 -6 Q10 -30 6 -50"/></g>`;
  function leaf(x, y, rx, seed) {
    const r = rnd(seed), ry = rx * .26; let v = '';
    for (let j = 0; j < 14; j++) { const t = Math.PI * 2 * j / 14 + r() * .1; v += `<path d="M0 0 L${f(Math.cos(t) * rx * .92)} ${f(Math.sin(t) * ry * .9)}"/>`; }
    return `<g transform="translate(${f(x)} ${f(y)})"><ellipse rx="${f(rx)}" ry="${f(ry)}" fill="url(#ls-leaf2)" ${PAINT}/><g fill="none" style="stroke: ${mix(B, 40, BG)}" stroke-width="1" opacity=".8">${v}</g><path d="M0 0 L${f(rx * .95)} ${f(-ry * .2)} L${f(rx * .95)} ${f(ry * .2)} Z" style="fill: ${BG}"/></g>`;
  }
  const spark = (x, y, s) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(s)})"><g class="ls-spark"><path fill="url(#ls-spark)" d="M0 -20 C1 -6 6 -1 20 0 C6 1 1 6 0 20 C-1 6 -6 1 -20 0 C-6 -1 -1 -6 0 -20 Z"/></g></g>`;

  // 빛줄기 · 물방울 · 초승달 (레퍼런스 5)
  function rays(cx, cy, len, n, seed) {
    const r = rnd(seed); let g = '';
    for (let i = 0; i < n; i++) { const a = -170 + 160 * (i + r() * .6) / n, l = len * (.55 + r() * .5), w = len * (.012 + r() * .014); g += `<path transform="translate(${f(cx)} ${f(cy)}) rotate(${f(a + 90)})" fill="url(#ls-ray)" opacity="${f(.55 + r() * .4)}" d="M${f(-w)} 0 L0 ${f(-l)} L${f(w)} 0 Z"/>`; }
    return `<g filter="url(#ls-mist-r)">${g}</g>`;
  }
  function bubbles(x0, y0, w, h, n, seed) {
    const r = rnd(seed); let g = '';
    for (let i = 0; i < n; i++) { const rr = 2 + r() * 7; g += `<circle cx="${f(x0 + r() * w)}" cy="${f(y0 + r() * h)}" r="${f(rr)}" fill="url(#ls-bubble)" style="stroke: ${BG}" stroke-width=".8" opacity=".9"/>`; }
    return g;
  }
  const moon = (x, y, s) => `<path transform="translate(${f(x)} ${f(y)}) scale(${f(s)})" style="fill: ${mix(A, 20, BG)}" filter="url(#ls-glow)" d="M0 -14 A14 14 0 1 0 10 10 A11 11 0 1 1 0 -14 Z"/>`;
  body.insertAdjacentHTML('afterbegin', '<svg class="deco-defs" width="0" height="0" aria-hidden="true"><defs><filter id="ls-mist-r" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter></defs></svg>');

  // 산 — 비탈을 따라 짧은 붓질(준법) 선 (①)
  function peak(cx, base, w, h, seed, far) {
    const r = rnd(seed), l = cx - w / 2, rr = cx + w / 2, tx = cx + (r() - .5) * w * .2, ty = base - h;
    const d = `M${f(l)} ${f(base)} C${f(l + w * .18)} ${f(base - h * .3)} ${f(tx - w * .22)} ${f(ty + h * .25)} ${f(tx - w * .06)} ${f(ty + h * .06)} Q${f(tx)} ${f(ty - h * .04)} ${f(tx + w * .07)} ${f(ty + h * .1)} C${f(tx + w * .2)} ${f(ty + h * .3)} ${f(rr - w * .16)} ${f(base - h * .35)} ${f(rr)} ${f(base)} Z`;
    let tex = '';
    for (let j = 0; j < 9; j++) {
      const side = j % 2 ? 1 : -1, t = .15 + r() * .6, sx = tx + side * w * .32 * t, sy = ty + h * t;
      tex += `<path d="M${f(sx)} ${f(sy)} q${f(side * w * .05)} ${f(h * .06)} ${f(side * w * .03)} ${f(h * .16)}"/>`;
    }
    return `<path fill="url(#${far ? 'ls-far' : 'ls-peak'})" ${PAINT} d="${d}"/><g fill="none" style="stroke: ${mix(JA, 55, INK)}" stroke-width="1.2" stroke-linecap="round" opacity="${far ? .18 : .3}">${tex}</g>`;
  }
  const mist = (cx, cy, rx, ry) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" style="fill: ${BG}" filter="url(#ls-mist)" opacity=".9"/>`;

  // 소나무 줄기 — 굽이치는 선 + 껍질 결
  function trunkPath(pts) { let d = `M${f(pts[0][0])} ${f(pts[0][1])}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; d += ` C${f(x0)} ${f(y0 + (y1 - y0) * .5)} ${f(x1)} ${f(y1 - (y1 - y0) * .5)} ${f(x1)} ${f(y1)}`; } return d; }
  function bark(pts, seed, w) { const r = rnd(seed); let b = ''; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; for (let j = 0; j < 3; j++) { const t = r(), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; b += `<path d="M${f(x - w * .3)} ${f(y)} q${f(w * .3)} ${f(-w * .5)} ${f(w * .6)} ${f(-w * .2)}"/>`; } } return `<g fill="none" style="stroke: ${BG}" stroke-width="1" opacity=".45">${b}</g>`; }

  // ---------- 페이지 고르기 ----------
  const isHome = body.classList.contains('home');
  const listMain = document.querySelector('.list-main');
  const aboutMain = document.querySelector('.about-main');
  const isDetail = !isHome && !listMain && !aboutMain;

  // ===== 모든 페이지: Menu 패널 양옆 운문 구름 (위 알약 구름은 학생 요청으로 뺌, 2026-12-08) =====
  const panelEl = document.getElementById('menu');
  if (panelEl) {
    cid = 500;
    const one = (w, h, seed, cls) => `<svg class="mc ${cls}" viewBox="0 ${f(h * .12)} ${w} ${f(h * .9)}" overflow="visible" focusable="false">${cloud3(w, h, seed)}</svg>`;
    panelEl.insertAdjacentHTML('afterbegin', `<div class="menu-clouds" aria-hidden="true">`
      + `<div class="mc-side mc-l">${one(640, 200, 501, 'c1')}${one(560, 180, 502, 'c2')}${one(660, 210, 503, 'c3')}</div>`
      + `<div class="mc-side mc-r">${one(620, 195, 504, 'c1')}${one(580, 185, 505, 'c2')}${one(640, 205, 506, 'c3')}</div></div>`);
  }

  // ===== 메인 · 작업 상세: 날아다니다가 마우스 끝에 옆모습으로 내려앉는 나비 =====
  // 옆모습: 두 날개를 세워 겹친 모양 (발끝이 0,0 — 마우스 끝에 닿는 점)
  const SIDE = `<g class="side-wings" ${PAINT}>`
    + `<path class="sw-back" fill="url(#ls-side)" d="M-4 -12 C-6 -52 18 -84 50 -88 C64 -90 66 -76 58 -62 C46 -42 22 -26 -4 -12 Z" transform="rotate(-12 -4 -12)" opacity=".75"/>`
    + `<path class="sw-front" fill="url(#ls-side)" d="M-4 -12 C-12 -52 10 -88 46 -94 C60 -96 64 -82 56 -68 C46 -48 22 -28 -4 -12 Z"/>`
    + `<path fill="url(#ls-side)" d="M-4 -12 C10 -20 40 -30 54 -18 C62 -8 48 6 28 4 C12 3 2 -4 -4 -12 Z"/></g>`
    + `<g fill="none" style="stroke: ${mix(B, 85, BG)}" stroke-width="3.4" stroke-linecap="round" opacity=".85" filter="url(#ls-mist-s)">`
    + [[14, -40, 30, -50], [20, -32, 38, -42], [26, -24, 46, -34], [30, -14, 48, -18], [26, -6, 42, -4]].map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}"/>`).join('') + `</g>`
    + `<g fill="none" style="stroke: ${BG}" stroke-width="1.2" opacity=".9"><path d="M-4 -12 C-12 -52 10 -88 46 -94 C60 -96 64 -82 56 -68 C46 -48 22 -28 -4 -12"/></g>`
    + `<g style="fill: ${mix(JA, 55, INK)}"><ellipse cx="-4" cy="-10" rx="16" ry="3.2" transform="rotate(-14 -4 -10)"/><circle cx="-20" cy="-6" r="3.6"/></g>`
    + `<g fill="none" style="stroke: ${mix(JA, 55, INK)}" stroke-width="1.1" stroke-linecap="round"><path d="M-22 -8 C-30 -22 -36 -28 -44 -28"/><path d="M-21 -9 C-26 -26 -30 -34 -36 -36"/><path d="M-10 -7 L-12 0 M-4 -8 L-4 0 M2 -9 L5 0"/></g>`;
  // 날아다니는 앞모습도 앉은 옆모습과 같은 스타일 (흰빛 날개 · 민트 줄무늬 · 흰 테두리 · 보라 몸통)
  const LSTRIPE = [[-26, -26, -36, -14], [-38, -36, -50, -24], [-50, -44, -62, -32], [-60, -48, -70, -38], [-18, 22, -28, 28], [-22, 32, -33, 38]]
    .map(([x1, y1, x2, y2]) => `<path d="M${x1} ${y1} L${x2} ${y2}"/>`).join('');
  const LHALF = `<g ${PAINT}><g fill="url(#ls-wing-light)">${WING}</g></g>`
    + `<g fill="none" style="stroke: ${mix(B, 85, BG)}" stroke-width="3.4" stroke-linecap="round" opacity=".85" filter="url(#ls-mist-s)">${LSTRIPE}</g>`
    + `<g fill="none" style="stroke: ${BG}" stroke-width="1.2" opacity=".9">${WING}</g>`;
  const LBODY = `<g style="fill: ${mix(JA, 55, INK)}"><ellipse cy="6" rx="3" ry="18"/><circle cy="-15" r="3.8"/></g>`
    + `<g fill="none" style="stroke: ${mix(JA, 55, INK)}" stroke-width="1.1" stroke-linecap="round"><path d="M-2 -18 C-8 -32 -16 -40 -24 -40"/><path d="M2 -18 C8 -32 16 -40 24 -40"/></g>`;
  const butterflyLight = () => `<svg class="bf" overflow="visible" width="1" height="1" viewBox="0 0 1 1"><g class="ls-fly"><g class="wing-l">${LHALF}</g><g class="wing-r" transform="scale(-1 1)">${LHALF}</g>${LBODY}</g></svg>`;
  if (!reduce) {   // 마우스 나비: 모든 페이지 (메인 · 상세 → 전체 작업 · 소개까지, 2026-12-08)
    body.insertAdjacentHTML('afterbegin', '<svg class="deco-defs" width="0" height="0" aria-hidden="true"><defs><filter id="ls-mist-s" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter></defs></svg>');
    body.insertAdjacentHTML('beforeend', `<svg class="mbf" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"><g class="bf-front">${butterflyLight()}</g><g class="bf-side">${SIDE}</g></svg>`);
    const el = body.querySelector('.mbf');
    let mx = innerWidth * .78, my = innerHeight * .4, x = mx, y = my - 60, vx = 0, vy = 0, ang = 0, face = 1, lastMove = -9999, landed = false, seen = false, lx = 0, ly = 0;
    const aim = (px, py) => { mx = px; my = py; lastMove = performance.now(); seen = true; if (landed && Math.hypot(px - lx, py - ly) > 6) landed = false; };
    window.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') aim(e.clientX, e.clientY); }, { passive: true });
    window.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { aim(e.clientX, e.clientY); lastMove -= 400; } }, { passive: true });
    const tick = now => {
      const t = now / 1000, idle = now - lastMove > 450;
      let gx, gy;
      if (landed) { gx = lx; gy = ly; }
      else if (idle && seen) { gx = mx; gy = my; }                          // 멈추면 마우스 끝으로 내려옴
      else { gx = mx + Math.cos(t * 1.7) * 70 + Math.sin(t * .9) * 30; gy = my - 60 + Math.sin(t * 2.3) * 40; }   // 마우스 둘레를 날아다님
      const k = landed ? .3 : idle ? .06 : .035;
      vx += ((gx - x) * k - vx) * .25; vy += ((gy - y) * k - vy) * .25;
      x += vx; y += vy;
      if (!landed && idle && seen && Math.hypot(gx - x, gy - y) < 2.5) { landed = true; lx = mx; ly = my; }
      if (Math.abs(vx) > .3) face = vx > 0 ? 1 : -1;
      const want = landed ? 0 : Math.max(-35, Math.min(35, vx * 2.2));
      ang += (want - ang) * .12;
      el.classList.toggle('is-landed', landed);
      const bob = landed ? 0 : Math.sin(t * 9) * 3;
      el.style.transform = `translate(${f(x)}px, ${f(y + bob)}px) translate(-50%, -50%) rotate(${f(ang)}deg) scaleX(${-face})`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // 전체 작업 첫 화면 해 둘레에 빛줄기 · 물방울 · 초승달
  const sunLayer = document.querySelector('.landscape .ls-layer[data-depth=".05"]');
  sunLayer?.insertAdjacentHTML('afterbegin', rays(1010, 560, 420, 13, 5));
  sunLayer?.insertAdjacentHTML('beforeend', moon(1290, 230, 2.2) + bubbles(560, 260, 820, 420, 14, 9));

  // ===== 전체 작업: 작업 칸 사이사이 그래픽 4종 — 운문 구름 · 연꽃 · 나비 · 소나무 가지 (PRESS ROOM Publication처럼, 2026-12-08) =====
  {
    const W = 400, H = 250;
    // data-g 이름으로 고름 (빈칸은 deco-cell 없음)
    const kinds = {
      // 운문 구름 + 반짝임 (지금은 안 씀)
      cloud: () => { cid = 700; return `<g transform="translate(20 40)">${cloud3(360, 230, 711)}</g>` + spark(330, 50, 1.1) + spark(70, 200, .7); },
      // 연꽃 — 연잎 위 꽃 한 송이와 봉오리, 물방울
      lotus: () => leaf(170, 205, 120, 761) + lotus(210, 200, .95) + bud(95, 195, .9, -14) + bubbles(60, 40, 280, 70, 6, 763),
      // 나비 두 마리 + 반짝임
      butterfly: () => `<g transform="translate(150 130) scale(1.25)">${butterfly()}</g><g transform="translate(275 80) scale(.8) rotate(12)">${butterfly()}</g>` + spark(90, 70, 1) + spark(320, 190, .8),
      // 소나무 가지 + 초승달 (지금은 안 씀)
      // 해와 햇살 + 물방울 (작업 상세 Dolly Rani, 2026-12-08)
      sun: () => rays(200, 140, 150, 9, 801) + `<circle cx="200" cy="140" r="56" fill="url(#ls-sun)" ${PAINT}/>` + bubbles(70, 170, 260, 60, 6, 803) + spark(330, 60, .9),
      // 먼 산봉우리 + 초승달 (작업 상세 Diesel, 2026-12-08)
      peaks: () => moon(320, 50, 2.2) + peak(140, 230, 230, 160, 811, true) + peak(255, 235, 210, 125, 812) + mist(200, 228, 170, 26) + spark(70, 70, .8),
      pine: () => moon(320, 60, 2.2) + `<path fill="none" stroke="url(#ls-trunk)" stroke-width="7" stroke-linecap="round" d="M20 210 C110 190 170 170 250 150 S350 130 385 120"/>`
        + needles(250, 145, 90, 36, -6, 781) + needles(130, 185, 70, 28, 4, 782) + needles(345, 122, 55, 24, -10, 783) + spark(80, 70, .8),
    };
    document.querySelectorAll('.grid-deco .deco-cell[data-g]').forEach(cell => {
      const k = kinds[cell.dataset.g]; if (!k) return;
      cell.innerHTML = `<svg viewBox="0 0 ${W} ${H}" overflow="visible" focusable="false">${k()}</svg>`;
    });
    // 작업 상세: 양옆 빈 곳에 그 작업 색의 그래픽 한 개씩 (넓은 화면만, 2026-12-08 학생 선택 ②)
    const wm = document.querySelector('.work-main[data-deco]'), wk = wm && kinds[wm.dataset.deco];
    if (wk) body.insertAdjacentHTML('beforeend', ['l', 'r'].map(s => `<div class="work-deco work-deco-${s}" aria-hidden="true"><svg viewBox="0 0 ${W} ${H}" overflow="visible" focusable="false">${wk()}</svg></div>`).join(''));
  }

  // ===== 전체 작업: 격자 양옆으로 두루마리처럼 펼쳐지는 풍경 =====
  if (listMain) {
    const grid = listMain.querySelector('.grid'), bar = listMain.querySelector('.filter');
    listMain.classList.add('has-scroll');
    listMain.insertAdjacentHTML('beforeend', ['l', 'r'].map(s => `<div class="scroll-side scroll-${s}" aria-hidden="true"><div class="scroll-paper"></div><div class="scroll-cover"><span class="scroll-rod"></span></div><span class="scroll-rod scroll-rod-top"></span></div>`).join(''));
    const sides = [...listMain.querySelectorAll('.scroll-side')];
    const paint = (W, H, seed, flip) => {
      const r = rnd(seed); cid = seed * 10; let g = '';
      // 위: 구름 · 겹친 봉우리 · 안개
      g += rays(W * .5, H * .13, W * .9, 9, seed + 2) + moon(W * .78, H * .03, W / 90) + cloud(W * .9, W * .2, seed + 1, W * .02, H * .015) + bubbles(0, H * .02, W, H * .1, 6, seed + 4);
      const pk = [[.62, .17, 1.6, .1, 1], [.15, .22, 1.4, .09, 1], [.3, .27, 1.3, .12, 0], [.85, .32, 1.2, .1, 0], [.5, .41, 1.7, .13, 1], [.2, .49, 1.2, .08, 0]];
      pk.forEach(([cx, by, w, h, far], i) => { g += peak(W * cx, H * by, W * w, Math.min(H * h, W * 1.15), seed + i * 7, !!far) + mist(W * cx, H * by - 4, W * w * .55, W * .1); });
      if (!flip) g += `<g fill="none" style="stroke: ${mix(B, 55, BG)}" stroke-width="1.4" opacity=".8">${[0, 1, 2, 3].map(k => `<path d="M${f(W * (.46 + k * .025))} ${f(H * .3)} L${f(W * (.47 + k * .025))} ${f(H * .4)}"/>`).join('')}</g>`;
      g += cloud(W * .8, W * .18, seed + 3, W * .1, H * .51);
      // 가운데: 굽이치는 소나무
      const pts = []; for (let i = 0; i <= 8; i++) pts.push([W * (.5 + (r() - .5) * .34), H * (.56 + i * .035)]);
      g += `<path fill="none" stroke="url(#ls-trunk)" stroke-width="${f(Math.max(5, W * .07))}" stroke-linecap="round" ${PAINT} d="${trunkPath(pts)}"/>` + bark(pts, seed + 5, W * .07);
      pts.forEach(([px, py], i) => { if (i % 2) return; const side = i % 4 ? 1 : -1; g += `<path fill="none" stroke="url(#ls-trunk)" stroke-width="3" stroke-linecap="round" d="M${f(px)} ${f(py)} q${f(side * W * .18)} ${f(-W * .06)} ${f(side * W * .3)} ${f(-W * .02)}"/>` + needles(px + side * W * .3, py - W * .03, W * .26, W * .1, side * 6, seed + i) + needles(px + side * W * .12, py - W * .08, W * .18, W * .08, -side * 4, seed + i + 50); });
      g += needles(pts[0][0], pts[0][1] - 4, W * .34, W * .13, 0, seed + 99);
      g += `<g transform="translate(${f(W * .3)} ${f(H * .62)}) scale(${f(W / 260)})">${butterfly()}</g>`;
      // 아래: 연못 · 연잎 · 연꽃 — 두루마리가 끝나는 곳
      g += mist(W * .5, H * .87, W * .7, W * .12);
      g += `<rect x="0" y="${f(H * .9)}" width="${f(W)}" height="${f(H * .1)}" fill="url(#ls-water)" ${PAINT}/>`;
      g += `<g fill="none" style="stroke: ${BG}" stroke-width="1.2" opacity=".7">${[.92, .94, .96, .98].map((t, i) => `<path d="M${f(W * (.08 + i * .05))} ${f(H * t)} q${f(W * .2)} -3 ${f(W * .42)} 0 t${f(W * .4)} 0"/>`).join('')}</g>`;
      g += `<path fill="none" style="stroke: ${mix(NOK, 70, INK)}" stroke-width="1.6" d="M${f(W * .55)} ${f(H * .93)} Q${f(W * .5)} ${f(H * .91)} ${f(W * .56)} ${f(H * .885)}"/>`;
      g += leaf(W * .3, H * .93, W * .3, seed + 61) + leaf(W * .72, H * .96, W * .26, seed + 62) + bud(W * .2, H * .925, W / 260, -12);
      g += lotus(W * .56, H * .89, W / 300) + bubbles(0, H * .84, W, H * .06, 7, seed + 8);
      g += spark(W * .2, H * .2, W / 120) + spark(W * .8, H * .48, W / 160) + spark(W * .7, H * .8, W / 140);
      return `<svg viewBox="0 0 ${f(W)} ${f(H)}" width="${f(W)}" height="${f(H)}" focusable="false"${flip ? ' class="is-flip"' : ''}>${g}</svg>`;
    };
    let H = 0;
    const build = () => {
      const on = getComputedStyle(sides[0]).display !== 'none';
      if (!on) return;
      const hero = listMain.querySelector('.list-hero'); const top = Math.max(bar.offsetTop, hero ? hero.offsetTop + hero.offsetHeight + 8 : 0), bottom = grid.offsetTop + grid.offsetHeight;
      const nh = Math.round(bottom - top);
      const W = sides[0].clientWidth;
      if (nh === H && sides[0].dataset.w === String(W)) return;
      H = nh;
      sides.forEach((s, i) => { s.style.top = `${top}px`; s.style.height = `${H}px`; s.dataset.w = W; s.querySelector('.scroll-paper').innerHTML = paint(W, H, i ? 31 : 17, i === 1); });
      sides.forEach(bake);
      move();
    };
    const move = () => {
      if (!H) return;
      const vh = innerHeight, top = sides[0].getBoundingClientRect().top;
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * .8 - top) / (H - vh * .2 + 100)));
      sides.forEach(s => { s.querySelector('.scroll-cover').style.transform = `translateY(${f(p * H)}px)`; });
    };
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
    new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(build, 120); }).observe(grid);
    let ticking = false;
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { move(); ticking = false; }); } }, { passive: true });
    build();
    document.fonts?.ready.then(build);
    window.addEventListener('load', build);
  }

  // ===== 소개: 첫 화면 옆 소나무 — 내려가면 가지가 도구 · 수상 · 활동 줄을 따라 뻗음 =====
  if (aboutMain) {
    aboutMain.classList.add('has-pine');
    aboutMain.insertAdjacentHTML('afterbegin', '<div class="pine-wrap" aria-hidden="true"></div>');
    const wrap = aboutMain.querySelector('.pine-wrap');
    const head = aboutMain.querySelector('.about-head');
    const blocks = [...aboutMain.querySelectorAll('.about-block')].slice(0, 3);   // 도구 · 수상 · 활동
    let branches = [], y0 = 0, y1 = 1;
    const build = () => {
      const W = aboutMain.clientWidth, H = aboutMain.scrollHeight, small = W < 700;
      const right = head.offsetLeft + Math.max(head.offsetWidth, blocks[0].offsetWidth);
      const tx = right - (small ? 18 : 50), tw = small ? 6 : 12;
      y0 = head.offsetTop + (small ? 10 : 30);
      const last = blocks[blocks.length - 1];
      y1 = last.offsetTop + last.offsetHeight * .6;
      const r = rnd(5), pts = [];
      const n = Math.max(4, Math.round((y1 - y0) / 140));
      for (let i = 0; i <= n; i++) pts.push([tx + (i ? (r() - .5) * (small ? 10 : 34) : 0), y0 + (y1 - y0) * i / n]);
      const s = small ? .55 : 1;
      let crown = '';
      [[-90, 26, 70, 24, -4], [-20, 0, 80, 28, 3], [-150, 64, 54, 20, -8], [-60, 70, 66, 22, 5], [10, 52, 50, 18, 6]].forEach(([dx, dy, rx, ry, rot], i) => { const cx = tx + dx * s, cy = y0 + dy * s, ty = y0 + (dy + 40) * s; crown = `<path fill="none" stroke="url(#ls-trunk)" stroke-width="${small ? 2 : 3.5}" stroke-linecap="round" d="M${f(tx)} ${f(ty)} Q${f((tx + cx) / 2)} ${f(ty)} ${f(cx)} ${f(cy + 2)}"/>` + crown + needles(cx, cy, rx * s, ry * s, rot, 70 + i); });
      let br = '';
      blocks.forEach((b, i) => {
        const by = b.offsetTop - 8, len = Math.min(W * (small ? .36 : .42), 520), ex = tx - len;
        const d = `M${f(tx)} ${f(by + 10)} C${f(tx - len * .3)} ${f(by - 10)} ${f(tx - len * .6)} ${f(by + 6)} ${f(ex)} ${f(by - 4)}`;
        let cl = '';
        [.35, .62, .92].forEach((t, j) => { const cx = tx - len * t, rx = (small ? 30 : 60) * (1 - j * .15); cl += `<g class="pine-cl" style="transition-delay: ${f(.25 + j * .18)}s; transform-origin: ${f(cx)}px ${f(by)}px">${needles(cx, by - 2, rx, rx * .42, (j % 2 ? 5 : -5), 200 + i * 10 + j)}</g>`; });
        br += `<g class="pine-br" data-y="${f(by)}"><path class="pine-limb" pathLength="1" fill="none" stroke="url(#ls-trunk)" stroke-width="${small ? 3 : 5}" stroke-linecap="round" d="${d}"/>${cl}</g>`;
      });
      wrap.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" focusable="false">`
        + `<defs><clipPath id="pine-clip" clipPathUnits="userSpaceOnUse"><rect class="pine-clip-r" x="0" y="0" width="${W}" height="${H}"/></clipPath></defs>`
        + `<g clip-path="url(#pine-clip)"><path class="pine-trunk" pathLength="1" fill="none" stroke="url(#ls-trunk)" stroke-width="${tw}" stroke-linecap="round" ${PAINT} d="${trunkPath(pts)}"/></g>`
        + `<g class="pine-bark">${bark(pts, 9, tw)}</g>${br}<g class="pine-crown">${crown}<g transform="translate(${f(tx - 200 * s)} ${f(y0 + 10)}) scale(${f(.32 * s)}) rotate(-18)">${butterfly()}</g></g></svg>`;
      branches = [...wrap.querySelectorAll('.pine-br')];
      bake(wrap);
      grow();
    };
    const grow = () => {
      const trunk = wrap.querySelector('.pine-trunk'); if (!trunk) return;
      const reach = reduce ? 1e9 : scrollY + innerHeight * .78 - aboutMain.offsetTop;
      const p = Math.min(1, Math.max(.12, (reach - y0) / (y1 - y0)));
      trunk.style.strokeDashoffset = f(1 - p);
      wrap.querySelector('.pine-clip-r')?.setAttribute('height', f(y0 + (y1 - y0) * p + 6));   // 구운 줄기 그림도 같이 자라게
      wrap.querySelector('.pine-bark').style.clipPath = `inset(0 0 ${f(100 - (y0 + (y1 - y0) * p) / aboutMain.scrollHeight * 100)}% 0)`;
      branches.forEach(b => b.classList.toggle('is-grown', reach > +b.dataset.y + 20));
    };
    let rt, ticking = false;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { grow(); ticking = false; }); } }, { passive: true });
    build();
    document.fonts?.ready.then(build);
  }
  // 처음 그린 그래픽 전부 굽기 (메뉴 구름 · 격자 그래픽 · 풍경 · 마우스 나비)
  if (document.readyState === 'complete') bake(body); else window.addEventListener('load', () => bake(body));
})();
