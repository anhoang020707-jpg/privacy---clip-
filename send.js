// Privex: trang "Gửi ảnh". Mỗi người nhận một khối lớn, che và đóng dấu riêng từng người.
const PXG = (() => {
  const esc = t => escapeHtml(String(t)), S = () => studioState, MAXN = 30, PREVIEW = 1100;
  const acct = () => !!currentUser && currentUser !== 'demo';
  const STYLES = { black: 'Bôi đen', stripe: 'Sọc', label: 'Nhãn loại', dots: 'Chấm •••', emoji: 'Sticker', pixelate: 'Ô vuông', blur: 'Làm mờ', frost: 'Kính mờ' };
  const WEAK = ['pixelate', 'blur', 'frost'];
  const POS = { tile: 'Lặp chéo khắp ảnh', center: 'Một dòng giữa ảnh', bottom: 'Góc dưới', top: 'Góc trên' };
  const COLORS = { '#ffffff': 'Trắng', '#000000': 'Đen', '#d22f1f': 'Đỏ', '#14587a': 'Xanh' };
  const WM_TEXT = 'Chỉ gửi cho {tên}, {ngày}';
  const catName = c => (PII_CATALOG[c] && PII_CATALOG[c].name) || 'Phần khác';
  let copies = [], seq = 0, sig = '', type = '', keep = true, page = null, io = null, bases = new Map(), busy = false;

  const clone = () => S().regions.map(r => ({ ...r, custom: { ...(r.custom || {}) }, off: !!r.off, cs: '' }));
  const signature = () => JSON.stringify(S().regions.map(r => [r.id, r.x, r.y, r.w, r.h, !!r.off]));
  function newCopy(from) {
    const w = S().watermark || {};
    return {
      n: ++seq, to: !from && seq === 1 && PCF.st.purpose === 'khac' ? (PCF.st.otherName || '') : '', why: from ? from.why : '', preset: from ? from.preset : '', style: from ? from.style : '',
      hid: from ? from.hid : true,
      wm: from ? { ...from.wm } : { on: !!w.enabled, text: w.enabled && w.text ? w.text : WM_TEXT, pos: 'tile', op: 22, size: 3, color: '#ffffff' },
      regs: from ? from.regs.map(r => ({ ...r })) : clone(), sel: null, draw: matchMedia('(pointer:fine)').matches, el: null
    };
  }
  function reset() { copies = []; seq = 0; sig = ''; type = ''; keep = true; bases = new Map(); close(); }

  // ---- dựng ảnh ----
  function baseAt(k) {
    if (k >= 1) return S().sourceCanvas;
    let c = bases.get(k);
    if (!c) { const s = S().sourceCanvas; c = document.createElement('canvas'); c.width = Math.round(s.width * k); c.height = Math.round(s.height * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(s, 0, 0, c.width, c.height); bases.set(k, c); }
    return c;
  }
  function mark(x, W, H, wm, name) {
    const text = String(wm.text || '').replace(/\{tên\}/g, name || 'người nhận').replace(/\{ngày\}/g, PCF.today()).trim();
    if (!wm.on || !text) return;
    let fs = Math.max(11, Math.min(W, H) * wm.size / 100);
    x.save(); x.font = `700 ${fs}px "Be Vietnam Pro", Inter, sans-serif`; x.textBaseline = 'middle';
    if (wm.pos !== 'tile') { const tw = x.measureText(text).width, max = W * (wm.pos === 'center' ? .92 : .9); if (tw > max) { fs *= max / tw; x.font = `700 ${fs}px "Be Vietnam Pro", Inter, sans-serif`; } }
    x.globalAlpha = wm.op / 100; x.fillStyle = wm.color; x.strokeStyle = wm.color === '#000000' ? '#ffffff' : '#000000'; x.lineWidth = Math.max(1, fs / 16); x.lineJoin = 'round';
    const put = (u, v) => { x.strokeText(text, u, v); x.fillText(text, u, v); };
    if (wm.pos === 'tile') {
      x.translate(W / 2, H / 2); x.rotate(-.45); const L = Math.hypot(W, H), tw = x.measureText(text).width + fs * 2;
      for (let v = -L / 2, k = 0; v < L / 2; v += fs * 4, k++) for (let u = -L / 2 - (k % 2) * tw / 2; u < L / 2; u += tw) put(u, v);
    } else { x.textAlign = 'center'; put(W / 2, wm.pos === 'center' ? H / 2 : wm.pos === 'top' ? fs * 1.2 : H - fs * 1.2); }
    x.restore();
  }
  function purpose(x, W, H, why) { // dòng mục đích nhỏ ở góc dưới, để trống thì không in
    const t = String(why || '').trim(); if (!t) return;
    let fs = Math.max(11, Math.min(W, H) * .028); const text = 'Dùng cho: ' + t, font = () => x.font = `600 ${fs}px "Be Vietnam Pro", Inter, sans-serif`;
    x.save(); font(); const tw = x.measureText(text).width, max = W * .92; if (tw > max) { fs *= max / tw; font(); }
    const w = x.measureText(text).width, pad = fs * .45;
    x.fillStyle = 'rgba(0,0,0,.55)'; x.fillRect(pad, H - fs - pad * 3, w + pad * 2, fs + pad * 2);
    x.fillStyle = '#ffffff'; x.textBaseline = 'middle'; x.fillText(text, pad * 2, H - fs / 2 - pad * 2); x.restore();
  }
  function compose(cp, maxSide) {
    const s = S().sourceCanvas, k = maxSide ? Math.min(1, maxSide / Math.max(s.width, s.height)) : 1, src = baseAt(k);
    const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const x = c.getContext('2d'); x.drawImage(src, 0, 0);
    cp.regs.filter(r => !r.off).forEach(r => {
      const m = resolveMask(r), st = r.cs || cp.style;
      if (st) { m.style = st; m.intensity = 100; }
      applyMaskToContext(x, src, { ...r, ...m, pad: (+m.pad || 0) * k, x: r.x * k, y: r.y * k, w: r.w * k, h: r.h * k });
    });
    S().overlays.forEach(o => { if (!o.img || !o.img.complete) return; x.save(); if (o.kind !== 'cover') x.globalAlpha = o.opacity ?? 1; x.drawImage(o.img, o.x * k, o.y * k, o.w * k, o.h * k); x.restore(); });
    mark(x, c.width, c.height, cp.wm, cp.to.trim()); purpose(x, c.width, c.height, cp.why);
    c.k = k; return c;
  }
  // Khung nét đứt chỉ để chỉnh, không có trong ảnh tải về
  function paint(cp, drag) {
    const cv = cp.el && cp.el.querySelector('canvas'); if (!cv || !cp.cache) return;
    const k = cp.cache.k, x = cv.getContext('2d'); cv.width = cp.cache.width; cv.height = cp.cache.height; x.drawImage(cp.cache, 0, 0);
    const lw = Math.max(2, cv.width / 350);
    cp.regs.forEach(r => {
      const on = r.id === cp.sel; if (!on && !r.off) return;
      x.save(); x.lineWidth = on ? lw * 1.8 : lw; x.setLineDash(on ? [] : [lw * 4, lw * 3]); x.strokeStyle = on ? '#ff6a3d' : '#12803c'; x.strokeRect(r.x * k, r.y * k, r.w * k, r.h * k); x.restore();
    });
    if (drag) { x.save(); x.lineWidth = lw; x.fillStyle = 'rgba(255,106,61,.25)'; x.strokeStyle = '#ff6a3d'; x.fillRect(drag.x, drag.y, drag.w, drag.h); x.strokeRect(drag.x, drag.y, drag.w, drag.h); x.restore(); }
  }
  function redraw(cp) { if (!cp.el || !cp.seen) return; cp.cache = compose(cp, PREVIEW); paint(cp); }

  // ---- giao diện một khối ----
  const regName = (cp, r) => r.source === 'manual' ? 'Tự khoanh ' + (cp.regs.filter(q => q.source === 'manual').indexOf(r) + 1) : (r.label || catName(r.cat));
  const opts = (map, cur) => Object.entries(map).map(([k, v]) => `<option value="${k}" ${k === cur ? 'selected' : ''}>${esc(v)}</option>`).join('');
  function side(cp) {
    const sel = cp.regs.find(r => r.id === cp.sel), presets = { '': 'Giữ như ở màn che ảnh' }; PCF.PURPOSES.forEach(p => presets[p.id] = p.name);
    const weak = WEAK.includes(cp.style) || cp.regs.some(r => !r.off && WEAK.includes(r.cs));
    return `<fieldset><legend>Che ở đâu</legend>
        <button type="button" class="btn ${cp.draw ? 'btn-main' : ''}" data-s="draw" aria-pressed="${cp.draw}">${cp.draw ? 'Đang khoanh: kéo trên ảnh' : 'Khoanh thêm chỗ che'}</button>
        <div class="sp-chips">${cp.regs.map(r => `<button type="button" class="sp-chip ${r.id === cp.sel ? 'sel' : ''}" data-s="chip" data-id="${esc(r.id)}" aria-pressed="${!r.off}">${esc(regName(cp, r))}: ${r.off ? 'để hở' : 'che'}</button>`).join('') || '<span class="hint">Chưa có chỗ nào. Kéo trên ảnh để khoanh.</span>'}</div>
        ${sel ? `<div class="sp-sel"><b>${esc(regName(cp, sel))}</b><div class="row"><button type="button" class="btn btn-sm" data-s="toggle">${sel.off ? 'Che lại' : 'Để hở'}</button><label class="sp-inline">Kiểu riêng<select class="pf-in" data-s="cs"><option value="">Theo cả bản</option>${opts(STYLES, sel.cs)}</select></label>${sel.source === 'manual' ? '<button type="button" class="btn btn-sm" data-s="drop">Xóa vùng</button>' : ''}</div></div>` : ''}
        <label class="lbl">Che sẵn theo nơi nhận<select class="pf-in" data-s="preset">${opts(presets, cp.preset)}</select></label></fieldset>
      <fieldset><legend>Kiểu che</legend><select class="pf-in" data-s="style" aria-label="Kiểu che cho cả bản"><option value="">Như ở màn che ảnh</option>${opts(STYLES, cp.style)}</select>
        ${weak ? '<p class="note note-warn">Làm mờ, ô vuông, kính mờ có thể bị đọc lại. Số giấy tờ nên bôi đen.</p>' : ''}</fieldset>
      <fieldset><legend>Dấu ẩn để tra ai làm lộ</legend><label class="check"><input type="checkbox" data-s="hid" ${cp.hid ? 'checked' : ''}><span>Gắn dấu ẩn (mắt khó thấy)</span></label>
        ${cp.hid ? '' : '<p class="note note-warn">Bản này sẽ không tra được nếu bị phát tán.</p>'}</fieldset>
      <fieldset><legend>Chữ watermark</legend><label class="check"><input type="checkbox" data-s="wmon" ${cp.wm.on ? 'checked' : ''}><span>Đóng chữ lên ảnh</span></label>
        ${cp.wm.on ? `<label class="lbl">Nội dung<input class="pf-in" data-s="wmtext" maxlength="80" value="${esc(cp.wm.text)}"></label><p class="hint">{tên} và {ngày} được thay tự động.</p>
        <div class="sp-two"><label class="lbl">Vị trí<select class="pf-in" data-s="wmpos">${opts(POS, cp.wm.pos)}</select></label><label class="lbl">Màu<select class="pf-in" data-s="wmcolor">${opts(COLORS, cp.wm.color)}</select></label></div>
        <label class="lbl">Độ đậm<input type="range" data-s="wmop" min="8" max="80" value="${cp.wm.op}"></label>
        <label class="lbl">Cỡ chữ<input type="range" data-s="wmsize" min="1.5" max="9" step=".5" value="${cp.wm.size}"></label>` : ''}</fieldset>
      ${copies.length > 1 ? '<button type="button" class="btn" data-s="all">Dùng cách che này cho mọi người</button>' : ''}`;
  }
  function card(cp, i) {
    return `<article class="sp-card" data-n="${cp.n}"><header><h3>Người nhận ${i + 1}</h3>${copies.length > 1 ? '<button type="button" class="link" data-s="remove">Bỏ người này</button>' : ''}</header>
      <div class="sp-two"><label class="lbl">Tên người nhận<input class="pf-in sp-to" data-s="to" maxlength="40" autocomplete="off" placeholder="Ví dụ: Chị Lan chủ trọ" value="${esc(cp.to)}"></label>
        <label class="lbl">Gửi để làm gì (không bắt buộc)<input class="pf-in" data-s="why" maxlength="60" autocomplete="off" placeholder="Ví dụ: Thuê phòng" value="${esc(cp.why)}"></label><p class="hint">Có nhập thì in một dòng nhỏ ở góc dưới ảnh.</p></div>
      <div class="sp-body"><div class="sp-stage"><canvas class="${cp.draw ? 'drawing' : ''}" role="img" aria-label="Bản gửi của người nhận ${i + 1}"></canvas></div><div class="sp-side">${side(cp)}</div></div></article>`;
  }
  const find = el => copies.find(c => c.n === +el.closest('.sp-card').dataset.n);
  function refresh(cp) { const box = cp.el.querySelector('.sp-side'); box.innerHTML = side(cp); cp.el.querySelector('canvas').classList.toggle('drawing', cp.draw); redraw(cp); }
  function list() {
    const host = page.querySelector('#sp-list'); host.innerHTML = copies.map(card).join('');
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => { const cp = find(e.target); if (!cp) return; if (e.isIntersecting && !cp.seen) { cp.seen = true; redraw(cp); } }), { root: page, rootMargin: '400px' });
    [...host.children].forEach((el, i) => { const cp = copies[i]; cp.el = el; cp.seen = false; pointer(cp, el.querySelector('canvas')); io.observe(el); });
    page.querySelector('#sp-count').value = copies.length;
    page.querySelector('#sp-go').textContent = `Tạo và tải ${copies.length} bản`;
  }
  function setCount(n) {
    n = Math.max(1, Math.min(MAXN, Math.round(n) || 1));
    while (copies.length < n) copies.push(newCopy(copies[copies.length - 1]));
    while (copies.length > n) { const i = copies.map(c => !c.to.trim()).lastIndexOf(true); copies.splice(i < 0 ? copies.length - 1 : i, 1); }
    list();
  }
  function pointer(cp, cv) {
    let a = null;
    const at = e => { const b = cv.getBoundingClientRect(); return { x: Math.max(0, Math.min(cv.width, (e.clientX - b.left) * cv.width / b.width)), y: Math.max(0, Math.min(cv.height, (e.clientY - b.top) * cv.height / b.height)) }; };
    const box = p => ({ x: Math.min(a.x, p.x), y: Math.min(a.y, p.y), w: Math.abs(p.x - a.x), h: Math.abs(p.y - a.y) });
    const tap = p => { const k = cp.cache.k, r = [...cp.regs].reverse().find(r => p.x >= r.x * k && p.x <= (r.x + r.w) * k && p.y >= r.y * k && p.y <= (r.y + r.h) * k); cp.sel = r ? r.id : null; refresh(cp); };
    cv.onpointerdown = e => { if (!cp.cache || !cp.draw || e.button > 0) return; a = at(e); try { cv.setPointerCapture(e.pointerId); } catch { } e.preventDefault(); };
    cv.onpointermove = e => { if (a) paint(cp, box(at(e))); };
    cv.onpointercancel = () => { a = null; paint(cp); };
    cv.onpointerup = e => {
      if (!a) return; const p = at(e), b = box(p), k = cp.cache.k; a = null;
      if (b.w < 8 || b.h < 8) return tap(p);
      const r = { id: 'sp-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), cat: 'other', source: 'manual', type: 'manual', label: 'Tự khoanh', sample: '', x: b.x / k, y: b.y / k, w: b.w / k, h: b.h / k, custom: {}, off: false, cs: '' };
      cp.regs.push(r); cp.sel = r.id; refresh(cp);
    };
    cv.onclick = e => { if (!cp.draw && cp.cache) tap(at(e)); };
  }

  // ---- mở, đóng trang ----
  function guessType() {
    const m = S().meta || {}, d = m.docId && PXD.docs().find(x => x.id === m.docId); if (d) return d.type;
    const lines = S().words && S().words.lines; try { return lines ? PXD.guess(lines.map(String)).type : 'Giấy tờ khác'; } catch { return 'Giấy tờ khác'; }
  }
  function open() {
    if (!S().sourceCanvas.width || !S().meta && !S().regions.length) return showToast('Hãy mở một ảnh trước.', 'warn');
    const now = signature();
    if (!copies.length) copies = [newCopy()]; else if (now !== sig) copies.forEach(c => { c.regs = clone(); c.sel = null; });
    sig = now; bases = new Map(); if (!type) type = guessType();
    if (page) page.remove();
    page = document.createElement('div'); page.id = 'send-page'; page.setAttribute('role', 'dialog'); page.setAttribute('aria-modal', 'true'); page.setAttribute('aria-label', 'Gửi ảnh');
    const inVault = !!(S().meta || {}).docId;
    page.innerHTML = `<div class="sp-head"><button type="button" class="btn" data-s="close">Quay lại</button><h2>Gửi ảnh, mỗi người một bản</h2></div>
      <div class="sp-wrap"><div class="sp-top">
        <div class="lbl">Số người nhận<div class="sp-count"><button type="button" class="btn" data-s="less" aria-label="Bớt một người">−</button><input id="sp-count" class="pf-in" type="number" min="1" max="${MAXN}" data-s="count" aria-label="Số người nhận"><button type="button" class="btn" data-s="plus" aria-label="Thêm một người">+</button></div></div>
        <label class="lbl">Kiểu giấy tờ<select class="pf-in" data-s="type">${PXD.TYPES.map(t => `<option ${t === type ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div>
        <div id="sp-list"></div>
        <button type="button" class="btn sp-add" data-s="plus">Thêm người nhận</button>
      </div>
      <div class="sp-foot">${acct() ? (inVault ? '<p class="hint">Người nhận được ghi vào ô giấy tờ này trong Két.</p>' : `<label class="check"><input type="checkbox" data-s="keep" ${keep ? 'checked' : ''}><span>Cất cả bản gốc vào Két</span></label>`) : '<p class="hint">Đang dùng thử: tải được ảnh, nhưng danh sách người nhận không được lưu. Tạo tài khoản để lưu.</p>'}<button type="button" class="btn btn-main" id="sp-go" data-s="go"></button></div>`;
    document.body.appendChild(page); document.body.classList.add('sp-on');
    page.onclick = click; page.oninput = input; page.onchange = change;
    list(); const f = page.querySelector('.sp-to'); if (f && matchMedia('(pointer:fine)').matches) f.focus({ preventScroll: true });
  }
  function close() { if (io) io.disconnect(); io = null; if (page) page.remove(); page = null; copies.forEach(c => { c.el = null; c.cache = null; c.seen = false; }); bases = new Map(); document.body.classList.remove('sp-on'); }

  function click(e) {
    const b = e.target.closest('button[data-s]'); if (!b) return; const a = b.dataset.s;
    if (a === 'close') return close();
    if (a === 'plus') { if (copies.length >= MAXN) return showToast(`Mỗi lần tối đa ${MAXN} người.`, 'warn'); return setCount(copies.length + 1); }
    if (a === 'less') return setCount(copies.length - 1);
    if (a === 'go') return go();
    const cp = find(b), sel = cp.regs.find(r => r.id === cp.sel);
    if (a === 'remove') { copies = copies.filter(c => c !== cp); return list(); }
    if (a === 'draw') cp.draw = !cp.draw;
    else if (a === 'chip') { const r = cp.regs.find(x => x.id === b.dataset.id); if (cp.sel === r.id) r.off = !r.off; else { cp.sel = r.id; r.off = !r.off; } }
    else if (a === 'toggle' && sel) sel.off = !sel.off;
    else if (a === 'drop' && sel) { cp.regs = cp.regs.filter(r => r !== sel); cp.sel = null; }
    else if (a === 'all') {
      copies.forEach(o => { if (o === cp) return; o.style = cp.style; o.preset = cp.preset; o.wm = { ...cp.wm }; o.hid = cp.hid; o.regs = cp.regs.map(r => ({ ...r })); o.sel = null; if (o.el) refresh(o); });
      return showToast('Đã áp dụng cho mọi người.', 'success');
    }
    refresh(cp);
  }
  const timers = new Map();
  const later = cp => { clearTimeout(timers.get(cp.n)); timers.set(cp.n, setTimeout(() => redraw(cp), 120)); };
  function input(e) {
    const a = e.target.dataset.s; if (!['to', 'why', 'wmtext', 'wmop', 'wmsize'].includes(a)) return; const cp = find(e.target), v = e.target.value;
    if (a === 'to') { cp.to = v; e.target.classList.remove('bad'); } else if (a === 'why') { cp.why = v; redraw(cp); return; } else if (a === 'wmtext') cp.wm.text = v; else if (a === 'wmop') cp.wm.op = +v; else cp.wm.size = +v;
    later(cp);
  }
  function change(e) {
    const a = e.target.dataset.s, v = e.target.value;
    if (a === 'count') return setCount(+v);
    if (a === 'type') { type = v; return; }
    if (a === 'keep') { keep = e.target.checked; return; }
    if (!['preset', 'style', 'cs', 'hid', 'wmon', 'wmpos', 'wmcolor'].includes(a)) return; const cp = find(e.target);
    if (a === 'preset') { cp.preset = v; const p = PCF.PURPOSES.find(x => x.id === v), now = S().regions; cp.regs.forEach(r => { if (r.source === 'manual') return; r.off = p ? p.keep.includes(r.cat) : !!(now.find(q => q.id === r.id) || r).off; }); }
    else if (a === 'style') { cp.style = v; cp.regs.forEach(r => { r.cs = ''; }); }
    else if (a === 'cs') { const r = cp.regs.find(x => x.id === cp.sel); if (r) r.cs = v; }
    else if (a === 'hid') cp.hid = e.target.checked;
    else if (a === 'wmon') cp.wm.on = e.target.checked;
    else if (a === 'wmpos') cp.wm.pos = v; else cp.wm.color = v;
    refresh(cp);
  }

  // ---- tạo bản gửi ----
  const openCats = cp => [...new Set(cp.regs.filter(r => r.off).map(r => catName(r.cat)))];
  const small = (c, side) => { const k = Math.min(1, side / Math.max(c.width, c.height)), t = document.createElement('canvas'); t.width = Math.max(1, Math.round(c.width * k)); t.height = Math.max(1, Math.round(c.height * k)); const x = t.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, t.width, t.height); return t; };
  function confirmPlan() {
    const items = copies.map(cp => ({ cp, src: small(compose(cp, PREVIEW), 420).toDataURL('image/jpeg', .75), open: openCats(cp), hidden: cp.regs.filter(r => !r.off).length }));
    return new Promise(res => openCustomModal({
      title: `Kiểm tra lại: ${items.length} bản`, body: 'Ai nhận bản nào, để hở gì. Bấm vào ảnh để phóng to.',
      extraHtml: `<ul class="g-plan">${items.map((p, i) => `<li><img data-i="${i}" alt="Bản gửi ${esc(p.cp.to)}" src="${p.src}"><div><b>${esc(p.cp.to.trim())}</b>${p.cp.why.trim() ? `<small>${esc(p.cp.why.trim())}</small>` : ''}<small class="${p.open.length ? 'g-open' : ''}">${p.open.length ? 'Để hở: ' + esc(p.open.join(', ')) : 'Không để hở mục nào'}. Che ${p.hidden} chỗ.${p.cp.hid ? '' : ' Không gắn dấu ẩn.'}</small></div></li>`).join('')}</ul>`,
      confirmText: `Tải ${items.length} bản`, cancelText: 'Sửa lại', onConfirm: () => res(true), onCancel: () => res(false)
    }));
  }
  async function go() {
    if (busy) return;
    const empty = copies.find(c => !c.to.trim());
    if (empty) { const i = empty.el.querySelector('.sp-to'); i.classList.add('bad'); i.scrollIntoView({ block: 'center' }); i.focus({ preventScroll: true }); return showToast('Hãy gõ tên cho từng người nhận.', 'warn'); }
    busy = true;
    try {
      if (!await confirmPlan()) return;
      const meta = S().meta || {}, file = meta.name || 'Ảnh', kind = type;
      let docId = meta.docId || '';
      if (acct() && keep && !docId) docId = await PXD.keepCurrent(kind) || '';
      const files = [], names = copies.map(c => c.to.trim());
      for (const cp of copies) {
        const code = PCF.newCode(), c = compose(cp); if (cp.hid) PCF.embed(c, code);
        const to = cp.to.trim(), blob = await PCF.blobOf(c), e = { id: 'sent-' + code, kind: 'sent', code, to, dest: cp.why.trim(), type: kind, open: openCats(cp), file, docId, w: c.width, h: c.height, ts: Date.now(), ...(cp.hid ? {} : { nomark: true }) };
        if (acct()) try { const t = await PCF.blobOf(small(c, 640), .8); Object.assign(e, { th: 'th-' + code, thk: await PXD.thumbAdd('th-' + code, t), thUp: false }); } catch (err) { console.warn('ảnh nhỏ', err); }
        files.push({ name: `${PCF.slug(file.replace(/\.[^.]+$/, ''))}_${PCF.slug(to)}_${code}.jpg`, blob });
        vaultHidden.push(e);
      }
      await persistVaultToStorage(); PXD.sync();
      if (files.length === 1 || !window.JSZip) for (const f of files) PCF.save(f.blob, f.name); else { const z = new JSZip(); files.forEach(f => z.file(f.name, f.blob)); PCF.save(await z.generateAsync({ type: 'blob' }), `ban-rieng-${files.length}-nguoi.zip`); }
      try {
        const outs = await histSaveFiles(files.map(f => ({ blob: f.blob, name: f.name, label: f.name }))), dt = await studioHistoryDetail('jpg', { outputs: outs });
        addHistoryRecord('Bản riêng', `${files.length} bản cho ${names.slice(0, 3).join(', ')}`, activeRegs().length, dt); incrementUserStats(0, activeRegs().length);
      } catch (err) { console.warn('lịch sử', err); }
      close();
      if (acct()) { showToast(`Đã tải ${files.length} bản. Đã ghi người nhận vào ô "${kind}" trong Két.`, 'success'); }
      else showToast(`Đã tải ${files.length} bản. Đang dùng thử nên danh sách không được lưu.`, 'warn');
      copies = []; seq = 0;
    } catch (e) { console.error(e); showToast('Chưa tạo được bản riêng: ' + e.message, 'error'); }
    finally { busy = false; }
  }

  // Trong bảng "xem lại trước khi tải" chỉ còn một nút dẫn sang trang gửi
  function mount(el) {
    if (!el) return;
    el.innerHTML = '<button type="button" class="btn sp-open">Gửi cho người cụ thể, mỗi người một bản</button>';
    el.firstChild.onclick = () => { gE('modal-cancel').click(); open(); };
  }
  const collect = () => null, run = async () => false;
  document.addEventListener('pc:image', reset);
  document.addEventListener('pc:view', e => { if (e.detail !== 'app') reset(); });
  document.addEventListener('pc:tab', () => close());
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && page && gE('custom-modal').classList.contains('hidden')) close(); });
  return { open, close, mount, collect, run, reset, compose, setCount, get copies() { return copies; } };
})();
window.PXG = PXG;
