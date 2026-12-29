// Privex: gửi một ảnh cho nhiều nơi. Mỗi người một bản che theo nơi nhận, có dấu ẩn riêng.
const PXG = (() => {
  const esc = t => escapeHtml(String(t)), S = () => studioState;
  const acct = () => !!currentUser && currentUser !== 'demo';
  const sess = []; // nơi gửi tự thêm khi đang dùng thử
  const custom = () => acct() ? vaultHidden.filter(x => x.kind === 'dest') : sess;
  const dests = () => PCF.PURPOSES.map(p => ({ id: p.id, name: p.name, keep: p.keep, wm: p.wm })).concat(custom().map(d => ({ id: d.id, name: d.name, keep: d.keep, custom: true })));
  const byId = id => dests().find(d => d.id === id);
  const catName = c => (PII_CATALOG[c] && PII_CATALOG[c].name) || 'Phần khác';
  const st = { rows: [], mark: true, keep: null, adding: false };
  let seq = 0, host = null;
  function reset() { st.rows = []; st.mark = true; st.keep = null; st.adding = false; }
  const found = () => [...new Set(S().regions.filter(r => r.source !== 'manual').map(r => r.cat))];
  function mount(el) {
    host = el; if (!el) return;
    const has = id => st.rows.some(r => r.dest === id), inVault = !!(S().meta || {}).docId;
    if (st.keep === null) st.keep = inVault;
    el.innerHTML = `<div class="to-who"><b class="lbl">Gửi cho ai? (chọn được nhiều nơi, không bắt buộc)</b><div class="cgrid">${dests().map(d => `<button type="button" class="cpick" data-g="pick" data-id="${esc(d.id)}" aria-pressed="${has(d.id)}">${esc(d.name)}</button>`).join('')}<button type="button" class="cpick" data-g="other" aria-pressed="${st.adding}">Nơi khác…</button></div>
      ${st.adding ? `<div class="g-new"><label class="lbl" for="g-name">Tên nơi nhận</label><input id="g-name" class="pf-in" maxlength="40" placeholder="Ví dụ: Phòng công chứng"><p class="hint">Nơi này cần thấy gì? Bấm chọn, còn lại app che hết.</p><div class="cgrid">${found().map(c => `<button type="button" class="cpick" data-g="cat" data-id="${c}" aria-pressed="false">${esc(catName(c))}</button>`).join('') || '<span class="hint">Ảnh chưa có mục nào được nhận ra.</span>'}</div><button type="button" class="btn btn-sm btn-main" data-g="add">Thêm nơi này</button></div>` : ''}
      ${st.rows.map(r => `<div class="g-row"><label class="lbl" for="g-${r.n}">${esc((byId(r.dest) || {}).name || '')}: người nhận</label><div class="g-line"><input id="g-${r.n}" class="pf-in" data-n="${r.n}" maxlength="40" autocomplete="off" placeholder="Ví dụ: Chị Lan" value="${esc(r.to)}"><button type="button" class="btn btn-sm" data-g="more" data-id="${esc(r.dest)}">Thêm người</button><button type="button" class="icon-b" data-g="del" data-n="${r.n}" aria-label="Bỏ người nhận này">${svgIcon('x')}</button></div></div>`).join('')}
      ${st.rows.length ? `<label class="check"><input type="checkbox" data-g="mark" ${st.mark ? 'checked' : ''}><span>In chìm tên người nhận lên từng bản</span></label><p class="hint">Mỗi người một bản, dấu ẩn khác nhau. Ảnh bị lộ thì tra được từ bản nào.</p>` : ''}
      ${acct() ? `<label class="check"><input type="checkbox" data-g="keep" ${st.keep ? 'checked' : ''}><span>${inVault ? 'Ghi lịch sử gửi vào giấy tờ này trong két' : 'Lưu vào két (giữ bản gốc, mã hóa, kèm lịch sử gửi)'}</span></label>` : '<p class="hint">Tạo tài khoản để lưu được vào két.</p>'}</div>`;
    el.onclick = e => {
      const b = e.target.closest('button[data-g]'); if (!b) return; const g = b.dataset.g, id = b.dataset.id;
      if (g === 'pick') { if (has(id)) st.rows = st.rows.filter(r => r.dest !== id); else st.rows.push({ n: ++seq, dest: id, to: '' }); }
      else if (g === 'more') { if (st.rows.length < 20) st.rows.push({ n: ++seq, dest: id, to: '' }); }
      else if (g === 'del') st.rows = st.rows.filter(r => r.n !== +b.dataset.n);
      else if (g === 'other') st.adding = !st.adding;
      else if (g === 'cat') return b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
      else if (g === 'add') return addDest(el);
      mount(el);
    };
    el.oninput = e => { const n = +e.target.dataset.n, r = st.rows.find(x => x.n === n); if (r) r.to = e.target.value; };
    el.onchange = e => { if (e.target.dataset.g === 'mark') st.mark = e.target.checked; if (e.target.dataset.g === 'keep') st.keep = e.target.checked; };
  }
  async function addDest(el) {
    const name = el.querySelector('#g-name').value.trim().slice(0, 40); if (!name) return showToast('Hãy gõ tên nơi nhận.', 'warn');
    const d = { id: 'dest-' + Date.now().toString(36), kind: 'dest', name, keep: [...el.querySelectorAll('[data-g=cat][aria-pressed="true"]')].map(b => b.dataset.id) };
    if (acct()) { vaultHidden.push(d); await persistVaultToStorage(); } else sess.push(d);
    st.adding = false; st.rows.push({ n: ++seq, dest: d.id, to: '' }); mount(el);
  }
  const collect = () => ({ rows: st.rows.map(r => ({ ...r, to: r.to.trim() })), mark: st.mark, keep: acct() && !!st.keep });
  // Dựng một bản theo nơi nhận rồi trả màn hình về như cũ
  function compose(d) {
    const s = S(), snap = s.regions.map(r => r.off), wm = { ...s.watermark }, cur = d.id === PCF.st.purpose;
    if (!cur) {
      s.regions.forEach(r => { if (r.source !== 'manual') r.off = d.keep.includes(r.cat); });
      s.watermark.enabled = !!d.wm; if (d.wm) Object.assign(s.watermark, { text: d.wm + ' ' + PCF.today(), opacity: 30, color: '#ffffff' });
    }
    s.ver++; const base = buildFinalComposedCanvas(), c = document.createElement('canvas'); c.width = base.width; c.height = base.height; c.getContext('2d').drawImage(base, 0, 0);
    const open = [...new Set(s.regions.filter(r => r.off).map(r => catName(r.cat)))], hidden = s.regions.filter(r => !r.off).length;
    s.regions.forEach((r, i) => { r.off = snap[i]; }); Object.assign(s.watermark, wm); s.ver++;
    return { c, open, hidden };
  }
  const plan = o => o.rows.map(r => { const d = byId(r.dest); return { d, to: r.to || d.name, ...compose(d) }; });
  function confirmPlan(list, keep) {
    return new Promise(res => openCustomModal({
      title: `Kiểm tra lại: ${list.length} bản`, body: 'Ai nhận bản nào, để hở gì. Bấm vào ảnh để phóng to.',
      extraHtml: `<ul class="g-plan">${list.map((p, i) => `<li><img data-i="${i}" alt="Bản gửi ${esc(p.to)}" src="${p.c.toDataURL('image/jpeg', .6)}"><div><b>${esc(p.to)}</b><small>${esc(p.d.name)}</small><small class="${p.open.length ? 'g-open' : ''}">${p.open.length ? 'Để hở: ' + esc(p.open.join(', ')) : 'Không để hở mục nào'}. Che ${p.hidden} chỗ.</small></div></li>`).join('')}</ul>${keep ? '<p class="note">Bản gốc và lịch sử gửi sẽ được lưu vào két.</p>' : ''}`,
      confirmText: `Tải ${list.length} bản`, cancelText: 'Quay lại', onConfirm: () => res(true), onCancel: () => res(false)
    }));
  }
  async function run(o) {
    const s = S(), meta = s.meta || {}, file = meta.name || 'Ảnh';
    try {
      let docId = meta.docId || '';
      if (!o.rows.length) { if (o.keep && !docId) await PXD.keepCurrent(); return false; }
      const list = plan(o); if (!await confirmPlan(list, o.keep)) return true;
      if (o.keep && !docId) docId = await PXD.keepCurrent() || '';
      const files = [];
      for (const p of list) {
        const code = PCF.newCode(); if (o.mark) PCF.stampName(p.c, p.to, code); PCF.embed(p.c, code);
        files.push({ name: `${PCF.slug(file.replace(/\.[^.]+$/, ''))}_${PCF.slug(p.to)}_${code}.jpg`, blob: await PCF.blobOf(p.c) });
        vaultHidden.push({ id: 'sent-' + code, kind: 'sent', code, to: p.to, dest: p.d.name, open: p.open, file, docId: o.keep || meta.docId ? docId : '', w: p.c.width, h: p.c.height, ts: Date.now() });
      }
      await persistVaultToStorage();
      if (files.length === 1 || !window.JSZip) for (const f of files) PCF.save(f.blob, f.name); else { const z = new JSZip(); files.forEach(f => z.file(f.name, f.blob)); PCF.save(await z.generateAsync({ type: 'blob' }), `ban-rieng-${files.length}-nguoi.zip`); }
      const outs = await histSaveFiles(files.map(f => ({ blob: f.blob, name: f.name, label: f.name }))), dt = await studioHistoryDetail('jpg', { outputs: outs });
      addHistoryRecord('Bản riêng', `${files.length} bản cho ${list.map(p => p.to).slice(0, 3).join(', ')}`, activeRegs().length, dt);
      incrementUserStats(0, activeRegs().length);
      showToast(`Đã tải ${files.length} bản riêng. Danh sách nằm trong két.`, 'success'); return true;
    } catch (e) { console.error(e); showToast('Chưa tạo được bản riêng: ' + e.message, 'error'); return true; }
  }
  document.addEventListener('pc:image', reset);
  document.addEventListener('pc:view', e => { if (e.detail !== 'app') { reset(); sess.length = 0; } });
  return { mount, collect, run, reset, dests, custom, st };
})();
window.PXG = PXG;
