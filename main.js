// main.js — 메인 표지 · 썸네일 줄 · Menu 패널 · 영상 (모든 페이지 공통)
(() => {
  // ----- Menu 패널 -----
  const panel = document.getElementById('menu');
  const openers = document.querySelectorAll('.menu-open');
  let lastFocus = null;
  function openMenu() {
    if (!panel) return;
    lastFocus = document.activeElement;
    panel.hidden = false;
    openers.forEach(b => b.setAttribute('aria-expanded', 'true'));
    panel.querySelector('.menu-close')?.focus();
  }
  function closeMenu() {
    if (!panel) return;
    panel.hidden = true;
    openers.forEach(b => b.setAttribute('aria-expanded', 'false'));
    lastFocus?.focus();
  }
  openers.forEach(b => b.addEventListener('click', openMenu));
  panel?.querySelector('.menu-close')?.addEventListener('click', closeMenu);
  panel?.addEventListener('click', e => { if (e.target === panel) closeMenu(); });
  panel?.querySelector('.to-contact')?.addEventListener('click', e => {
    e.preventDefault();
    panel.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ----- 영상 (D 단추로 크게) -----
  const layer = document.getElementById('video');
  const video = layer?.querySelector('video');
  function openVideo() {
    if (!layer || !video) return;
    const tall = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
    const src = tall ? video.dataset.tall : video.dataset.wide;
    if (video.getAttribute('src') !== src) video.src = src;
    layer.hidden = false;
    video.play().catch(() => {});
    layer.querySelector('.video-close')?.focus();
  }
  function closeVideo() {
    if (!layer || !video) return;
    video.pause();
    layer.hidden = true;
  }
  layer?.querySelector('.video-close')?.addEventListener('click', closeVideo);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (layer && !layer.hidden) closeVideo(); else if (panel && !panel.hidden) closeMenu(); }
  });

  // ----- Versus 카드뉴스: 인스타그램 게시물처럼 넘겨 보기 -----
  document.querySelectorAll('.ig-post').forEach(post => {
    const track = post.querySelector('.ig-track');
    const slides = [...track.children];
    const count = post.querySelector('.ig-count');
    const dots = [...post.querySelectorAll('.ig-dots span')];
    const prev = post.querySelector('.ig-prev'), next = post.querySelector('.ig-next');
    let cur = 0;
    const render = i => {
      cur = i;
      count.textContent = `${i + 1}/${slides.length}`;
      dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
      prev.hidden = i === 0;
      next.hidden = i === slides.length - 1;
    };
    // 단추 · 화살표: 바로 그 장으로 표시를 바꾸고 미끄러지듯 넘김
    const go = i => {
      i = Math.max(0, Math.min(slides.length - 1, i));
      render(i);
      track.scrollTo({ left: i * track.clientWidth });
    };
    // 손가락 · 트랙패드로 밀어 넘기면 멈춘 자리로 표시
    let t = null;
    const update = () => { clearTimeout(t); t = setTimeout(() => render(Math.round(track.scrollLeft / track.clientWidth)), 80); };
    track.addEventListener('scroll', update, { passive: true });
    prev.addEventListener('click', () => go(cur - 1));
    next.addEventListener('click', () => go(cur + 1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); go(cur - 1); }
    });
    window.addEventListener('resize', () => track.scrollTo({ left: cur * track.clientWidth, behavior: 'instant' }));
  });

  // ----- 전체 작업: 분류 줄 -----
  const filterBar = document.querySelector('.filter');
  filterBar?.addEventListener('click', e => {
    const b = e.target.closest('button[data-filter]');
    if (!b) return;
    const f = b.dataset.filter;
    filterBar.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on); });
    document.querySelectorAll('.grid li').forEach(li => { const c = li.dataset.cat; li.hidden = f !== 'all' && (!c || !c.split(' ').includes(f)); });   // 구름 칸은 전체일 때만
    const n = document.querySelector('.now-title');
    if (n) n.textContent = `${b.textContent} · 작업 ${document.querySelectorAll('.grid li[data-cat]:not([hidden])').length}개`;
  });

  // ----- 전체 작업: 첫 화면 풍경 겹겹이 다른 속도로 움직임 -----
  const layers = [...document.querySelectorAll('.ls-layer[data-depth]')];
  if (layers.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    const move = () => {
      const y = Math.min(window.scrollY, window.innerHeight);
      layers.forEach(l => { l.style.transform = `translateY(${y * parseFloat(l.dataset.depth)}px)`; });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
  }

  // ----- 메인: 전체 화면 표지 + 계속 흐르는 썸네일 줄 (BD85 방식) -----
  const track = document.querySelector('.strip-track');
  const img = document.querySelector('.viewer-img');
  if (!track || !img) {
    document.querySelectorAll('.video-open').forEach(b => b.addEventListener('click', openVideo));
    return;
  }
  // 끊김 없이 흐르게: 화면 폭을 꽉 채울 만큼 같은 목록을 여러 번 이어 붙이고, 그 덩어리를 한 번 더 복제 (복제본은 화면 낭독에서 숨김)
  const originals = [...track.children];
  const addCopy = li => {
    const copy = li.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.querySelectorAll('button').forEach(b => b.tabIndex = -1);
    track.appendChild(copy);
  };
  const setW = track.scrollWidth || 1;
  const reps = Math.max(1, Math.ceil((window.innerWidth * 1.2) / setW));   // 한 덩어리 = 원본 × reps (화면보다 길게)
  for (let k = 1; k < reps * 2; k++) originals.forEach(addCopy);
  // 빠르게 흐르게: 1초에 약 70px (학생 요청, 2026-12-08)
  track.style.animationDuration = `${Math.max(8, (setW * reps) / 70).toFixed(1)}s`;
  document.querySelectorAll('.video-open').forEach(b => b.addEventListener('click', openVideo));

  const fill = document.querySelector('.viewer-fill');
  const link = document.querySelector('.viewer-link');
  // 큰 화면이 영상 장면일 때 누르면 영상이 열림 (2026-12-08)
  link?.addEventListener('click', e => { if (link.getAttribute('href') === '#video') { e.preventDefault(); openVideo(); } });
  const nowTitle = document.querySelector('.now-title');
  const items = originals.map(li => li.querySelector('.thumb[data-full]')).filter(Boolean);
  let now = 0;

  // 화면 비율과 이미지 비율이 비슷하면 꽉 채우고(cover), 많이 다르면 자르지 않고(contain) 뒤를 같은 이미지의 흐린 색으로 채움
  function fit() {
    if (!img.naturalWidth) return;
    const ir = img.naturalWidth / img.naturalHeight;
    const vr = window.innerWidth / window.innerHeight;
    const force = items[now]?.dataset.fit === 'cover';   // 학생이 꽉 채우기로 정한 이미지 (Born Pink 목업 · 영상 장면, 2026-12-08)
    img.classList.toggle('is-cover', force || Math.abs(Math.log(ir / vr)) < 0.25);
  }
  img.addEventListener('load', fit);
  window.addEventListener('resize', fit);

  function show(i) {
    const t = items[i];
    if (!t || i === now && img.getAttribute('src') === t.dataset.full) return;
    now = i;
    const want = t.dataset.full;
    setTimeout(() => {
      if (items[now].dataset.full !== want) return;
      img.classList.add('is-fading');
      const next = new Image();
      next.onload = () => {
        if (items[now].dataset.full !== want) return;
        img.src = want;
        img.alt = t.dataset.alt || '';
        if (fill) fill.style.backgroundImage = `url("${want}")`;
        img.classList.remove('is-fading');
      };
      next.src = want;
    }, 0);
    link.href = t.dataset.href;
    if (nowTitle) nowTitle.textContent = t.dataset.title;
    document.querySelectorAll('.thumb[data-full]').forEach(b => b.classList.toggle('is-active', b.dataset.full === t.dataset.full));
  }
  if (fill) fill.style.backgroundImage = `url("${items[0].dataset.full}")`;
  if (img.complete) fit();

  // 올리거나(마우스) 누르면(폰) 그 이미지가 화면 가득
  track.addEventListener('mouseover', e => {
    const b = e.target.closest('.thumb[data-full]');
    if (b) show(items.findIndex(t => t.dataset.full === b.dataset.full));
  });
  track.addEventListener('click', e => {
    const b = e.target.closest('.thumb[data-full]');
    if (!b) return;
    const i = items.findIndex(t => t.dataset.full === b.dataset.full);
    if (b.classList.contains('video-open')) { show(i); return; }   // 영상 칸: 큰 화면에 장면을 띄우고, 영상은 video-open 단추가 엶
    if (i === now && window.matchMedia('(hover: hover)').matches) { location.href = b.dataset.href; return; }
    show(i);
  });
  track.addEventListener('focusin', e => {
    const b = e.target.closest('.thumb[data-full]');
    if (b) show(items.findIndex(t => t.dataset.full === b.dataset.full));
  });

  // 스크롤 · 화살표 · 폰 밀기로 다음 · 이전 이미지
  const busy = () => (panel && !panel.hidden) || (layer && !layer.hidden);
  let locked = false;
  function step(d) {
    if (locked) return;
    locked = true; setTimeout(() => { locked = false; }, 350);
    show((now + d + items.length) % items.length);
  }
  window.addEventListener('wheel', e => {
    if (busy() || Math.abs(e.deltaY) < 4) return;
    step(e.deltaY > 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener('keydown', e => {
    if (busy()) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') step(-1);
  });
  let startX = null, startY = null;
  const viewer = document.querySelector('.viewer');
  viewer?.addEventListener('touchstart', e => { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
  viewer?.addEventListener('touchend', e => {
    if (startY === null || busy()) return;
    const dx = startX - e.changedTouches[0].clientX, dy = startY - e.changedTouches[0].clientY;
    const d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
    if (Math.abs(d) > 40) { e.preventDefault(); step(d > 0 ? 1 : -1); }
    startX = startY = null;
  });
})();
