const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), seg = (p, a, b) => clamp((p - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
function onScroll(fn) { let q = false; const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }; addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); fn(); }
function progress(el) { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - innerHeight)); }
function whenSeen(el, fn, t = .35) { new IntersectionObserver(es => es.forEach(e => fn(e.isIntersecting)), { threshold: t }).observe(el); }
{ const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .2 }); $$('.rise').forEach(e => io.observe(e)); }
const shell = (el, cls, label, html) => { el.classList.add('phone', cls); el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); el.innerHTML = '<div class="scr">' + html + '</div>'; };
/* Each demo is a timeline: draw(t). It can run by itself or follow the scroll. */
/* PicAxe 2.3. Sizes, tilts and colors come from the app's own code: 1pt there is .2273cqw here. */
function picaxe(el) {
  const C = [['k1', 2019, 7, 'Monument Valley, UT', -1.5], ['j2', 2021, 5, 'Page, AZ', 2.2], ['k2', 2021, 5, 'Page, AZ', -2.6], ['k6', 2023, 3, 'Yosemite, CA', 1.3], ['k11', 2024, 2, 'Moab, UT', -2], ['k4', 2024, 2, 'Moab, UT', 2.5]], GO = ['skip', 'delete', 'skip', 'sort'], N = 7;
  shell(el, 'pa', 'PicAxe: swiping through photos from June 10 in past years', '<img class="bg" src="assets/p/ui-picaxe.jpg" alt=""><span class="n undo"><svg viewBox="0 0 24 24"><path d="M8.500 4 3.500 9l5 5M4 9h10.500a5.500 5.500 0 0 1 0 11H9" fill="none" stroke="currentColor" stroke-width="2.900" stroke-linecap="round" stroke-linejoin="round"/></svg>Undo</span><span class="n del"></span><div class="deck">' + C.map(([f, y, a, w], i) => '<div class="card"><img src="assets/p/' + f + '.jpg" alt=""><b>Jun 10, ' + y + '</b><i>' + w + '</i><em>' + a + ' years ago</em>' + (GO[i] ? '<div class="tint ' + GO[i] + '"><span>' + GO[i] + '</span></div>' : '') + '</div>').reverse().join('') + '</div><span class="n done"></span><span class="n left"></span><div class="bar">' + '<b></b>'.repeat(N) + '</div><img class="sheet" src="assets/p/picaxe-albums.jpg" alt=""><div class="isle"></div>');
  const cards = $$('.card', el).reverse(), tints = $$('.tint', el).reverse(), undo = $('.undo', el), del = $('.del', el), done = $('.done', el), left = $('.left', el), bars = $$('.bar b', el), sheet = $('.sheet', el);
  const trash = '<svg viewBox="0 0 24 24"><path d="M9 3h6l1 2h4v2H4V5h4zM6 9h12l-1 11q-.1 2-2 2H9q-1.900 0-2-2z" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="1.800" stroke-linejoin="round"/></svg>Delete ';
  let was = -1;
  return { still: [.2, .62, .62, .98], len: 4, draw(t) {
    const n = Math.min(3, Math.floor(t)), h = t - n, up = n === 3;
    // a drag that shows its stamp, a short hold so it can be read, then it flies
    const drag = ease(seg(h, .28, .52)) * 102, fly = ease(seg(h, up ? .66 : .68, up ? .8 : .84)), top = n + (fly >= 1 && !up ? 1 : 0), pull = fly > 0 ? 1 : clamp(drag / 110) * .8;
    cards.forEach((c, i) => {
      const d = i - n, tilt = C[i][4]; let x = 0, y = 0, r = tilt, k = 1, show = d >= 0 && d < 4;
      if (d === 0) { if (up) y = mix(-drag * 1.6, -900, fly); else { const g = GO[i] === 'delete' ? -1 : 1; x = g * mix(drag, 600, fly); r += clamp(x / 20, -10, 10); } show = fly < 1; }
      else if (d > 0) { const q = Math.min(2, Math.max(0, d - Math.max(pull, fly))); y = 13 * q; k = 1 - .04 * q; c.style.setProperty('--ink', up || d > 1 ? 0 : clamp(pull)); }
      if (d === 0) c.style.setProperty('--ink', 1);
      c.style.visibility = show ? 'visible' : 'hidden'; c.style.transform = 'translate(' + x * .25 + 'cqw,' + y * .25 + 'cqw) rotate(' + r + 'deg) scale(' + k + ')';
      if (tints[i]) tints[i].style.opacity = d === 0 ? seg(h, .4, .45) : 0;
    });
    const at = Math.min(top, 3); if (at !== was) { was = at; const gone = GO.slice(0, at).filter(g => g === 'delete').length; undo.style.opacity = at ? 1 : 0; del.style.opacity = gone ? 1 : 0; del.innerHTML = trash + Math.max(1, gone); done.innerHTML = at + 1 + '<small> of ' + N + '</small>'; left.textContent = N - at - 1 + ' left'; bars.forEach((b, i) => b.className = i < at ? 'did' : i === at ? 'now' : ''); }
    const s = up ? ease(seg(h, .78, .92)) : 0; sheet.style.opacity = up ? seg(h, .76, .86) : 0; sheet.style.transform = 'translateY(' + (1 - s) * 5 + '%)';
  } };
}
const BOLT = '<svg class="bolt" viewBox="0 0 24 24"><path d="M14.6 1.2 4.4 13.4h6.2L8.9 22.8 19.6 10h-6.4z"/></svg>', FLAME = '<svg class="flame" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12.2 1c.5 3.6-1 5.2-2.8 7.2C7.3 10.5 5 12.4 5 16a7.2 7.2 0 0 0 14.3 0c0-3.400-1.500-5.300-2.600-7.300-.2 1.300-.7 2.100-1.5 2.700C15.7 7.2 14.9 3 12.2 1Zm.1 12.200c1.7 1.3 2.9 2.5 2.9 4.300a3 3 0 0 1-6 0c0-1.400.7-2.2 1.500-3.100.2.700.5 1 .9 1.200.300-.800.500-1.500.700-2.400Z"/></svg>';
const LINES = []; for (let i = 0; i < 5; i++) LINES.push([0,1,2,3,4].map(c => i * 5 + c), [0,1,2,3,4].map(r => r * 5 + i)); LINES.push([0,6,12,18,24], [4,8,12,16,20]);
const arms = i => [[0,0],[1,0],[-1,0],[0,1],[0,-1]].map(([y, x]) => [Math.floor(i / 5) + y, i % 5 + x]).filter(([r, c]) => r >= 0 && r < 5 && c >= 0 && c < 5).map(([r, c]) => r * 5 + c);
const stamp = (b, i) => { const n = b.slice(); arms(i).forEach(k => { if (n[k] < 3) n[k] = n[k] === 0 ? 1 : n[k] === 1 ? 0 : 3; }); return n; };
/* 0 empty, 1 your icon, 2 their icon, 3 locked yours, 4 locked theirs */
const MOVES = [{ b: [2,0,0,0,0, 0,0,0,0,0, 0,0,0,0,0, 0,0,0,0,0, 0,0,0,0,2], at: 12 }, { b: [2,2,1,0,1, 0,2,2,0,0, 1,2,0,4,0, 0,0,1,0,3, 0,0,0,3,0], at: 6 }, { b: [1,1,1,3,3, 4,0,0,4,3, 2,2,2,3,3, 2,0,2,0,4, 0,0,0,2,0], at: 11 }];
function cells(host) { host.innerHTML = Array(25).fill('<div class="cell">' + BOLT + FLAME + '</div>').join(''); return [...host.children]; }
function boardDraw(c) { let last = ''; return t => { const i = Math.min(2, Math.floor(t)), h = t - i, m = MOVES[i], n = h > .55 ? stamp(m.b, m.at) : m.b, a = arms(m.at), g = h > .22 && h <= .55, line = h > .68 && LINES.find(l => l.every(k => n[k] === 3)), key = i + '|' + (h > .55) + g + !!line; if (key !== last) { last = key; c.forEach((e, k) => { e.className = 'cell s' + n[k] + (g && a.includes(k) ? ' ghost' : '') + (h > .55 && n[k] === 3 && m.b[k] !== 3 && !line ? ' flip' : '') + (line && line.includes(k) ? ' win' : ''); }); } return { n, g, line }; }; }
function plus5(el) {
  shell(el, 'p5', 'Plus 5: stamping a plus and locking five in a line', '<img class="bg" src="assets/p/ui-plus5.jpg" alt=""><div class="grid"></div><span class="cnt c-op"></span><span class="cnt c-me"></span><p class="msg"></p>');
  const go = boardDraw(cells($('.grid', el))), msg = $('.msg', el), a = $('.c-op', el), b = $('.c-me', el);
  return { still: [.9, .9, .95], len: 3, draw(t) { const { n, g, line } = go(t); msg.textContent = line ? 'You win! Five in a line.' : g ? 'Tap the same square again to confirm.' : t % 1 > .55 ? '' : 'Your turn'; a.textContent = n.filter(v => v === 4).length; b.textContent = n.filter(v => v === 3).length; } };
}
function pokekeys(el) {
  const S = [['kb-letters', 'Type like normal'], ['kb-iv', 'Check your catch'], ['kb-numbers', 'Give it a name']];
  shell(el, 'pk', 'PokeKeys: the keyboard, the IV check and the number layout', '<span class="clock">9:41</span><div class="isle"></div><p class="say"></p>' + S.map(s => '<img class="kb" src="assets/p/' + s[0] + '.jpg" alt="">').join(''));
  const k = $$('.kb', el), say = $('.say', el); let was = -1;
  return { len: 3, draw(t) { const i = Math.min(2, Math.floor(t)); if (i === was) return; was = i; k.forEach((e, j) => e.classList.toggle('on', j === i)); say.textContent = S[i][1]; } };
}
/* Runs a demo by itself while it is on screen. */
function play(demo, secs, end) { let id, t0, on = false; const stop = () => { on = false; cancelAnimationFrame(id); }; const start = () => { stop(); if (calm) return demo.draw(demo.len - .05); on = true; t0 = null; const f = n => { if (!on) return; if (t0 === null) t0 = n; const p = (n - t0) / 1000 / secs; demo.draw(Math.min(p, .999) * demo.len); if (p >= 1.06) { if (end) return end(); t0 = n; } id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); }; demo.draw(calm ? demo.len - .05 : 0); return { start, stop }; }
