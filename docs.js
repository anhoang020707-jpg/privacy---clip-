// Privex: két giấy tờ. Mã hóa trên máy rồi mới gửi lên kho; khóa của từng file nằm trong két.
const PXD = (() => {
  const esc = t => escapeHtml(String(t)), S = () => studioState, DAY = 864e5, BUCKET = 'privacy-clip-sync', MAX = 10 * 1024 * 1024;
  const acct = () => !!currentUser && currentUser !== 'demo';
  const sb = () => window.privacyClipSupabase;
  const docs = () => vaultHidden.filter(x => x.kind === 'doc').sort((a, b) => b.ts - a.ts);
  const sends = id => vaultHidden.filter(x => x.kind === 'sent' && x.docId === id).sort((a, b) => b.ts - a.ts);
  const TYPES = ['Căn cước, mặt trước', 'Căn cước, mặt sau', 'Bằng lái xe', 'Hộ chiếu', 'Thẻ bảo hiểm y tế', 'Đăng ký xe', 'Thẻ sinh viên', 'Hợp đồng', 'Giấy tờ khác'];
  const b64 = u => btoa(Array.from(u, c => String.fromCharCode(c)).join('')), unb64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  let cur = null, url = null, note = '', warned = false, busy = false;

  // ---- kho trên máy ----
  const idb = () => new Promise((res, rej) => { const q = indexedDB.open('PrivexDocs', 1); q.onupgradeneeded = () => q.result.createObjectStore('f'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
  const tx = async (mode, fn) => { const db = await idb(); return new Promise((res, rej) => { const t = db.transaction('f', mode), r = fn(t.objectStore('f')); t.oncomplete = () => { db.close(); res(r && r.result); }; t.onerror = t.onabort = () => { db.close(); rej(t.error); }; }); };
  const lget = id => tx('readonly', s => s.get(id)), lput = (id, v) => tx('readwrite', s => s.put(v, id)), ldel = id => tx('readwrite', s => s.delete(id));

  // ---- mã hóa: mỗi file một khóa riêng ----
  async function seal(buf) {
    const raw = crypto.getRandomValues(new Uint8Array(32)), iv = crypto.getRandomValues(new Uint8Array(12)), k = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt']);
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, buf)), all = new Uint8Array(12 + ct.length); all.set(iv); all.set(ct, 12); return { key: b64(raw), data: all };
  }
  async function unseal(data, key) { const k = await crypto.subtle.importKey('raw', unb64(key), 'AES-GCM', false, ['decrypt']); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, k, data.slice(12)); }

  // ---- kho trên máy chủ ----
  async function uid() { try { const { data } = await sb().auth.getSession(); return data.session ? data.session.user.id : ''; } catch { return ''; } }
  function why(e) {
    const m = String((e && (e.message || e.error)) || '');
    if (/exceed|quota|too large|maximum|413|insufficient/i.test(m)) return 'Kho trên máy chủ đã đầy. File vẫn nằm trên máy này. Xóa bớt giấy tờ cũ rồi thử lại.';
    if (/policy|unauthorized|jwt|403|401/i.test(m)) return 'Máy chủ chưa cho gửi file. Đăng xuất rồi đăng nhập lại.';
    return 'Máy chủ đang không trả lời (có thể đang ngủ). File vẫn nằm trên máy này, app sẽ tự gửi lên sau.';
  }
  async function push(d) {
    const u = await uid(), data = await lget(d.id).catch(() => null); if (!u || !data) return false;
    try { const { error } = await sb().storage.from(BUCKET).upload(u + '/' + d.id, new Blob([data], { type: 'application/octet-stream' }), { upsert: true, contentType: 'application/octet-stream' }); if (error) throw error; }
    catch (e) { note = why(e); return false; }
    const x = vaultHidden.find(z => z.id === d.id); if (x) { x.up = true; await persistVaultToStorage(); } return true;
  }
  const sentAll = () => vaultHidden.filter(x => x.kind === 'sent').sort((a, b) => b.ts - a.ts);
  async function thumbAdd(id, b) { const { key, data } = await seal(await b.arrayBuffer()); await lput(id, data); return key; }
  async function pushThumb(e) {
    const u = await uid(), data = await lget(e.th).catch(() => null); if (!u || !data) return false;
    try { const { error } = await sb().storage.from(BUCKET).upload(u + '/' + e.th, new Blob([data], { type: 'application/octet-stream' }), { upsert: true, contentType: 'application/octet-stream' }); if (error) throw error; }
    catch (x) { note = why(x); return false; }
    const z = vaultHidden.find(q => q.id === e.id); if (z) { z.thUp = true; await persistVaultToStorage(); } return true;
  }
  async function dropSent(id) {
    const e = vaultHidden.find(x => x.id === id); if (!e) return;
    vaultHidden = vaultHidden.filter(x => x.id !== id);
    if (e.th) { vaultHidden.push({ id: 'del-' + e.th, kind: 'doc-del', doc: e.th }); await ldel(e.th).catch(() => { }); }
    await persistVaultToStorage(); sync();
  }
  async function sync() {
    if (busy || !acct() || !sb() || !navigator.onLine) return; busy = true;
    try {
      const u = await uid(); if (!u) return;
      for (const q of vaultHidden.filter(x => x.kind === 'doc-del')) { const { error } = await sb().storage.from(BUCKET).remove([u + '/' + q.doc]); if (!error) { vaultHidden = vaultHidden.filter(x => x.id !== q.id); await persistVaultToStorage(); } }
      let failed = false; for (const d of docs().filter(d => !d.up)) if (!await push(d)) failed = true;
      for (const e of sentAll().filter(e => e.th && !e.thUp)) if (!await pushThumb(e)) failed = true;
      if (!failed) note = '';
    } finally { busy = false; }
  }
  async function bytes(d) {
    let data = await lget(d.id).catch(() => null);
    if (!data) {
      const u = await uid(); if (!u) throw new Error('Cần đăng nhập khi có mạng để tải giấy tờ này về máy.');
      const r = await sb().storage.from(BUCKET).download(u + '/' + d.id); if (r.error) throw new Error(d.up ? 'Chưa tải được từ máy chủ. Máy chủ có thể đang ngủ, thử lại sau ít phút.' : 'Giấy tờ này chưa được gửi lên từ máy kia.');
      data = new Uint8Array(await r.data.arrayBuffer()); await lput(d.id, data).catch(() => { });
    }
    return unseal(data, d.key);
  }
  const blob = async d => new Blob([await bytes(d)], { type: d.mime });
  async function add(file, info) {
    const { key, data } = await seal(await file.arrayBuffer()), id = 'doc-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
    await lput(id, data);
    const d = { id, kind: 'doc', type: info.type, title: (info.title || info.type).slice(0, 60), number: (info.number || '').slice(0, 30), expiry: info.expiry || '', mime: file.type, name: (file.name || 'giay-to').slice(0, 80), size: file.size, key, ts: Date.now(), up: false };
    vaultHidden.push(d); await persistVaultToStorage(); push(d).then(ok => { render(); if (!ok && note) showToast(note, 'warn'); }); return d;
  }
  async function remove(id) {
    vaultHidden = vaultHidden.filter(x => x.id !== id); vaultHidden.push({ id: 'del-' + id, kind: 'doc-del', doc: id });
    vaultHidden.forEach(x => { if (x.kind === 'sent' && x.docId === id) x.docId = ''; });
    await ldel(id).catch(() => { }); await persistVaultToStorage(); sync();
  }
  async function wipeAll() { // khi xóa tài khoản
    const u = await uid(), had = docs().length || sentAll().some(x => x.th) || vaultHidden.some(x => x.kind === 'doc-del');
    try {
      if (u) { const { data, error } = await sb().storage.from(BUCKET).list(u, { limit: 1000 }); if (error) throw error; if (data && data.length) { const r = await sb().storage.from(BUCKET).remove(data.map(f => u + '/' + f.name)); if (r.error) throw r.error; } }
    } catch (e) { if (had) throw new Error('Chưa xóa được giấy tờ trên máy chủ. Thử lại khi có mạng.'); }
    for (const d of docs()) await ldel(d.id).catch(() => { });
    for (const e of sentAll()) if (e.th) await ldel(e.th).catch(() => { });
  }

  // ---- đọc giấy tờ để điền sẵn ----
  async function pageCanvas(b, mime, page) {
    const c = document.createElement('canvas');
    if (mime === 'application/pdf') {
      if (!window.pdfjsLib) throw new Error('Chưa tải được thư viện PDF. Kiểm tra mạng.');
      const pdf = await pdfjsLib.getDocument({ isEvalSupported: false, data: await b.arrayBuffer() }).promise, p = await pdf.getPage(Math.min(page || 1, pdf.numPages)), v0 = p.getViewport({ scale: 1 }), v = p.getViewport({ scale: Math.min(3, 2200 / Math.max(v0.width, v0.height)) });
      c.width = v.width; c.height = v.height; await p.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; c.pages = pdf.numPages; if (pdf.destroy) pdf.destroy();
    } else {
      const bm = await createImageBitmap(b, { imageOrientation: 'from-image' }), k = Math.min(1, 2200 / Math.max(bm.width, bm.height)); c.width = Math.round(bm.width * k); c.height = Math.round(bm.height * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(bm, 0, 0, c.width, c.height); bm.close();
    }
    return c;
  }
  const iso = (d, m, y) => { const t = new Date(Date.UTC(y, m - 1, d)); return t.getUTCMonth() === m - 1 && t.getUTCDate() === +d ? t.toISOString().slice(0, 10) : ''; };
  function guess(lines) {
    const all = lines.join('\n'), low = PXR.low(all); let type = PXT.docType(lines) || '';
    if (!type && /the sinh vien|student (id|card)/.test(low)) type = 'Thẻ sinh viên';
    if (!type && /hop dong/.test(low)) type = 'Hợp đồng';
    let number = (all.match(/(?<!\d)\d{12}(?!\d)/) || [''])[0];
    if (/Hộ chiếu/.test(type)) number = (all.match(/(?<![A-Z0-9])[A-Z]\d{7,8}(?!\d)/) || [number])[0];
    const dates = []; for (const m of low.matchAll(/(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*((?:19|20)\d\d)/g)) { const v = iso(+m[1], +m[2], +m[3]); if (v) dates.push({ v, before: low.slice(Math.max(0, m.index - 60), m.index) }); }
    const hit = dates.find(d => /(gia tri (den|toi)|het han|expiry|expires|valid until)/.test(d.before)), today = new Date().toISOString().slice(0, 10), later = dates.map(d => d.v).filter(v => v > today).sort().pop();
    return { type: TYPES.includes(type) ? type : 'Giấy tờ khác', number, expiry: hit ? hit.v : later || '' };
  }
  function form(info) {
    return `<label class="lbl" for="d-type">Loại giấy tờ</label><select id="d-type" class="pf-in">${TYPES.map(t => `<option ${t === info.type ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <label class="lbl" for="d-title">Tên gọi</label><input id="d-title" class="pf-in" maxlength="60" autocomplete="off" value="${esc(info.title || '')}" placeholder="Ví dụ: CCCD của mẹ">
      <label class="lbl" for="d-num">Số giấy tờ</label><input id="d-num" class="pf-in" maxlength="30" autocomplete="off" value="${esc(info.number || '')}">
      <label class="lbl" for="d-exp">Ngày hết hạn (bỏ trống nếu không có)</label><input id="d-exp" type="date" class="pf-in" value="${esc(info.expiry || '')}">`;
  }
  const readForm = () => ({ type: gE('d-type').value, title: gE('d-title').value.trim(), number: gE('d-num').value.trim(), expiry: gE('d-exp').value });
  async function upload(file) {
    if (!acct()) return showToast('Tạo tài khoản để cất giấy tờ vào két.', 'warn');
    const kind = await PCF.sniff(file);
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/bmp', 'application/pdf'].includes(kind)) return showToast(kind === 'image/heic' ? 'Ảnh HEIC chưa đọc được. Hãy đổi sang JPG.' : 'Chỉ nhận ảnh JPG, PNG, WEBP hoặc PDF.', 'error');
    if (file.size > MAX) return showToast('Mỗi file tối đa 10 MB.', 'warn');
    file = new File([file], file.name || 'giay-to', { type: kind });
    showToast('Đang đọc giấy tờ để điền sẵn.', 'info');
    let info = { type: 'Giấy tờ khác', number: '', expiry: '' };
    try { const r = await PXR.read(await pageCanvas(file, kind, 1)); if (!r.failed) info = guess(r.lines.map(l => l.words.map(w => w.text).join(' '))); } catch (e) { console.warn('đọc giấy tờ', e); }
    openCustomModal({ title: 'Cất giấy tờ vào két', body: 'App đọc được thế nào thì điền sẵn như vậy. Sửa lại nếu sai.', extraHtml: form(info), confirmText: 'Cất vào két', onConfirm: async () => {
      try { const d = await add(file, readForm()); showToast('Đã cất vào két.', 'success'); cur = d.id; render(); } catch (e) { console.error(e); showToast('Chưa cất được: ' + e.message, 'error'); } } });
  }
  async function keepCurrent(type) { // lưu bản gốc đang mở vào két
    if (!acct()) return ''; const s = S(), meta = s.meta || {};
    const b = await PCF.blobOf(s.sourceCanvas, .92), lines = s.words && s.words.lines;
    const info = lines ? guess(lines.map(String)) : { type: 'Giấy tờ khác', number: '', expiry: '' };
    if (type && TYPES.includes(type)) info.type = type;
    info.title = info.type !== 'Giấy tờ khác' ? info.type : String(meta.name || 'Giấy tờ').replace(/\.[^.]+$/, '');
    const d = await add(new File([b], (info.title || 'giay-to') + '.jpg', { type: 'image/jpeg' }), info); meta.docId = d.id; s.meta = meta; return d.id;
  }

  // ---- hạn dùng ----
  const left = d => d.expiry ? Math.round((Date.parse(d.expiry) - Date.parse(new Date().toISOString().slice(0, 10))) / DAY) : null;
  const badge = d => { const n = left(d); return n === null ? '' : n < 0 ? '<span class="tag bad">Đã hết hạn</span>' : n <= 60 ? `<span class="tag warn">Còn ${n} ngày</span>` : ''; };
  const expiring = () => docs().filter(d => { const n = left(d); return n !== null && n <= 60; });
  const day = t => new Date(t).toLocaleDateString('vi-VN');

  // ---- màn hình: mỗi kiểu giấy tờ một ô, trong ô có người nhận ----
  let urls = [];
  function free() { if (url) URL.revokeObjectURL(url); url = null; urls.forEach(u => URL.revokeObjectURL(u)); urls = []; }
  const typeOf = e => e.type || (docs().find(d => d.id === e.docId) || {}).type || 'Giấy tờ khác';
  const openText = e => e.open && e.open.length ? 'Để hở: ' + esc(e.open.join(', ')) : 'Không để hở mục nào';
  const recip = e => `<li data-find="${esc(PCF.plain(e.to + ' ' + (e.dest || '')))}">
      ${e.th ? `<button type="button" class="r-img" data-d="zoom" data-th="${esc(e.id)}" aria-label="Xem bản đã gửi cho ${esc(e.to)}"></button>` : '<span class="r-img none">Không có ảnh</span>'}
      <div class="r-info"><b>${esc(e.to)}</b><small>${day(e.ts)}${e.dest ? ', ' + esc(e.dest) : ''}</small><small class="${e.open && e.open.length ? 'r-open' : ''}">${openText(e)}</small><small>Mã dấu ${esc(e.code)}</small>
      <div class="r-act"><label class="check"><input type="checkbox" data-d="asked" data-id="${esc(e.id)}" ${e.asked ? 'checked' : ''}><span>${e.asked ? 'Đã nhờ xóa ' + day(e.asked) : 'Đã nhờ xóa'}</span></label><button type="button" class="link" data-d="forget" data-id="${esc(e.id)}">Xóa</button></div></div></li>`;
  function boxes() {
    const d = acct() ? docs() : [], s = sentAll(), kinds = TYPES.filter(t => d.some(x => x.type === t) || s.some(e => typeOf(e) === t));
    if (!kinds.length) return '<p class="hint empty">Chưa có gì. Tải giấy tờ lên, hoặc che một ảnh rồi bấm "Gửi cho người cụ thể".</p>';
    return `<div class="kinds">${kinds.map(t => {
      const mine = d.filter(x => x.type === t), got = s.filter(e => typeOf(e) === t);
      return `<section class="panel kind"><header><h3>${esc(t)}</h3><small>${got.length ? got.length + ' người đã nhận' : 'Chưa gửi ai'}</small></header>
        ${mine.length ? `<h4>Bản gốc đã cất</h4><ul class="dlist">${mine.map(x => `<li><button type="button" data-d="open" data-id="${esc(x.id)}"><b>${esc(x.title)}</b><small>Mở, sửa hoặc gửi cho người mới${x.up ? '' : '. Chưa lên máy chủ'}</small></button>${badge(x)}</li>`).join('')}</ul>` : ''}
        ${got.length ? `<h4>Người nhận</h4><ul class="recips">${got.map(recip).join('')}</ul>` : ''}</section>`;
    }).join('')}</div>`;
  }
  async function thumbs(box) {
    for (const b of box.querySelectorAll('[data-th]')) {
      const e = vaultHidden.find(x => x.id === b.dataset.th); if (!e) continue;
      try {
        const u = URL.createObjectURL(new Blob([await bytes({ id: e.th, key: e.thk, up: e.thUp })], { type: 'image/jpeg' }));
        if (!b.isConnected) { URL.revokeObjectURL(u); return; }
        urls.push(u); const i = new Image(); i.alt = ''; i.src = u; b.replaceChildren(i);
      } catch { b.textContent = 'Chưa tải được'; }
    }
  }
  function render() {
    const box = gE('docs-box'); if (!box) return;
    const d = acct() && cur && docs().find(x => x.id === cur); if (d) return page(box, d);
    cur = null; free();
    const head = acct()
      ? '<div class="between"><h2>Giấy tờ của bạn</h2><div class="row"><label class="btn btn-main btn-sm">Tải giấy tờ lên<input type="file" id="d-file" accept="image/png,image/jpeg,image/webp,image/bmp,application/pdf" hidden></label><button type="button" class="btn btn-sm" data-d="cam">Chụp kín</button></div></div>'
      : '<h2>Giấy tờ của bạn</h2><p class="hint">Đang dùng thử: không cất được giấy tờ, danh sách người nhận sẽ mất khi tải lại trang. Tạo tài khoản để lưu.</p>';
    box.innerHTML = `<div class="panel form">${head}${note ? `<p class="note note-warn">${esc(note)}</p>` : ''}${sentAll().length ? '<input type="search" id="k-find" class="pf-in" placeholder="Tìm theo tên người nhận" aria-label="Tìm theo tên người nhận">' : ''}</div>${boxes()}`;
    bind(box); thumbs(box);
  }
  function page(box, d) {
    free(); const h = sends(d.id);
    box.innerHTML = `<div class="panel form"><button type="button" class="link" data-d="back">Quay lại danh sách</button><div class="between"><h2>${esc(d.title)}</h2>${badge(d)}</div>
      <div class="d-view" id="d-view"><p class="hint busy">Đang mở giấy tờ</p></div>
      <div class="row"><button type="button" class="btn btn-main" data-d="send">Gửi cho người mới</button><button type="button" class="btn" data-d="save">Tải bản gốc</button><button type="button" class="btn" data-d="edit">Sửa thông tin</button><button type="button" class="btn" data-d="remove">Xóa</button></div>
      <dl class="d-info"><dt>Loại</dt><dd>${esc(d.type)}</dd>${d.number ? `<dt>Số</dt><dd><code data-num>${esc(d.number.slice(0, 3))}••••${esc(d.number.slice(-3))}</code> <button type="button" class="link" data-d="num">Xem</button></dd>` : ''}${d.expiry ? `<dt>Hết hạn</dt><dd>${day(d.expiry)}</dd>` : ''}<dt>Cất ngày</dt><dd>${day(d.ts)}</dd></dl>
      <h3>Đã gửi cho ai</h3>${h.length ? `<ul class="sent">${h.map(e => `<li><div><b>${esc(e.to)}</b><small>${day(e.ts)}${e.dest ? ', ' + esc(e.dest) : ''}. ${e.open && e.open.length ? 'Để hở: ' + esc(e.open.join(', ')) : 'Không để hở mục nào'}.</small><small>Mã dấu ${esc(e.code)}</small></div><label class="check"><input type="checkbox" data-d="asked" data-id="${esc(e.id)}" ${e.asked ? 'checked' : ''}><span>${e.asked ? 'Đã nhờ xóa ' + day(e.asked) : 'Đã nhờ xóa'}</span></label></li>`).join('')}</ul>` : '<p class="hint empty">Chưa gửi cho ai.</p>'}</div>`;
    bind(box);
    const v = box.querySelector('#d-view');
    blob(d).then(b => pageCanvas(b, d.mime, 1)).then(c => { if (cur !== d.id || !v.isConnected) return; v.innerHTML = ''; c.className = 'd-img'; c.setAttribute('role', 'img'); c.setAttribute('aria-label', d.title); v.append(c); if (c.pages > 1) v.insertAdjacentHTML('beforeend', `<p class="hint">PDF ${c.pages} trang, đang xem trang 1.</p>`); }).catch(e => { if (v.isConnected) v.innerHTML = `<p class="note note-warn">${esc(e.message)}</p>`; });
  }
  async function sendNew(d, pageNo) {
    showToast('Đang mở giấy tờ để che.', 'info'); const b = await blob(d), c = await pageCanvas(b, d.mime, pageNo);
    if (c.pages > 1 && !pageNo) return openCustomModal({ title: 'Gửi trang nào?', body: `PDF này có ${c.pages} trang. Mỗi lần gửi một trang.`, extraHtml: `<input id="d-page" type="number" class="pf-in" min="1" max="${c.pages}" value="1" aria-label="Số trang">`, confirmText: 'Mở trang này', onConfirm: () => sendNew(d, Math.max(1, +gE('d-page').value || 1)) });
    await PXT.takeCanvas(c, { origin: 'vault', name: d.title, docId: d.id }); PXG.open();
  }
  function bind(box) {
    box.oninput = e => {
      if (e.target.id !== 'k-find') return; const q = PCF.plain(e.target.value.trim());
      box.querySelectorAll('.kind').forEach(k => { let n = 0; k.querySelectorAll('.recips li').forEach(li => { li.hidden = !!q && !li.dataset.find.includes(q); if (!li.hidden) n++; }); k.hidden = !!q && !n; });
    };
    box.onclick = async e => {
      const b = e.target.closest('button[data-d]'); if (!b) return; const a = b.dataset.d, d = docs().find(x => x.id === cur);
      try {
        if (a === 'open') { cur = b.dataset.id; render(); window.scrollTo(0, 0); } else if (a === 'back') { cur = null; render(); } else if (a === 'cam') PXT.camOpen(async c => upload(new File([await PCF.blobOf(c, .92)], 'Ảnh chụp kín.jpg', { type: 'image/jpeg' })));
        else if (a === 'zoom') { const i = b.querySelector('img'); if (i) zoomImage(i.src); }
        else if (a === 'forget') openCustomModal({ title: 'Xóa người nhận này khỏi danh sách?', body: 'Sau khi xóa, app không còn tra được ảnh bị lộ là từ bản này.', confirmText: 'Xóa', onConfirm: async () => { await dropSent(b.dataset.id); render(); } });
        else if (!d) return;
        else if (a === 'send') await sendNew(d);
        else if (a === 'save') PCF.save(await blob(d), d.name);
        else if (a === 'num') { const c = box.querySelector('[data-num]'); c.textContent = d.number; b.remove(); }
        else if (a === 'edit') openCustomModal({ title: 'Sửa thông tin', body: '', extraHtml: form(d), confirmText: 'Lưu', onConfirm: async () => { Object.assign(vaultHidden.find(x => x.id === d.id), readForm()); await persistVaultToStorage(); render(); } });
        else if (a === 'remove') openCustomModal({ title: 'Xóa giấy tờ này?', body: 'File bị xóa khỏi máy này và máy chủ, không lấy lại được. Lịch sử gửi vẫn còn trong mục Ai làm lộ.', confirmText: 'Xóa', onConfirm: async () => { cur = null; await remove(d.id); render(); showToast('Đã xóa giấy tờ.', 'success'); } });
      } catch (err) { console.error(err); showToast(err.message, 'error'); }
    };
    box.onchange = async e => {
      if (e.target.id === 'd-file') { const f = e.target.files[0]; e.target.value = ''; if (f) upload(f); }
      else if (e.target.dataset.d === 'asked') { const x = vaultHidden.find(z => z.id === e.target.dataset.id); if (x) { x.asked = e.target.checked ? Date.now() : 0; await persistVaultToStorage(); render(); } }
    };
  }
  function show(id) { cur = id || null; navigateTo('app'); switchAppTab('vault'); render(); }
  document.addEventListener('pc:tab', e => { if (e.detail === 'vault') { render(); sync().then(() => { if (!cur) render(); }); } else { cur = null; free(); } });
  document.addEventListener('pc:view', e => {
    if (e.detail !== 'app') { cur = null; free(); warned = false; note = ''; const b = gE('docs-box'); if (b) b.innerHTML = ''; return; }
    setTimeout(() => { if (warned || !acct()) return; const x = expiring(); sync(); if (!x.length) return; warned = true; const n = left(x[0]); showToast(`${x[0].title} ${n < 0 ? 'đã hết hạn' : 'còn ' + n + ' ngày là hết hạn'}.${x.length > 1 ? ` Còn ${x.length - 1} giấy tờ khác cũng sắp hết hạn.` : ''} Xem ở Két.`, 'warn'); }, 2500);
  });
  addEventListener('online', sync);
  return { docs, sends, sentAll, thumbAdd, dropSent, add, remove, keepCurrent, upload, render, show, sync, wipeAll, expiring, left, guess, TYPES, pageCanvas, bytes, get open() { return cur; } };
})();
window.PXD = PXD;
{ const orig = window.renderVaultList; if (orig) window.renderVaultList = () => { orig(); const t = gE('tab-vault'); if (t && !t.classList.contains('hidden')) PXD.render(); }; }
