// Privex: tải văn bản đã che (TXT, CSV, Word, PDF), chọn che từng chỗ; che hàng loạt trên ảnh; mục đích "Khác".
window.PXO = (() => {
  const off = new Set(), key = m => m.cat + '|' + m.text;
  let doc = null;
  const $ = id => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // ---------- chọn che từng chỗ ----------
  function list(box, matches) {
    box.innerHTML = '';
    if (!matches.length) return box.append(el('p', 'hint', 'Chưa tìm thấy thông tin nhạy cảm.'));
    const bar = el('div', 'row');
    [['Che tất cả', false], ['Bỏ che tất cả', true]].forEach(([t, v]) => { const b = el('button', 'btn btn-sm', t); b.type = 'button'; b.onclick = () => { matches.forEach(m => v ? off.add(key(m)) : off.delete(key(m))); analyzeTextRealtime(); }; bar.append(b); });
    box.append(bar);
    const seen = new Map(); matches.forEach(m => { const k = key(m); seen.set(k, { m, n: (seen.get(k) || { n: 0 }).n + 1 }); });
    seen.forEach(({ m, n }, k) => {
      const row = el('label', 'check tx-item'), c = el('input'); c.type = 'checkbox'; c.checked = !off.has(k);
      c.onchange = () => { c.checked ? off.delete(k) : off.add(k); analyzeTextRealtime(); };
      const s = el('span'); s.append(el('b', '', m.label + (n > 1 ? ` (${n} chỗ)` : '')), el('code', '', m.text)); row.append(c, s); box.append(row);
    });
  }

  // ---------- đọc Word và PDF ----------
  const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  const xmlOf = s => new DOMParser().parseFromString(s, 'application/xml');
  function paragraphs(x) { // mỗi đoạn là danh sách mẩu chữ theo đúng thứ tự
    const map = new Map();
    x.querySelectorAll('*').forEach(n => {
      if (n.namespaceURI !== W || !['t', 'tab', 'br', 'instrText'].includes(n.localName)) return;
      if (n.localName === 'tab' && n.parentNode.localName === 'tabs') return;
      let p = n.parentNode; while (p && !(p.localName === 'p' && p.namespaceURI === W)) p = p.parentNode;
      if (!p) return; if (!map.has(p)) map.set(p, []);
      if (n.localName !== 'instrText') map.get(p).push({ n, s: n.localName === 't' ? n.textContent : n.localName === 'tab' ? '\t' : '\n' });
    });
    return [...map.values()];
  }
  async function loadDocx(file) {
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    const names = Object.keys(zip.files).filter(n => /^word\/(document|header\d*|footer\d*|footnotes|endnotes|comments)\.xml$/.test(n)).sort((a, b) => (b === 'word/document.xml') - (a === 'word/document.xml') || a.localeCompare(b));
    if (!names.includes('word/document.xml')) throw new Error('đây không phải file Word .docx');
    const parts = [], paras = []; let text = '';
    for (const name of names) {
      const xml = xmlOf(await zip.file(name).async('string')); parts.push({ name, xml });
      paragraphs(xml).forEach(runs => { runs.forEach(r => { r.start = text.length; text += r.s.replace(/\r/g, ''); paras.push(r); }); text += '\n'; });
    }
    return { type: 'docx', name: file.name, zip, parts, runs: paras, text };
  }
  async function loadPdf(file) {
    if (!window.pdfjsLib) throw new Error('chưa tải được bộ đọc PDF, hãy kiểm tra mạng');
    const pdf = await pdfjsLib.getDocument({ isEvalSupported: false, data: await file.arrayBuffer() }).promise;
    const pages = []; let text = '';
    for (let p = 1; p <= Math.min(pdf.numPages, 30); p++) {
      const items = (await (await pdf.getPage(p)).getTextContent()).items.filter(i => i.str !== undefined), pg = { items: [], chars: 0 };
      items.forEach((it, i) => { if (i) text += ' '; pg.items.push({ it, start: text.length }); text += it.str; pg.chars += it.str.trim().length; });
      text += '\n'; pages.push(pg);
    }
    const lead = text.length - text.trimStart().length; pages.forEach(g => g.items.forEach(o => { o.start -= lead; }));
    return { type: 'pdf', name: file.name, pdf, pages, text: text.trim() };
  }
  async function load(file) {
    off.clear(); doc = null;
    const ext = (file.name.split('.').pop() || '').toLowerCase(), input = $('text-scanner-input');
    try {
      if (file.size > 40 * 1048576) throw new Error('file quá lớn (tối đa 40 MB)');
      if (ext === 'doc') throw new Error('Word đời cũ (.doc) chưa hỗ trợ, hãy lưu lại thành .docx');
      const d = ext === 'docx' ? await loadDocx(file) : ext === 'pdf' ? await loadPdf(file) : { type: ext === 'csv' ? 'csv' : 'txt', name: file.name, text: await file.text() };
      input.value = d.text; d.text = input.value; doc = d; window._textSource = file.name; analyzeTextRealtime(); label();
      if (d.type === 'pdf' && d.pdf.numPages > 30) showToast('PDF dài hơn 30 trang: chỉ xử lý và tải ra 30 trang đầu.', 'warn');
      else showToast(`Đã mở "${file.name}".`, 'success');
    } catch (e) { console.warn(e); label(); showToast('Chưa mở được: ' + e.message, 'error'); }
  }
  const edited = () => doc && (doc.type === 'docx' || doc.type === 'pdf') && $('text-scanner-input').value !== doc.text;
  const kind = () => !$('text-scanner-input').value ? 'txt' : !doc || edited() ? 'txt' : doc.type;
  function label() { const b = $('text-dl'); if (b) b.textContent = `Tải file .${kind()}`; }

  // ---------- tải ra ----------
  const hits = () => (window._textMatches || []).filter(m => !m.off);
  const masked = (m, mode) => m.text.split(/([,;\t\r\n]+)/).map((s, i) => i % 2 || !s ? s : maskSingleToken(s, m.label, mode)).join(''); // giữ dấu ngăn cột
  function csvOut(raw) { const mode = $('text-mask-mode').value; let out = '', at = 0; hits().forEach(m => { out += raw.slice(at, m.start) + masked(m, mode); at = m.end; }); return out + raw.slice(at); }
  async function docxOut() {
    const mode = $('text-mask-mode').value, H = hits();
    for (const r of doc.runs) {
      if (r.n.localName !== 't') continue;
      const s = r.start, e = s + r.s.length; let out = '', at = s, changed = false;
      for (const m of H) {
        if (m.end <= s || m.start >= e) continue; changed = true;
        out += r.s.slice(at - s, Math.max(at, m.start) - s); if (m.start >= s) out += maskSingleToken(m.text, m.label, mode); at = Math.min(e, m.end);
      }
      if (changed) { r.out = out + r.s.slice(at - s); }
    }
    const zip = await JSZip.loadAsync(await doc.zip.generateAsync({ type: 'uint8array' })), keep = doc.runs.map(r => r.n.textContent);
    doc.runs.forEach(r => { if (r.out !== undefined) { r.n.textContent = r.out; r.n.setAttributeNS('http://www.w3.org/XML/1998/namespace', 'xml:space', 'preserve'); } });
    for (const p of doc.parts) {
      const x = p.xml.cloneNode(true); x.querySelectorAll('*').forEach(n => { if (n.namespaceURI !== W) return; if (n.localName === 'delText' || n.localName === 'instrText' && /mailto:|tel:/i.test(n.textContent)) n.textContent = ''; if (n.hasAttributeNS(W, 'author')) n.setAttributeNS(W, 'w:author', ''); });
      zip.file(p.name, new XMLSerializer().serializeToString(x));
    }
    doc.runs.forEach((r, i) => { if (r.out !== undefined) { r.n.textContent = keep[i]; delete r.out; } });
    for (const n of Object.keys(zip.files)) { // địa chỉ thư, số điện thoại nằm trong liên kết và thông tin tác giả
      if (/\.rels$/.test(n)) zip.file(n, (await zip.file(n).async('string')).replace(/Target="(mailto|tel):[^"]*"/gi, 'Target="about:blank"').replace(/<Relationship\b[^>]*docProps\/thumbnail[^>]*\/>/g, ''));
      if (/^docProps\/(core|app|custom)\.xml$/.test(n)) zip.file(n, (await zip.file(n).async('string')).replace(/(<(dc:creator|cp:lastModifiedBy|dc:title|dc:subject|dc:description|cp:keywords|Company|Manager|vt:lpwstr)\b[^>]*>)[^<]*(<\/\2>)/g, '$1$3'));
      if (/^docProps\/thumbnail/.test(n)) zip.remove(n);
    }
    return zip.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', compression: 'DEFLATE' });
  }
  function pdfFile(pages) { // ghép các trang ảnh JPEG thành một PDF
    const enc = new TextEncoder(), out = [], at = []; let len = 0;
    const put = d => { const b = typeof d === 'string' ? enc.encode(d) : d; out.push(b); len += b.length; };
    const obj = (n, ...body) => { at[n] = len; put(`${n} 0 obj\n`); body.forEach(put); put('\nendobj\n'); };
    put('%PDF-1.4\n'); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => 3 + i * 3 + ' 0 R').join(' ')}]>>`);
    pages.forEach((p, i) => {
      const n = 3 + i * 3, draw = `q ${p.w} 0 0 ${p.h} 0 0 cm /I Do Q`;
      obj(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${p.w} ${p.h}]/Resources<</XObject<</I ${n + 2} 0 R>>>>/Contents ${n + 1} 0 R>>`);
      obj(n + 1, `<</Length ${draw.length}>>\nstream\n${draw}\nendstream`);
      obj(n + 2, `<</Type/XObject/Subtype/Image/Width ${p.iw}/Height ${p.ih}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpg.length}>>\nstream\n`, p.jpg, '\nendstream');
    });
    const start = len, n = at.length; put(`xref\n0 ${n}\n0000000000 65535 f \n`); for (let i = 1; i < n; i++) put(String(at[i]).padStart(10, '0') + ' 00000 n \n');
    put(`trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${start}\n%%EOF`);
    return new Blob(out, { type: 'application/pdf' });
  }
  async function pdfOut() {
    const scan = doc.pages.map((g, i) => g.chars < 5 ? i + 1 : 0).filter(Boolean);
    if (scan.length) throw new Error(`trang ${scan.join(', ')} là ảnh quét nên chưa che được ở đây. Hãy mở PDF này ở mục Che ảnh.`);
    const H = hits(), pages = [];
    for (let p = 0; p < doc.pages.length; p++) {
      const page = await doc.pdf.getPage(p + 1), one = page.getViewport({ scale: 1 }), s = Math.min(2.2, 2600 / Math.max(one.width, one.height)), vp = page.getViewport({ scale: s });
      const c = document.createElement('canvas'); c.width = Math.round(vp.width); c.height = Math.round(vp.height); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: x, viewport: vp, annotationMode: 0 }).promise;
      x.fillStyle = '#000';
      for (const { it, start } of doc.pages[p].items) for (const m of H) {
        const a = Math.max(0, m.start - start), b = Math.min(it.str.length, m.end - start); if (b <= a || !it.str.slice(a, b).trim()) continue;
        const t = pdfjsLib.Util.transform(vp.transform, it.transform), fh = Math.hypot(t[2], t[3]), full = it.width * s;
        x.save(); x.translate(t[4], t[5]); x.rotate(Math.atan2(t[1], t[0])); x.font = `${fh}px sans-serif`;
        const all = x.measureText(it.str).width || 1, x0 = x.measureText(it.str.slice(0, a)).width / all * full - (a ? fh * .4 : 2), x1 = x.measureText(it.str.slice(0, b)).width / all * full + (b < it.str.length ? fh * .4 : 2);
        x.fillRect(x0, -fh * .95, x1 - x0, fh * 1.25); x.restore();
      }
      const jpg = new Uint8Array(await (await PCF.blobOf(c, .9)).arrayBuffer()); pages.push({ jpg, iw: c.width, ih: c.height, w: +one.width.toFixed(2), h: +one.height.toFixed(2) });
    }
    return pdfFile(pages);
  }
  async function build() {
    const raw = $('text-scanner-input').value, k = kind(), base = doc ? doc.name.replace(/\.[^.]+$/, '') : 'van-ban';
    const blob = k === 'docx' ? await docxOut() : k === 'pdf' ? await pdfOut()
      : new Blob(['\ufeff' + (k === 'csv' ? csvOut(raw) : $('text-sanitized-output').value)], { type: (k === 'csv' ? 'text/csv' : 'text/plain') + ';charset=utf-8' });
    return { blob, name: `${PCF.slug(base)}_da-che.${k}` };
  }
  async function download() {
    if (!$('text-scanner-input').value.trim()) return showToast('Chưa có văn bản để tải.', 'warn');
    try {
      if (edited()) showToast('Bạn đã sửa chữ sau khi mở file nên chỉ tải được dạng .txt.', 'warn');
      const f = await build(); PCF.save(f.blob, f.name); incrementUserStats(1, hits().length);
    } catch (e) { console.warn(e); showToast('Chưa tải được: ' + e.message, 'error'); }
  }

  // ---------- ảnh: che hoặc bỏ che hàng loạt ----------
  function bulk() {
    const box = $('reg-bulk'); if (!box) return; box.innerHTML = ''; const R = studioState.regions; if (R.length < 2) return;
    const set = (rs, v) => { pushStudioHistory(); rs.forEach(r => { r.off = v; r.user = true; }); studioState.ver++; renderRegionsList(); };
    const btn = (text, fn, pressed) => { const b = el('button', 'btn btn-sm', text); b.type = 'button'; if (pressed != null) b.setAttribute('aria-pressed', pressed); b.onclick = fn; return b; };
    const top = el('div', 'row'); top.append(btn('Che tất cả', () => set(R, false)), btn('Bỏ che tất cả', () => set(R, true))); box.append(top);
    const by = new Map(); R.forEach(r => { if (!by.has(r.cat)) by.set(r.cat, []); by.get(r.cat).push(r); });
    if (by.size > 1) { const chips = el('div', 'kind-chips'); by.forEach((rs, cat) => { const on = rs.some(r => !r.off); chips.append(btn(`${(PII_CATALOG[cat] || PII_CATALOG.other).name} (${rs.length}): ${on ? 'che' : 'để hở'}`, () => set(rs, on), on)); }); box.append(chips); }
  }

  // ---------- gửi cho ai: "Khác" ----------
  const KINDS = [['name', 'Họ tên'], ['phone', 'Số điện thoại'], ['email', 'Email'], ['address', 'Địa chỉ'], ['dob', 'Ngày sinh'], ['face', 'Khuôn mặt'], ['cccd', 'Số CCCD'], ['bank', 'Số tài khoản'], ['salary', 'Số tiền'], ['order', 'Mã đơn hàng'], ['qr', 'Mã QR']];
  function other() {
    ['khac-start', 'khac-edit'].forEach(id => {
      const box = $(id); if (!box) return; box.innerHTML = ''; if (PCF.st.purpose !== 'khac') return;
      const p = PCF.byId('khac'), lab = el('label', 'lbl', 'Gửi cho ai'), inp = el('input', 'pf-in'); inp.maxLength = 40; inp.placeholder = 'Ví dụ: Trường học, công ty bảo hiểm'; inp.value = PCF.st.otherName || '';
      inp.oninput = () => { PCF.st.otherName = inp.value; }; lab.append(inp); box.append(lab, el('p', 'hint', 'Tích phần muốn để họ thấy. Không tích thì che.'));
      const grid = el('div', 'khac-grid'); KINDS.forEach(([k, n]) => { const l = el('label', 'check'), c = el('input'); c.type = 'checkbox'; c.checked = p.keep.includes(k); c.onchange = () => { p.keep = c.checked ? [...p.keep, k] : p.keep.filter(v => v !== k); PCF.applyPurpose('khac'); }; l.append(c, el('span', '', n)); grid.append(l); }); box.append(grid);
    });
  }
  document.addEventListener('pc:regions', bulk);
  document.addEventListener('pc:purpose', other);
  $('text-scanner-input').addEventListener('input', () => { if (!$('text-scanner-input').value) { doc = null; off.clear(); } label(); });
  $('text-dl').addEventListener('click', download);
  return { isOff: m => off.has(key(m)), list, load, label, build, bulk, other };
})();
