// Privex: logo chữ X, Mực, màn chuyển cảnh, trang giới thiệu có cử động
const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches;
const xLogo = '<svg viewBox="0 0 100 100" aria-hidden="true"><path class="cl" d="M4 8H32L64 50 32 92H4L36 50Z"/><path class="cr" d="M96 8H68L36 50 68 92H96L64 50Z"/><path class="cd" d="M50 31.600L64 50 50 68.400 36 50Z"/></svg>';
const DOG = `<svg viewBox="0 0 400 400" aria-hidden="true"><g class="bo"><path d="M70 400c4-84 50-133 130-133s126 49 130 133z" fill="url(#fu)"/><g class="lk"><g class="hs"><path class="ear eL" d="M92 34c34 18 62 44 78 78l-62 62c-20-44-26-92-16-140z" fill="url(#fu)"/><path class="ear eR" d="M308 34c-34 18-62 44-78 78l62 62c20-44 26-92 16-140z" fill="url(#fu)"/><path class="ear eL" d="M106 66c18 14 34 30 44 50l-32 34c-12-28-16-56-12-84z" fill="#6A769C"/><path class="ear eR" d="M294 66c-18 14-34 30-44 50l32 34c12-28 16-56 12-84z" fill="#6A769C"/><path d="M200 90c62 0 100 34 100 86 0 34-14 56-32 78-20 26-42 46-68 46s-48-20-68-46c-18-22-32-44-32-78 0-52 38-86 100-86z" fill="url(#fu)"/><path d="M200 196c30 0 52 18 52 46 0 30-24 54-52 54s-52-24-52-54c0-28 22-46 52-46z" fill="#53608A"/><path class="hp" d="M185 264h30v14a15 15 0 01-30 0z" fill="#F08F92"/><g class="no"><path d="M174 214c0-10 52-10 52 0 0 14-12 26-26 26s-26-12-26-26z" fill="#04060C"/><path d="M186 213q10-5 20-2" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" fill="none"/></g><path d="M200 240v14m-22 6q11 12 22-1 11 13 22 1" fill="none" stroke="#04060C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g class="bw bL"><path d="M138 143q12-12 28-7" stroke="#D9963F" stroke-width="13" stroke-linecap="round" fill="none"/></g><g class="bw bR"><path d="M262 143q-12-12-28-7" stroke="#D9963F" stroke-width="13" stroke-linecap="round" fill="none"/></g><ellipse cx="152" cy="174" rx="22" ry="20" fill="url(#am)"/><ellipse cx="248" cy="174" rx="22" ry="20" fill="url(#am)"/><g clip-path="url(#ec)"><g class="pl"><g class="pu"><circle cx="152" cy="174" r="12" fill="#04060C"/><circle cx="157" cy="168" r="4" fill="#fff"/></g><g class="pu"><circle cx="248" cy="174" r="12" fill="#04060C"/><circle cx="253" cy="168" r="4" fill="#fff"/></g></g><ellipse class="li" cx="152" cy="174" rx="25" ry="23" fill="#222A41"/><ellipse class="li" cx="248" cy="174" rx="25" ry="23" fill="#192035"/></g><path class="hp" d="M134 180q18-22 36 0M230 180q18-22 36 0" fill="none" stroke="#FFC94D" stroke-width="7" stroke-linecap="round"/></g></g><path d="M118 296c50 30 114 30 164 0l8 28c-56 34-124 34-180 0z" fill="url(#ik)"/><path class="tg" d="M200 320l30 10v27c0 21-12 34-30 43-18-9-30-22-30-43v-27z" fill="#FFD76A"/><path class="tx" d="M184 335h10l12 16-12 16h-10l12-16z" fill="#0C3247"/><path class="tx" d="M216 335h-10l-12 16 12 16h10l-12-16z" fill="#2489B8"/><path class="ck" d="M187 359l10 10 17-20" fill="none" stroke="#184A38" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path class="ex" d="M200 343v20m0 12v1" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g></svg>`;
// ---- Mực: mỗi tâm trạng là một trạng thái cử động ----
const MOOD = { calm: 'idle', hello: 'hello', happy: 'safe', think: 'think', alert: 'alert', mark: 'idle' };
const MOOD_TEXT = { idle: 'Đang canh', hello: 'Đang canh', listen: 'Đang nghe bạn gõ', sniff: 'Đang nhận ảnh', think: 'Đang kiểm tra', safe: 'Xong rồi', alert: 'Có chỗ cần xem' };
let moodT = 0;
function mucMood(m, hold) {
  const s = MOOD[m] || m; document.querySelectorAll('[data-muc=live]').forEach(d => { d.dataset.s = s; }); const t = document.getElementById('muc-sub'); if (t) t.textContent = MOOD_TEXT[s] || MOOD_TEXT.idle;
  clearTimeout(moodT); if (!hold && (s === 'safe' || s === 'alert' || s === 'hello')) moodT = setTimeout(() => mucMood('idle'), 6000);
}
const paintBrand = root => {
  (root || document).querySelectorAll('[data-x]').forEach(el => { if (!el.firstElementChild) el.innerHTML = xLogo; });
  (root || document).querySelectorAll('[data-muc]').forEach(el => { if (!el.firstElementChild) { el.innerHTML = DOG; el.classList.add('dog'); el.dataset.s = el.dataset.s || 'idle'; } });
};
// đầu và mắt nhìn theo chuột hoặc ngón tay
const look = (() => {
  let last = 0, ev = null, raf = 0; const cl = (v, m) => Math.max(-m, Math.min(m, v));
  const aim = (d, X, Y) => { const r = d.getBoundingClientRect(); if (!r.width || r.bottom < -80 || r.top > innerHeight + 80) return; const a = cl((X - r.left - r.width / 2) / Math.max(90, r.width * .95), 1), b = cl((Y - r.top - r.height * .45) / Math.max(90, r.width * .95), 1), h = d.querySelector('.lk'), e = d.querySelector('.pl'); if (!h) return; h.style.transform = `translate(${a * 15}px,${b * 11}px) rotate(${a * 5}deg)`; e.style.transform = `translate(${a * 9}px,${b * 8}px)`; };
  const all = (X, Y) => document.querySelectorAll('.dog').forEach(d => aim(d, X, Y));
  if (!STILL) {
    for (const k of ['pointermove', 'pointerdown']) addEventListener(k, e => { ev = e; last = performance.now(); raf = raf || requestAnimationFrame(() => { raf = 0; all(ev.clientX, ev.clientY); }); }, { passive: true });
    setInterval(() => { if (document.hidden || performance.now() - last < 2600) return; document.querySelectorAll('.dog').forEach(d => { const r = d.getBoundingClientRect(); aim(d, r.left + r.width * (Math.random() * 2.6 - .8), r.top + r.height * (Math.random() * 1.3 - .1)); }); }, 1600);
  }
  return all;
})();
// ---- Hai lớp chắn: mở app và chuyển màn hình ----
function xWipe(first) {
  if (STILL) return; const w = document.createElement('div'); w.className = 'xwipe' + (first ? ' first' : ''); w.setAttribute('aria-hidden', 'true'); w.innerHTML = `<i></i><i></i><span class="x go">${xLogo}</span>`;
  document.body.append(w); setTimeout(() => w.remove(), first ? 1900 : 900);
}
{ let v0 = null; document.addEventListener('pc:view', e => { if (v0 !== null && v0 !== e.detail) xWipe(); v0 = e.detail; }); addEventListener('DOMContentLoaded', () => { v0 = v0 || 'landing'; }); }

// ---- Trang giới thiệu ----
function siteInit() {
  const hero = gE('dau-trang'), L = hero.querySelector('.L'), R = hero.querySelector('.Rr');
  if (!STILL) hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(), a = (e.clientX - b.left) / b.width - .5, c = (e.clientY - b.top) / b.height - .5; hero.style.setProperty('--px', e.clientX - b.left + 'px'); hero.style.setProperty('--py', e.clientY - b.top + 'px'); L.style.transform = `translate(${a * 7}px,${c * 5}px)`; R.style.transform = `translate(${-a * 7}px,${-c * 5}px)`; }, { passive: true });
  // dòng dữ liệu mẫu bị che khi qua vạch của Mực
  const fw = gE('flow'), cv = gE('flow-cv'), dog = gE('flow-dog'), x = cv.getContext('2d'), W = ['Trần Minh Anh', '0912 345 678', 'CCCD 001 204 008 899', '18 Duy Tân, Hà Nội', 'minhanh@example.com', 'Sinh ngày 14/05/2004', 'Thẻ 9704 0000 1234 5678', 'Biển số 30A 123.45', 'Mã đơn SPX0699284', 'Hộ chiếu C1234567'], COL = ['#1D6F95', '#5BA9C8', '#E3A32B', '#1D6F95', '#0C3247', '#5BA9C8', '#2E9C8A', '#1D6F95', '#8FC3D7', '#0C3247'], AL = ['Tài khoản sẽ bị khóa trong 24h', 'Đọc giúp em mã OTP', 'Bạn đã trúng thưởng 1 tỷ', 'Chuyển tiền gấp cho công an'];
  let w = 0, h = 0, rows = [], gx = null, gt = null, on = false, raf = 0;
  const build = () => { const d = Math.min(2, devicePixelRatio || 1), b = fw.getBoundingClientRect(); w = b.width; h = b.height; if (!w) return; cv.width = w * d; cv.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); const fs = w < 600 ? 17 : 21, n = Math.max(6, Math.round(h / 50)); x.font = `500 ${fs}px "Be Vietnam Pro",sans-serif`; rows = Array.from({ length: n }, (_, r) => { const it = []; let p = 0, k = r * 3; while (p < w + 900) { const al = (k * 7 + r) % 9 === 4, i = (k * 3 + r) % 10, t = al ? AL[(k + r) % 4] : W[i], tw = x.measureText(t).width; it.push({ t, al, p, tw, c: COL[i] }); p += tw + (w < 600 ? 34 : 56); k++; } return { it, len: p, y: (r + .5) * h / n, v: 14 + ((r * 37) % 5) * 7, o: (r * 211) % 700, fs }; }); };
  const draw = t => {
    if (!rows.length) return; const target = gt ?? w * (.56 + Math.sin(t / 2600) * .13); gx = STILL ? (gt ?? w * .55) : gx == null ? target : gx + (target - gx) * .07; x.clearRect(0, 0, w, h); x.textBaseline = 'middle'; x.font = `500 ${rows[0].fs}px "Be Vietnam Pro",sans-serif`;
    for (const s of [0, 1]) { x.save(); x.beginPath(); x.rect(s ? gx : 0, 0, s ? w - gx : gx, h); x.clip(); for (const r of rows) for (const i of r.it) { let p = (i.p + r.o + t / 1000 * r.v) % r.len; if (p > w) p -= r.len; if (p + i.tw < 0 || p > w) continue; const bh = r.fs * 1.35; if (!s) { x.fillStyle = i.al ? '#C9472B' : '#10324A'; x.fillText(i.t, p, r.y + 1); } else if (i.al) { x.strokeStyle = x.fillStyle = '#C9472B'; x.lineWidth = 1.5; x.beginPath(); x.roundRect(p - 8, r.y - bh / 2, i.tw + 16, bh, 8); x.stroke(); x.fillText('Đã cảnh báo', p + 4, r.y + 1); } else { x.fillStyle = i.c; x.beginPath(); x.roundRect(p - 4, r.y - bh / 2, i.tw + 8, bh, 8); x.fill(); } } x.restore(); }
    x.fillStyle = '#1D6F95'; x.fillRect(gx - 1.5, 0, 3, h); dog.style.left = gx + 'px';
  };
  const loop = t => { raf = 0; if (!on || document.hidden) return; draw(t); raf = requestAnimationFrame(loop); }, wake = () => { if (STILL) draw(0); else if (!raf) raf = requestAnimationFrame(loop); };
  new IntersectionObserver(e => { on = e[0].isIntersecting; if (on) wake(); }).observe(fw); document.addEventListener('visibilitychange', () => on && wake()); new ResizeObserver(() => { build(); draw(performance.now()); }).observe(fw); document.fonts.ready.then(() => { build(); draw(0); });
  fw.addEventListener('pointermove', e => { gt = e.clientX - fw.getBoundingClientRect().left; if (STILL) draw(0); }); fw.addEventListener('pointerleave', () => { gt = null; });
  // két: chữ thành mã
  const C = ['Hộ chiếu C1234567', 'Mật khẩu wifi nhà', 'Thẻ 9704 0000 1234', 'Sổ BHXH 0123456789'], H16 = '0123456789abcdef', cy = gE('cipher'); cy.innerHTML = C.map(() => '<span></span>').join(''); const cs = [...cy.children]; let k = 40; const enc = () => { k = (k + 1) % 90; cs.forEach((s, i) => { const f = Math.min(1, Math.max(0, (k - 14 - i * 7) / 16)) * (k > 78 ? Math.max(0, (90 - k) / 12) : 1); s.textContent = [...C[i]].map((c, j) => j / C[i].length < f ? H16[Math.random() * 16 | 0] : c).join(''); }); }; enc(); if (!STILL) setInterval(() => { if (document.body.dataset.view === 'landing' && !document.hidden) enc(); }, 90);
  tryInit();
}
// Hỏi thử Mực ngay ở trang giới thiệu: dùng đúng bộ soi thật của app, không gửi gì đi
function tryInit() {
  const kn = gE('try-stage'), dog = gE('try-dog'), log = gE('try-log'), inp = gE('try-in'); let busy = false, un = 0; const wait = t => new Promise(r => setTimeout(r, STILL ? 0 : t));
  const st = s => { dog.dataset.s = s; kn.dataset.s = s; gE('try-st').textContent = MOOD_TEXT[s]; }, add = (html, c) => { const p = document.createElement('p'); p.className = c || ''; p.innerHTML = html; log.append(p); while (log.children.length > 4) log.firstChild.remove(); };
  add('Chào bạn, mình là Mực. Gửi mình tin nhắn lạ hoặc thông tin bạn sắp chia sẻ, mình xem giúp.');
  const NUM = /(?:\d[ .-]?){8,}\d/g;
  const send = async t => {
    t = t.trim().slice(0, 600); if (busy || !t) return; busy = true; clearTimeout(un); add(escapeHtml(t), 'u'); st('sniff'); await wait(900); st('think'); await wait(1100); const r = PCF.scam(t), p = PCF.plain(t);
    if (/lo (gui|doc|chuyen|dua)|bi lo|lo roi|bi lua/.test(p)) { st('safe'); add('<b>Bình tĩnh, làm theo thứ tự</b>1. Gọi ngân hàng nếu có dính tới tiền. 2. Đổi mật khẩu liên quan. 3. Giữ lại toàn bộ tin nhắn làm bằng chứng. Trong app mình có danh sách từng bước cho từng trường hợp.'); }
    else if (r.lv > 1) { st('alert'); add(`<b>${r.lv === 3 ? 'Rất giống lừa đảo' : 'Đáng ngờ, kiểm tra lại đã'}</b>${escapeHtml((r.signs.slice(0, 3).map(s => s.t).concat(r.links.filter(l => l.bad).slice(0, 1).map(l => 'Link ' + l.h + ' không chính thức'))).join('. '))}. Đừng bấm link, đừng đọc mã, đừng chuyển tiền.`, 'a'); }
    else if ((t.match(NUM) || []).length) { st('safe'); add('<b>Đã che số trong tin</b>' + escapeHtml(t).replace(NUM, m => `<mark>${m}</mark>`)); }
    else { st('safe'); add('Mình chưa thấy số cá nhân hay dấu hiệu lừa đảo quen thuộc. Nếu họ hối thúc hoặc đòi tiền thì vẫn nên dừng lại.'); }
    busy = false; un = setTimeout(() => st('idle'), 5200);
  };
  gE('try-form').addEventListener('submit', e => { e.preventDefault(); const v = inp.value; inp.value = ''; send(v); }); inp.addEventListener('input', () => { if (busy) return; clearTimeout(un); st(inp.value ? 'listen' : 'idle'); un = setTimeout(() => !busy && st('idle'), 2600); });
  gE('try-chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) send(b.dataset.t); });
}
addEventListener('DOMContentLoaded', () => {
  paintBrand(); siteInit(); let seen = false; try { seen = sessionStorage.getItem('pclip_intro'); sessionStorage.setItem('pclip_intro', '1'); } catch { } if (!seen) xWipe(true);
  document.addEventListener('click', e => { const d = e.target.closest('.dog'); if (!d) return; d.classList.remove('pat'); void d.offsetWidth; d.classList.add('pat'); clearTimeout(d._p); d._p = setTimeout(() => d.classList.remove('pat'), 1500); });
});
