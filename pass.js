// Privex: kiểm tra mật khẩu (số lần lộ, đoạn yếu, trùng tên tài khoản, cách sửa) và Sổ mật khẩu trong két.
const PXK = (() => {
  const esc = t => escapeHtml(String(t)), acct = () => !!currentUser && currentUser !== 'demo';
  const fold = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const book = () => vaultHidden.filter(x => x.kind === 'pw').sort((a, b) => a.place.localeCompare(b.place, 'vi'));
  let run = 0, timer = 0, sugg = null, editing = '';
  const SEQ = ['0123456789', '9876543210', 'abcdefghijklmnopqrstuvwxyz', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1q2w3e4r5t', 'qazwsxedc'];
  const COMMON = 'matkhau password iloveyou anhyeuem emyeuanh yeuem yeuanh vietnam hanoi saigon admin welcome facebook zalo gmail concho meocon tinhyeu giadinh maiyeu chocon khongbiet hoilamgi'.split(' ');

  // đoạn trùng dài nhất giữa tên tài khoản và mật khẩu
  function shared(user, pw) {
    const u = fold(user).split('@')[0].replace(/[^a-z0-9]/g, ''), p = fold(pw); let best = null;
    for (let i = 0; i < u.length; i++) for (let j = u.length; j - i >= 3; j--) { const s = u.slice(i, j), k = p.indexOf(s); if (k >= 0 && (!best || s.length > best.len)) best = { at: k, len: s.length }; }
    return best;
  }
  // vị trí những đoạn yếu, để tô đỏ
  function spans(pw, user) {
    const p = fold(pw), out = []; if (p.length !== pw.length) return out;
    const all = (re) => { for (const m of p.matchAll(re)) out.push([m.index, m.index + m[0].length]); };
    all(/(?:19[5-9]\d|20[0-3]\d)/g); all(/0[35789]\d{8}/g); all(/(.)\1{2,}/g);
    for (const q of SEQ) for (let i = 0; i + 4 <= q.length; i++) { const k = p.indexOf(q.slice(i, i + 4)); if (k >= 0) out.push([k, k + 4]); }
    for (const w of COMMON) { const k = p.indexOf(w); if (k >= 0) out.push([k, k + w.length]); }
    for (const v of vaultItems) { const d = String(v.value || '').replace(/\D/g, ''); for (const m of pw.matchAll(/\d{5,}/g)) if (d.includes(m[0])) out.push([m.index, m.index + m[0].length]); }
    const s = user && shared(user, pw); if (s) out.push([s.at, s.at + s.len]);
    return out;
  }
  function marked(pw, sp) {
    const bad = Array(pw.length).fill(false); sp.forEach(([a, b]) => bad.fill(true, a, b));
    let h = '', i = 0; while (i < pw.length) { let j = i; while (j < pw.length && bad[j] === bad[i]) j++; const s = esc(pw.slice(i, j)); h += bad[i] ? `<mark>${s}</mark>` : s; i = j; } return h;
  }
  const LEAK = n => n === null ? ['?', 'Chưa tra được'] : n === 0 ? [1, 'Chưa thấy lộ'] : n < 10 ? [3, 'Đã lộ, ít lần'] : n < 1000 ? [3, 'Đã lộ nhiều lần'] : [3, 'Cực kỳ phổ biến'];
  function grade(n, weak, pw) {
    if (n > 0 || weak.some(x => x[0] > 2)) return 1; // rất yếu
    if (weak.some(x => x[0] > 1) || pw.length < 10) return 2;
    if (n === null || weak.length || pw.length < 14) return 3;
    return 4;
  }
  const GRADE = ['', 'Rất yếu', 'Yếu', 'Tạm được', 'Mạnh'];
  const pickRnd = (s) => { const u = new Uint32Array(1); crypto.getRandomValues(u); return s[u[0] % s.length]; };
  function addSigns(pw) { // chèn ký hiệu và số vào giữa, giữ lại phần bạn nhớ
    let s = [...pw]; const n = Math.max(4, 16 - pw.length);
    for (let k = 0; k < n; k++) { const u = new Uint32Array(1); crypto.getRandomValues(u); const at = k % 2 ? s.length : 1 + u[0] % Math.max(1, s.length - 1); s.splice(at, 0, pickRnd(k % 3 === 2 ? '23456789' : '!@#$%&*?+=_-')); }
    return s.join('').replace(/[a-z]/, c => c.toUpperCase());
  }
  function arm() { clearTimeout(timer); timer = setTimeout(clear, 120000); }
  function clear() { run++; clearTimeout(timer); sugg = null; ['pw-in', 'pw-user'].forEach(i => { const e = gE(i); if (e) e.value = ''; }); const i = gE('pw-in'); if (i) i.type = 'password'; const o = gE('pw-out'); if (o) o.innerHTML = ''; }

  async function check() {
    const out = gE('pw-out'), pw = gE('pw-in').value, user = (gE('pw-user') || {}).value || '', my = ++run; if (!pw) { out.innerHTML = ''; return null; }
    const weak = PXT.local(pw), sh = user && shared(user, pw);
    if (sh && sh.len >= 3) weak.unshift([sh.len >= 5 || sh.len >= pw.length / 2 ? 3 : 2, `Trùng ${sh.len} ký tự với tên tài khoản. Ai biết tên tài khoản sẽ thử phần này trước.`]);
    out.innerHTML = '<p class="hint busy">Đang tra trong kho mật khẩu đã lộ</p>'; const n = await PXT.leaked(pw); if (my !== run) return null; arm();
    const same = book().filter(x => x.pass === pw); if (same.length) weak.push([2, `Bạn đang dùng mật khẩu này ở: ${same.map(x => x.place).join(', ')}. Lộ một nơi là mất hết.`]);
    const g = grade(n, weak, pw), [lc, lt] = LEAK(n), lv = g === 1 ? 3 : g === 4 ? 1 : 2; sugg = null;
    out.innerHTML = `<div class="verdict v${lv}"><b>${GRADE[g]}${n > 0 ? ', đổi ngay' : ''}</b><div class="meter m${g}" role="img" aria-label="Độ mạnh ${g} trên 4"><i></i><i></i><i></i><i></i></div>
      <p><b class="leak l${lc}">${lt}${n > 0 ? `: ${n.toLocaleString('vi-VN')} lần` : ''}.</b> ${n > 0 ? 'Kẻ xấu có sẵn mật khẩu này trong danh sách để thử.' : n === null ? 'Không kết nối được kho tra cứu, kết quả chỉ dựa trên cách đặt.' : 'Điều này không bảo đảm tuyệt đối.'}</p></div>
      <p class="pw-show" id="pw-mark" hidden>${marked(pw, spans(pw, user))}</p><button type="button" class="link" data-h-click="pwWhere">Xem đoạn nào yếu</button>
      ${weak.length ? `<h3>Vì sao dễ đoán</h3><ul class="signs">${weak.map(x => `<li class="${x[0] > 2 ? 'bad' : ''}"><small>${esc(x[1])}</small></li>`).join('')}</ul>` : ''}
      <h3>Cách sửa</h3><div class="row"><button type="button" class="btn ${g < 3 ? 'btn-main' : ''}" data-h-click="pwFix" data-a='["new"]'>Đổi hoàn toàn</button><button type="button" class="btn" data-h-click="pwFix" data-a='["sign"]' ${n > 0 ? 'disabled' : ''}>Thêm ký hiệu</button><button type="button" class="btn" data-h-click="pwToBook" data-a='["cur"]'>Lưu vào Sổ mật khẩu</button></div>
      ${n > 0 ? '<p class="hint">Mật khẩu đã lộ thì thêm ký hiệu vẫn không an toàn, vì kẻ xấu cũng thử các biến thể.</p>' : ''}<div id="pw-sugg"></div>`;
    mucMood(lv > 2 ? 'alert' : lv > 1 ? 'think' : 'safe'); return { n, weak, lv, g };
  }
  function fix(kind) {
    const pw = gE('pw-in').value; if (!pw) return showToast('Ô mật khẩu đã tự xóa. Gõ lại rồi kiểm tra.', 'warn');
    sugg = kind === 'new' ? PXT.make('cau') : addSigns(pw); arm();
    gE('pw-sugg').innerHTML = `<div class="note"><code class="pw-gen">${esc(sugg)}</code><p class="hint">${kind === 'new' ? 'Mật khẩu hoàn toàn mới, sáu từ ghép ngẫu nhiên.' : 'Vẫn giữ phần bạn nhớ, chèn thêm ký hiệu và số.'}</p><div class="row"><button type="button" class="btn btn-sm btn-main" data-h-click="pwCopySugg">Sao chép</button><button type="button" class="btn btn-sm" data-h-click="pwFix" data-a='["${kind}"]'>Tạo cái khác</button><button type="button" class="btn btn-sm" data-h-click="pwToBook" data-a='["sugg"]'>Lưu vào Sổ</button></div></div>`;
  }
  const copy = t => navigator.clipboard.writeText(t).then(() => showToast('Đã sao chép.', 'success'), () => showToast('Trình duyệt không cho sao chép. Hãy bôi đen rồi chép tay.', 'warn'));

  // ---- Sổ mật khẩu ----
  function renderBook() {
    const box = gE('pw-book'); if (!box) return;
    if (!acct()) { box.innerHTML = '<h2>Sổ mật khẩu</h2><p class="hint">Tạo tài khoản để lưu mật khẩu. Sổ được mã hóa bằng két của bạn.</p>'; return; }
    const l = book(), dup = x => l.filter(y => y.id !== x.id && y.pass === x.pass).map(y => y.place);
    box.innerHTML = `<div class="between"><h2>Sổ mật khẩu</h2><button type="button" class="btn btn-sm btn-main" data-h-click="pwToBook" data-a='["add"]'>Thêm</button></div><p class="hint">Mã hóa trong két, trên màn hình luôn được che.</p>
      ${l.length ? `<ul class="pwbook">${l.map(x => `<li><div><b>${esc(x.place)}</b><small>${esc(x.user || 'Chưa ghi tên tài khoản')}</small><code data-pw="${esc(x.id)}">••••••••</code>${dup(x).length ? `<small class="dup">Dùng chung với ${esc(dup(x).join(', '))}</small>` : ''}</div><div class="row"><button type="button" class="btn btn-sm" data-h-click="pwbShow" data-a="${hA([x.id])}">Xem</button><button type="button" class="btn btn-sm" data-h-click="pwbCopy" data-a="${hA([x.id])}">Chép</button><button type="button" class="btn btn-sm" data-h-click="pwToBook" data-a="${hA([x.id])}">Sửa</button><button type="button" class="icon-b" data-h-click="pwbDel" data-a="${hA([x.id])}" aria-label="Xóa ${esc(x.place)}">${svgIcon('trash')}</button></div></li>`).join('')}</ul>` : '<p class="hint empty">Sổ đang trống.</p>'}`;
  }
  function toBook(src) {
    if (!acct()) return showToast('Tạo tài khoản để lưu mật khẩu.', 'warn');
    const old = book().find(x => x.id === src), pw = old ? old.pass : src === 'sugg' ? sugg || '' : src === 'cur' ? gE('pw-in').value : '', user = old ? old.user : (gE('pw-user') || {}).value || '', place = old ? old.place : '';
    openCustomModal({ title: old ? 'Sửa mục trong sổ' : 'Lưu vào Sổ mật khẩu', body: '', extraHtml: `<label class="lbl" for="b-place">Dùng ở đâu</label><input id="b-place" class="pf-in" maxlength="40" autocomplete="off" value="${esc(place)}" placeholder="Ví dụ: Facebook"><label class="lbl" for="b-user">Tên tài khoản</label><input id="b-user" class="pf-in" maxlength="80" autocomplete="off" autocapitalize="none" value="${esc(user)}"><label class="lbl" for="b-pass">Mật khẩu</label><input id="b-pass" type="password" class="pf-in" maxlength="128" autocomplete="off" value="${esc(pw)}">`, confirmText: 'Lưu', onConfirm: async () => {
      const p = gE('b-place').value.trim(), v = gE('b-pass').value; if (!p || !v) return showToast('Cần ghi nơi dùng và mật khẩu.', 'warn');
      const item = { id: old ? old.id : 'pw-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind: 'pw', place: p.slice(0, 40), user: gE('b-user').value.trim(), pass: v, ts: Date.now() };
      vaultHidden = vaultHidden.filter(x => x.id !== item.id); vaultHidden.push(item); await persistVaultToStorage(); renderBook(); showToast('Đã lưu vào sổ.', 'success'); } });
  }
  Object.assign(H, {
    pwCheck(e) { if (e) e.preventDefault(); check(); }, pwTyping() { gE('pw-out').innerHTML = ''; run++; arm(); }, pwWhere() { const m = gE('pw-mark'); m.hidden = !m.hidden; this.textContent = m.hidden ? 'Xem đoạn nào yếu' : 'Ẩn mật khẩu'; },
    pwFix(e, a) { fix(a[0]); }, pwCopySugg() { if (sugg) copy(sugg); }, pwToBook(e, a) { toBook(a[0]); },
    pwbShow(e, a) { const x = book().find(z => z.id === a[0]), c = this.closest('li').querySelector('code'); if (!x) return; const on = c.dataset.on === '1'; c.dataset.on = on ? '' : '1'; c.textContent = on ? '••••••••' : x.pass; this.textContent = on ? 'Xem' : 'Ẩn'; if (!on) setTimeout(() => { if (c.isConnected && c.dataset.on === '1') { c.dataset.on = ''; c.textContent = '••••••••'; this.textContent = 'Xem'; } }, 20000); },
    pwbCopy(e, a) { const x = book().find(z => z.id === a[0]); if (x) copy(x.pass); },
    pwbDel(e, a) { const x = book().find(z => z.id === a[0]); if (!x) return; openCustomModal({ title: 'Xóa mục này khỏi sổ?', body: x.place, confirmText: 'Xóa', onConfirm: async () => { vaultHidden = vaultHidden.filter(z => z.id !== x.id); await persistVaultToStorage(); renderBook(); } }); }
  });
  document.addEventListener('pc:tab', e => { if (e.detail === 'pass') renderBook(); else { clear(); const b = gE('pw-book'); if (b) b.innerHTML = ''; } });
  document.addEventListener('pc:view', e => { if (e.detail !== 'app') { clear(); const b = gE('pw-book'); if (b) b.innerHTML = ''; } });
  return { check, clear, book, shared, addSigns, grade, renderBook };
})();
window.PXK = PXK;
