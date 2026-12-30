// Privex: che theo mục đích, soi như kẻ xấu, tự thử phá, bản riêng từng người, soi lừa đảo, khung mẫu giấy tờ
const PCF = (() => {
  const today = () => new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const PURPOSES2 = [
    { id: 'mxh', name: 'Đăng công khai, khoe đơn', to: 'Facebook, Zalo, TikTok', keep: [], hide: 'Tất cả thông tin cá nhân', show: 'Chỉ nội dung chính của ảnh', note: 'Che tất cả. Ai cũng xem được nên không để hở gì.' },
    { id: 'thuetro', name: 'Chủ trọ, khách sạn', to: 'Đăng ký tạm trú', keep: ['name', 'face', 'dob'], wm: 'CHỈ DÙNG ĐỂ ĐĂNG KÝ TẠM TRÚ', hide: 'Số CCCD, địa chỉ, mã QR', show: 'Họ tên, ngày sinh, ảnh mặt', note: 'Để hở họ tên, ngày sinh, ảnh mặt. In chìm mục đích lên ảnh. Nơi nhận cần thêm số CCCD thì bấm hình con mắt ở dòng đó.' },
    { id: 'vieclam', name: 'Xin việc, nộp hồ sơ', to: 'Nhà tuyển dụng', keep: ['name', 'phone', 'email', 'face', 'dob'], hide: 'Số CCCD, địa chỉ nhà, tài khoản', show: 'Họ tên, liên hệ, ngày sinh', note: 'Để hở tên và cách liên hệ. Số CCCD chỉ nên đưa khi đã nhận việc.' },
    { id: 'chuyenkhoan', name: 'Chứng minh đã chuyển tiền', to: 'Người bán, bạn bè', keep: ['name', 'salary', 'dob'], hide: 'Số tài khoản, số điện thoại, mã QR', show: 'Tên, số tiền, ngày giờ', note: 'Để hở tên, số tiền, ngày. Người nhận nên tự kiểm tra tài khoản, vì ảnh chụp có thể bị làm giả.' },
    { id: 'hotro', name: 'Nhờ hỗ trợ, khiếu nại', to: 'Tổng đài, cửa hàng', keep: ['order'], hide: 'Tất cả trừ mã đơn', show: 'Mã đơn hàng', note: 'Chỉ để hở mã đơn để họ tra cứu.' }
    , { id: 'khac', name: 'Khác', to: 'Bạn tự nhập', keep: [], hide: 'Những phần bạn không tích', show: 'Những phần bạn tích', note: 'Bạn tự chọn phần để hở.' }
  ];
  const byId = id => PURPOSES2.find(p => p.id === id) || PURPOSES2[0];
  const st = { purpose: 'mxh', user: false };
  // ---------- 1. Mở ảnh an toàn: xem chữ ký thật của file, không tin tên hay đuôi ----------
  const SIG = [['image/png', [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]], ['image/jpeg', [0xFF, 0xD8, 0xFF]], ['image/gif', [0x47, 0x49, 0x46, 0x38]], ['image/bmp', [0x42, 0x4D]], ['application/pdf', [0x25, 0x50, 0x44, 0x46]]];
  async function sniff(file) {
    const b = new Uint8Array(await file.slice(0, 16).arrayBuffer()), s = SIG.find(([, m]) => m.every((v, i) => b[i] === v)); if (s) return s[0];
    const t = String.fromCharCode(...b); if (t.startsWith('RIFF') && t.slice(8, 12) === 'WEBP') return 'image/webp';
    if (/ftyp(heic|heix|mif1|hevc)/.test(t)) return 'image/heic'; return '';
  }
  async function checkFile(file, pdf) {
    if (!file) return 'Chưa có file.'; if (file.size > (pdf ? 80 : 40) * 1048576) return `"${file.name}" quá lớn (tối đa ${pdf ? 80 : 40} MB).`; if (!file.size) return `"${file.name}" là file rỗng.`;
    const t = await sniff(file); if (t === 'image/heic') return 'Ảnh HEIC của iPhone chưa đọc được. Trên iPhone, vào Cài đặt, Camera, Định dạng, chọn "Tương thích nhất" rồi chụp lại, hoặc gửi ảnh qua Zalo rồi tải về.';
    if (!t || (!pdf && t === 'application/pdf')) return pdf || !t ? `"${file.name}" không phải ảnh${pdf ? ' hoặc PDF' : ''} thật. File có thể đã bị đổi đuôi, app không mở.` : 'File PDF thì mở ở mục Nhiều ảnh.';
    return '';
  }
  async function openImage(file, origin) {
    const bad = await checkFile(file); if (bad) { showToast(bad, 'error'); return false; }
    let bmp; try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch { showToast('Ảnh bị hỏng nên không đọc được.', 'error'); return false; }
    if (bmp.width * bmp.height > 8e7) { bmp.close(); showToast('Ảnh quá nhiều điểm ảnh. Hãy thu nhỏ rồi thử lại.', 'error'); return false; }
    const k = Math.min(1, 2200 / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(bmp.width * k)); c.height = Math.max(1, Math.round(bmp.height * k));
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(bmp, 0, 0, c.width, c.height); bmp.close();
    studioState.nextMeta = { origin: origin || 'upload', name: file.name || 'Ảnh dán' }; loadCanvasIntoStudio(c); st.user = true; document.dispatchEvent(new CustomEvent('pc:image')); return true;
  }
  // ---------- 2. Che theo mục đích ----------
  function applyPurpose(id, quiet) {
    if (id) { st.purpose = id; studioState.regions.forEach(r => { if (r.source !== 'manual') r.user = false; }); } const p = byId(st.purpose), S = studioState;
    S.regions.forEach(r => { if (r.user || r.source === 'manual') return; r.off = p.keep.includes(r.cat); });
    S.watermark.enabled = !!p.wm; if (p.wm) { S.watermark.text = p.wm + ' ' + today(); S.watermark.opacity = 30; S.watermark.color = '#ffffff'; }
    const e = gE('wm-enabled'), t = gE('wm-text'); if (e) e.checked = S.watermark.enabled; if (t) t.value = S.watermark.text; S.ver++;
    if (!quiet) renderRegionsList(); document.dispatchEvent(new CustomEvent('pc:purpose', { detail: st.purpose })); return p;
  }
  document.addEventListener('pc:found', () => applyPurpose(null, true));
  // ---------- 3. Soi như kẻ xấu ----------
  const LENS = [
    { need: ['otp'], w: 3, t: 'Chiếm tài khoản ngay', d: 'Mã OTP còn hạn là đủ để vào tài khoản hoặc duyệt giao dịch.' },
    { need: ['bank', 'cardsec'], w: 3, t: 'Mua hàng bằng thẻ của bạn', d: 'Số thẻ đi cùng CVV, hạn thẻ thanh toán được trên nhiều trang.' },
    { need: ['cccd', 'name'], w: 3, t: 'Mượn danh bạn để vay hoặc mở tài khoản', d: 'Số CCCD kèm họ tên là phần khó đổi nhất khi đã lộ.' },
    { need: ['cccd', 'face'], w: 3, t: 'Giả làm bạn khi xác minh khuôn mặt', d: 'Ảnh mặt trên giấy tờ có thể bị dùng để dựng video giả.' },
    { need: ['passport'], w: 3, t: 'Dùng số hộ chiếu của bạn', d: 'Đủ để đặt dịch vụ hoặc làm giấy tờ giả mang tên bạn.' },
    { need: ['apikey'], w: 3, t: 'Dùng dịch vụ bằng tiền của bạn', d: 'Ai có khóa này đều dùng được, hãy hủy khóa nếu đã lộ.' },
    { need: ['name', 'phone', 'order'], w: 3, t: 'Giả người giao hàng, đọc đúng tên và đơn', d: 'Biết tên, số máy và mã đơn thì cuộc gọi đòi tiền nghe rất thật.' },
    { need: ['name', 'phone'], w: 2, t: 'Gọi đúng tên bạn, tự xưng ngân hàng hay công an', d: 'Đọc đúng tên khiến người nghe dễ tin.' },
    { need: ['phone', 'address'], w: 2, t: 'Gửi hàng thu tiền bạn không hề đặt', d: 'Có số máy và địa chỉ là gửi được đơn thu hộ.' },
    { need: ['address'], w: 2, t: 'Tìm tới tận nhà', d: 'Ảnh còn cho biết bạn hay mua gì, khi nào có người nhận.' },
    { need: ['gps'], w: 2, t: 'Biết nơi bạn ở hoặc làm việc', d: 'Tọa độ chính xác tới vài mét.' },
    { need: ['qr'], w: 2, t: 'Quét mã QR lấy nội dung bên trong', d: 'Mã QR trên CCCD chứa cả số, tên, ngày sinh, địa chỉ. Trên vé thì người khác dùng trước được.' },
    { need: ['bank', 'name'], w: 2, t: 'Dùng tài khoản của bạn làm vỏ bọc', d: 'Tên và số tài khoản thật giúp kẻ gian dựng câu chuyện chuyển nhầm tiền.' },
    { need: ['phone'], w: 1, t: 'Tra ra Zalo, Facebook của bạn', d: 'Từ số máy tìm được ảnh, bạn bè, nơi làm.' },
    { need: ['email'], w: 1, t: 'Gửi thư giả và dò mật khẩu', d: 'Email thường là tên đăng nhập của nhiều tài khoản.' },
    { need: ['name', 'dob'], w: 1, t: 'Đoán mật khẩu, trả lời câu hỏi bảo mật', d: 'Ngày sinh hay được dùng làm mật khẩu.' },
    { need: ['face'], w: 1, t: 'Dùng ảnh mặt lập tài khoản giả', d: 'Ảnh rõ mặt dễ bị lấy làm ảnh đại diện.' },
    { need: ['plate'], w: 1, t: 'Theo dõi xe của bạn', d: 'Biển số cho biết bạn hay đỗ ở đâu.' },
    { need: ['salary'], w: 1, t: 'Chọn bạn làm mục tiêu vì biết số dư', d: 'Lộ thu nhập kéo theo lời mời vay, đầu tư.' },
    { need: ['pnr'], w: 2, t: 'Đổi hoặc hủy chuyến bay của bạn', d: 'Mã đặt chỗ kèm họ là đủ để vào xem vé.' }
  ];
  const ALIAS = { vault: [], other: [], manual: [], iban: ['bank'], mst: [], bhxh: [], vin: ['plate'] };
  const vaultCat = r => { const v = vaultItems.find(x => r.sample && x.value && r.sample.slice(0, 2) === String(x.value).slice(0, 2)); return v && { 'Họ tên': 'name', 'Số CCCD': 'cccd', 'Số ĐT': 'phone', 'Số TK NH': 'bank', 'Địa chỉ': 'address', 'Biển số xe': 'plate', 'Email': 'email' }[v.label]; };
  const cats = rs => { const o = new Set(); rs.forEach(r => { if (r.cat === 'vault') { const c = vaultCat(r); if (c) o.add(c); } (ALIAS[r.cat] || [r.cat]).forEach(c => o.add(c)); }); return o; };
  function lens(all, open) { // all: mọi thứ có trong ảnh; open: phần đang hở
    const hit = LENS.filter(l => l.need.every(c => all.has(c))).map(l => ({ ...l, live: l.need.every(c => open.has(c)) }));
    return hit.filter(l => !hit.some(o => o !== l && o.live === l.live && o.w >= l.w && l.need.length < o.need.length && l.need.every(c => o.need.includes(c)) && l.need.length === 1 && l.w === 1)).sort((a, b) => b.live - a.live || b.w - a.w);
  }
  function lensNow() { const S = studioState; return lens(cats(S.regions), cats(S.regions.filter(r => r.off))); }
  function lensHtml(list) {
    if (!list.length) return '<p class="hint empty">Chưa tìm thấy thông tin nào ghép được thành chuyện nguy hiểm.</p>';
    return `<ul class="lens-l">${list.map(l => `<li class="${l.live ? 'live w' + l.w : 'cut'}"><b>${l.t}</b><small>${l.live ? l.d : 'Đã chặn nhờ phần bạn che.'}</small></li>`).join('')}</ul>`;
  }
  // ---------- 4. Tự thử phá lớp che ----------
  function residual(r) { // tương quan giữa ảnh gốc và ảnh đã che trong vùng: 0 = không còn dấu vết
    const m = resolveMask(r); if (SOLID.has(m.style)) return 0; const w = Math.min(96, Math.round(r.w)), h = Math.min(48, Math.round(r.h)); if (w < 4 || h < 4) return 0;
    const lum = cv => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.drawImage(cv, r.x, r.y, r.w, r.h, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, o = new Float32Array(w * h); for (let i = 0; i < o.length; i++) o[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11; return o; };
    const a = lum(studioState.sourceCanvas), b = lum(buildFinalComposedCanvas()), n = a.length; let ma = 0, mb = 0; for (let i = 0; i < n; i++) { ma += a[i] / n; mb += b[i] / n; } let sab = 0, sa = 0, sb = 0; for (let i = 0; i < n; i++) { const p = a[i] - ma, q = b[i] - mb; sab += p * q; sa += p * p; sb += q * q; }
    return sa && sb ? Math.abs(sab / Math.sqrt(sa * sb)) : 0;
  }
  function boost(src) { // giả lập người cố đọc: phóng to, tăng tương phản
    const k = Math.min(2, 2600 / Math.max(src.width, src.height)), c = document.createElement('canvas'); c.width = Math.round(src.width * k); c.height = Math.round(src.height * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.filter = 'grayscale(1) contrast(1.6)'; x.drawImage(src, 0, 0, c.width, c.height); return { c, k };
  }
  async function attack() {
    const S = studioState, img = buildFinalComposedCanvas(), out = { weak: [], found: [], skipped: [] }, open = S.regions.filter(r => r.off);
    const known = b => S.regions.some(r => { const ix = Math.max(0, Math.min(r.x + r.w, b.x + b.w) - Math.max(r.x, b.x)), iy = Math.max(0, Math.min(r.y + r.h, b.y + b.h) - Math.max(r.y, b.y)); return ix * iy > .45 * b.w * b.h; });
    const openHit = b => open.some(r => { const ix = Math.max(0, Math.min(r.x + r.w, b.x + b.w) - Math.max(r.x, b.x)), iy = Math.max(0, Math.min(r.y + r.h, b.y + b.h) - Math.max(r.y, b.y)); return ix * iy > .3 * b.w * b.h; });
    activeRegs().forEach(r => { const c = residual(r); if (c > .25) out.weak.push({ r, c }); });
    (await detectQRCodesMultiScale(img)).forEach(b => { if (!openHit(b)) out.found.push({ cat: 'qr', ...b }); });
    const f = await detectFacesHybrid(img); if (f.failed) out.skipped.push('khuôn mặt'); f.forEach(b => { if (!openHit(b) && !known(b)) out.found.push({ cat: 'face', x: b.x, y: b.y, w: b.w, h: b.h }); });
    const { c, k } = boost(img), t = await detectSensitiveTextOCR(c, { noSkew: true }); setScanProgress(false); out.words = (t.words || []).filter(w => w.t.length > 1); out.k = k; if (t.failed) out.skipped.push('chữ');
    t.forEach(b => { const q = { cat: b.cat, src: 'ocr', sample: b.sample, x: b.x / k, y: b.y / k, w: b.w / k, h: b.h / k }; if (!openHit(q) && !known(q)) out.found.push(q); });
    return out;
  }
  let atk = 0;
  async function attackInto(el, reshow) {
    const my = ++atk, S = studioState; el.innerHTML = '<p class="hint busy">Đang thử đọc lại ảnh đã che như người lạ</p>'; let r;
    try { r = await attack(); } catch (e) { console.warn('attack', e); el.innerHTML = '<p class="hint">Chưa thử đọc lại được. Hãy tự nhìn kỹ ảnh.</p>'; return; }
    if (my !== atk || !el.isConnected) return; const name = c => (PII_CATALOG[c] || PII_CATALOG.other).name.toLowerCase(), n = r.found.length + r.weak.length;
    const skip = r.skipped.length ? `<p class="hint">Chưa thử được phần ${r.skipped.join(', ')} vì thiếu bộ nhận diện (cần mạng lần đầu).</p>` : '';
    const left = PXT.leftHtml(r.words); if (!n) { el.innerHTML = r.skipped.includes('chữ') ? skip : `<p class="note ${left ? 'note-warn' : 'note-ok'}">${left ? 'App không nhận ra thêm thông tin riêng nào, nhưng máy có thể bỏ sót. Bạn liếc qua phần chữ còn lại nhé.' : 'App thử đọc lại và không còn đọc được chữ nào.'}</p>${left}${skip}`; PXT.leftBind(el, r.words, r.k, reshow); return; }
    el.innerHTML = `<div class="note note-bad"><b>Vẫn đọc được ${n} chỗ</b><ul>${r.found.map(x => `<li>${name(x.cat)}${x.sample ? ` <code>${escapeHtml(x.sample)}</code>` : ''}</li>`).join('')}${r.weak.map(x => `<li>${name(x.r.cat)}: lớp che còn lộ khoảng ${Math.round(x.c * 100)}% hình dạng</li>`).join('')}</ul><button type="button" class="btn btn-sm btn-mark" id="atk-fix">Che kín ${n} chỗ này</button></div>${left}${skip}`; PXT.leftBind(el, r.words, r.k, reshow);
    gE('modal-confirm').textContent = 'Vẫn tải ảnh';
    gE('atk-fix').onclick = () => { pushStudioHistory(); r.weak.forEach(({ r }) => { r.custom = Object.assign(r.custom || {}, { style: 'black', intensity: 100 }); }); r.found.forEach(b => { S.regions.push({ id: 'atk_' + Math.random().toString(36).slice(2, 9), cat: b.cat, source: 'auto', type: 'auto', label: name(b.cat), sample: b.sample || '', x: Math.max(0, b.x - 6), y: Math.max(0, b.y - 4), w: b.w + 12, h: b.h + 8, custom: {}, user: true }); }); S.ver++; renderRegionsList(); reshow(); };
  }
  // ---------- 5. Mỗi người nhận một bản, có dấu ẩn ----------
  const G = 64;
  function pattern(code) { const r = rng(hashSeed('pclip-mark:' + code)), p = new Float32Array(G * G); for (let i = 0; i < p.length; i++) p[i] = r() < .5 ? -1 : 1; return p; }
  function embed(cv, code, amp = 3) { // cộng một lớp sáng tối rất nhẹ; chỗ nhiều chi tiết thì đậm hơn chút vì mắt khó thấy
    const w = cv.width, h = cv.height, p = pattern(code), x = cv.getContext('2d'), im = x.getImageData(0, 0, w, h), d = im.data;
    const cw = w / G, ch = h / G, gain = new Float32Array(G * G); for (let b = 0; b < G; b++) for (let a = 0; a < G; a++) { let s1 = 0, s2 = 0, n = 0; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const q = (Math.min(h - 1, Math.floor((b + (j + .5) / 6) * ch)) * w + Math.min(w - 1, Math.floor((a + (i + .5) / 6) * cw))) * 4, v = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11; s1 += v; s2 += v * v; n++; } gain[b * G + a] = amp + Math.min(4, Math.sqrt(Math.max(0, s2 / n - (s1 / n) ** 2)) * .12); }
    const gx = new Int16Array(w), fx = new Float32Array(w); for (let i = 0; i < w; i++) { const u = (i + .5) / w * G - .5; gx[i] = Math.floor(u); fx[i] = u - gx[i]; }
    const cl = v => Math.min(G - 1, Math.max(0, v)), at = (a, b) => { const q = cl(b) * G + cl(a); return p[q] * gain[q]; };
    for (let j = 0; j < h; j++) { const v = (j + .5) / h * G - .5, y0 = Math.floor(v), fy = v - y0; for (let i = 0; i < w; i++) { const a = gx[i], f = fx[i], q = (j * w + i) * 4, m = (d[q] + d[q + 1] + d[q + 2]) / 3; let o = (at(a, y0) * (1 - f) + at(a + 1, y0) * f) * (1 - fy) + (at(a, y0 + 1) * (1 - f) + at(a + 1, y0 + 1) * f) * fy; if (m > 250) o -= amp * .8; else if (m < 5) o += amp * .8; d[q] += o; d[q + 1] += o; d[q + 2] += o; } }
    x.putImageData(im, 0, 0); return cv;
  }
  // Tra dấu: thử nhiều tỉ lệ thu phóng, với mỗi tỉ lệ dò mọi vị trí cắt cùng lúc bằng biến đổi Fourier
  const M = 128, COS = new Float64Array(M / 2).map((_, i) => Math.cos(2 * Math.PI * i / M)), SIN = new Float64Array(M / 2).map((_, i) => Math.sin(2 * Math.PI * i / M)), REV = new Uint8Array(M).map((_, i) => { let r = 0; for (let b = 0; b < 7; b++) r |= ((i >> b) & 1) << (6 - b); return r; });
  function fft1(re, im, o, st, inv) { for (let i = 0; i < M; i++) { const j = REV[i]; if (j > i) { const a = o + i * st, b = o + j * st; let t = re[a]; re[a] = re[b]; re[b] = t; t = im[a]; im[a] = im[b]; im[b] = t; } } for (let n = 2; n <= M; n <<= 1) { const hf = n >> 1, sp = M / n; for (let i = 0; i < M; i += n) for (let k = 0; k < hf; k++) { const c = COS[k * sp], s = inv ? SIN[k * sp] : -SIN[k * sp], a = o + (i + k) * st, b = a + hf * st, tr = re[b] * c - im[b] * s, ti = re[b] * s + im[b] * c; re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti; } } }
  function fft2(re, im, inv) { for (let y = 0; y < M; y++) fft1(re, im, y * M, 1, inv); for (let x = 0; x < M; x++) fft1(re, im, x, M, inv); }
  function white(a, nx, ny) { // bỏ nội dung ảnh, giữ lại dao động nhỏ; chỗ nhiều chi tiết bị giảm trọng số
    const box = (v, R) => { const I = new Float64Array((nx + 1) * (ny + 1)), o = new Float64Array(nx * ny); for (let y = 0; y < ny; y++) { let r = 0; for (let x = 0; x < nx; x++) { r += v[y * nx + x]; I[(y + 1) * (nx + 1) + x + 1] = I[y * (nx + 1) + x + 1] + r; } } for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const x0 = Math.max(0, x - R), x1 = Math.min(nx, x + R + 1), y0 = Math.max(0, y - R), y1 = Math.min(ny, y + R + 1); o[y * nx + x] = (I[y1 * (nx + 1) + x1] - I[y0 * (nx + 1) + x1] - I[y1 * (nx + 1) + x0] + I[y0 * (nx + 1) + x0]) / ((x1 - x0) * (y1 - y0)); } return o; };
    const m = box(a, 4), c = a.map((v, i) => v - m[i]), e = box(c.map(v => v * v), 2); return c.map((v, i) => v / (e[i] + 6));
  }
  function patFft(code) { const p = pattern(code), a = new Float64Array(M * M), cl = v => Math.min(G - 1, Math.max(0, v)); for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { const u = (x + .5) / 2 - .5, v = (y + .5) / 2 - .5, x0 = Math.floor(u), y0 = Math.floor(v), f = u - x0, g = v - y0; a[y * M + x] = (p[cl(y0) * G + cl(x0)] * (1 - f) + p[cl(y0) * G + cl(x0 + 1)] * f) * (1 - g) + (p[cl(y0 + 1) * G + cl(x0)] * (1 - f) + p[cl(y0 + 1) * G + cl(x0 + 1)] * f) * g; } const re = Float64Array.from(white(a, M, M)), im = new Float64Array(M * M); fft2(re, im, false); return { re, im }; }
  const sent = () => vaultHidden.filter(x => x.kind === 'sent').sort((a, b) => b.ts - a.ts);
  function trimBox(cv) { // bỏ viền một màu quanh ảnh (chụp màn hình, ảnh bị chèn nền)
    const k = Math.min(1, 500 / Math.max(cv.width, cv.height)), w = Math.max(1, Math.round(cv.width * k)), h = Math.max(1, Math.round(cv.height * k)), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(cv, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data;
    const flat = (at, n) => { let s1 = 0, s2 = 0; for (let i = 0; i < n; i++) { const q = at(i) * 4, v = d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11; s1 += v; s2 += v * v; } return s2 / n - (s1 / n) ** 2 < 30; };
    let t = 0, b = h, l = 0, r = w;
    while (t < b - 40 && flat(i => t * w + i, w)) t++; while (b > t + 40 && flat(i => (b - 1) * w + i, w)) b--;
    while (l < r - 40 && flat(i => (t + i) * w + l, b - t)) l++; while (r > l + 40 && flat(i => (t + i) * w + r - 1, b - t)) r--;
    if (t + (h - b) + l + (w - r) < 4) return null;
    const o = document.createElement('canvas'); o.width = Math.round((r - l) / k); o.height = Math.round((b - t) / k); o.getContext('2d').drawImage(cv, Math.round(l / k), Math.round(t / k), o.width, o.height, 0, 0, o.width, o.height); return o;
  }
  async function trace(cv) { // dò lần lượt: cách thường, cách lọc bỏ nét chữ, rồi bỏ viền; dừng khi đã khớp rõ
    let best = null; const keep = r => { if (r && (!best || r.z > best.z)) best = r; return best && best.z > 8; };
    if (keep(await scan(cv, false)) || keep(await scan(cv, true))) return best;
    const t = trimBox(cv); if (t && !keep(await scan(t, false))) keep(await scan(t, true));
    return best;
  }
  async function scan(cv, clean) {
    const kk = Math.min(1, 1100 / Math.max(cv.width, cv.height)), W = Math.round(cv.width * kk), Hh = Math.round(cv.height * kk), c = document.createElement('canvas'); c.width = W; c.height = Hh; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, W, Hh); const d = x.getImageData(0, 0, W, Hh).data, I = new Float64Array((W + 1) * (Hh + 1));
    for (let y = 0; y < Hh; y++) { let r = 0; for (let i = 0; i < W; i++) { const q = (y * W + i) * 4; r += d[q] * .3 + d[q + 1] * .59 + d[q + 2] * .11; I[(y + 1) * (W + 1) + i + 1] = I[y * (W + 1) + i + 1] + r; } }
    const lum = clean ? new Uint8Array(W * Hh) : null; if (lum) for (let i = 0; i < lum.length; i++) lum[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    const buf = new Uint8Array(4096);
    const cell = (x0, y0, x1, y1) => { // trung bình phần nền của ô: nét chữ lệch xa giá trị giữa thì bỏ ra
      const a = Math.min(W - 1, Math.round(x0)), b = Math.max(a + 1, Math.min(W, Math.round(x1))), c = Math.min(Hh - 1, Math.round(y0)), e = Math.max(c + 1, Math.min(Hh, Math.round(y1))); let n = 0;
      for (let y = c; y < e && n < 4096; y++) for (let i = a; i < b && n < 4096; i++) buf[n++] = lum[y * W + i];
      const v = buf.subarray(0, n).sort(), mid = v[n >> 1]; let s = 0, m = 0; for (let i = 0; i < n; i++) if (Math.abs(v[i] - mid) <= 14) { s += v[i]; m++; } return s / m;
    };
    const area = (u, v) => { const a = Math.min(W, u), b = Math.min(Hh, v), i = Math.min(W - 1, Math.floor(a)), j = Math.min(Hh - 1, Math.floor(b)), f = a - i, g = b - j, s = W + 1; return (I[j * s + i] * (1 - f) + I[j * s + i + 1] * f) * (1 - g) + (I[(j + 1) * s + i] * (1 - f) + I[(j + 1) * s + i + 1] * f) * g; };
    const list = sent().filter(e => !e.nomark).slice(0, 80).map(e => ({ e, F: patFft(e.code), r: (e.w || W) / (e.h || Hh) })), groups = new Map(); list.forEach(o => { const g = o.r.toFixed(3); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(o); });
    let best = null, t0 = performance.now();
    const test = async (cx, cy, L) => { // cx, cy: cỡ nửa ô tính theo điểm ảnh
      const nx = Math.min(M, Math.floor(W / cx + .02)), ny = Math.min(M, Math.floor(Hh / cy + .02)); if (nx < 24 || ny < 24) return; const a = new Float64Array(nx * ny); for (let y = 0; y < ny; y++) for (let i = 0; i < nx; i++) a[y * nx + i] = clean ? cell(i * cx, y * cy, (i + 1) * cx, (y + 1) * cy) : (area((i + 1) * cx, (y + 1) * cy) - area(i * cx, (y + 1) * cy) - area((i + 1) * cx, y * cy) + area(i * cx, y * cy)) / (cx * cy);
      const w = white(a, nx, ny), re = new Float64Array(M * M), im = new Float64Array(M * M); for (let y = 0; y < ny; y++) for (let i = 0; i < nx; i++) re[y * M + i] = w[y * nx + i]; fft2(re, im, false);
      for (const o of L) { const r = new Float64Array(M * M), m = new Float64Array(M * M); for (let i = 0; i < r.length; i++) { r[i] = o.F.re[i] * re[i] + o.F.im[i] * im[i]; m[i] = o.F.im[i] * re[i] - o.F.re[i] * im[i]; } fft2(r, m, true); let ss = 0; for (let i = 0; i < r.length; i++) ss += r[i] * r[i]; const sd = Math.sqrt(ss / r.length) || 1; for (let y = 0; y <= Math.min(M - ny + 1, M - 1); y++) for (let i = 0; i <= Math.min(M - nx + 1, M - 1); i++) { const z = r[y * M + i] / sd; if (!best || z > best.z) best = { e: o.e, z }; } }
      if (performance.now() - t0 > 60) { await new Promise(r => setTimeout(r)); t0 = performance.now(); }
    };
    for (const L of groups.values()) await test(W / M, Hh / M, L); if (best && best.z > 12) return best; // ảnh còn nguyên khung
    for (const L of groups.values()) { const r = L[0].r, k0 = Math.max(W, Hh * r) / M; for (let k = k0; k < k0 / .4; k *= 1.011) { await test(k, k / r, L); if (best.z > 12) return best; } } // ảnh bị cắt
    return best;
  }
  const newCode = () => { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(6)); return 'PC-' + Array.from(r, b => a[b % a.length]).join(''); };
  function stampName(cv, to, code) {
    const x = cv.getContext('2d'), w = cv.width, h = cv.height, fs = Math.max(13, Math.round(Math.min(w, h) * .032)), t = `Bản gửi ${to}, ${today()}, ${code}`; x.save(); x.translate(w / 2, h / 2); x.rotate(-.42); x.font = `600 ${fs}px "Be Vietnam Pro", Arial, sans-serif`; x.textAlign = 'center'; x.lineWidth = 2; const L = Math.hypot(w, h), tw = x.measureText(t).width + fs * 3;
    for (let y = -L / 2, k = 0; y < L / 2; y += fs * 5, k++) for (let u = -L / 2 - (k % 2) * tw / 2; u < L / 2 + tw; u += tw) { x.globalAlpha = .13; x.fillStyle = '#000'; x.fillText(t, u, y); x.globalAlpha = .16; x.fillStyle = '#fff'; x.fillText(t, u + 1, y + 1); } x.restore(); return cv;
  }
  const blobOf = (cv, q = .94) => new Promise(r => cv.toBlob(r, 'image/jpeg', q)), save = (b, n) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); };
  const slug = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'ban';
  async function makeCopies(names, visible) {
    const base = buildFinalComposedCanvas(), files = [], file = (studioState.meta || {}).name || 'Ảnh';
    for (const to of names) { const code = newCode(), c = document.createElement('canvas'); c.width = base.width; c.height = base.height; c.getContext('2d').drawImage(base, 0, 0); if (visible) stampName(c, to, code); embed(c, code); files.push({ name: `${slug(file.replace(/\.[^.]+$/, ''))}_${slug(to)}_${code}.jpg`, blob: await blobOf(c) }); vaultHidden.push({ id: 'sent-' + code, kind: 'sent', code, to, file, w: c.width, h: c.height, ts: Date.now() }); }
    await persistVaultToStorage();
    if (files.length === 1 || !window.JSZip) for (const f of files) save(f.blob, f.name); else { const z = new JSZip(); files.forEach(f => z.file(f.name, f.blob)); save(await z.generateAsync({ type: 'blob' }), `ban-rieng-${files.length}-nguoi.zip`); }
    const outs = await histSaveFiles(files.map(f => ({ blob: f.blob, name: f.name, label: f.name }))); const dt = await studioHistoryDetail('jpg', { outputs: outs }); addHistoryRecord('Bản riêng', `${files.length} bản cho ${names.slice(0, 3).join(', ')}`, activeRegs().length, dt); return files.length;
  }
  async function copiesFlow() { return PXG.open();
    if (!await reviewBeforeExport(false)) return;
    openCustomModal({ title: 'Tạo bản riêng cho từng người', body: 'Mỗi người nhận một bản có dấu khác nhau. Nếu ảnh bị phát tán, bạn tra được nó từ bản nào ở Két, mục Ai làm lộ.', extraHtml: `<label class="lbl" for="cp-names">Người nhận, mỗi dòng một tên</label><textarea id="cp-names" rows="4" class="pf-in" placeholder="Chị Lan chủ trọ&#10;Công ty Minh Phát"></textarea><label class="check"><input id="cp-vis" type="checkbox" checked>In chìm tên người nhận lên ảnh (nên bật để họ biết ảnh có dấu)</label><p id="cp-err" class="auth-err hidden"></p>`, confirmText: 'Tạo và tải về', onConfirm: async () => {
      const names = gE('cp-names').value.split('\n').map(t => t.trim().slice(0, 40)).filter(Boolean).slice(0, 20); if (!names.length) { showToast('Hãy nhập ít nhất một tên người nhận.', 'warn'); return; }
      showToast('Đang tạo bản riêng.', 'info'); try { const n = await makeCopies(names, gE('cp-vis').checked); showToast(`Đã tạo ${n} bản. Danh sách nằm trong Két, mục Ai làm lộ.`, 'success'); } catch (e) { console.error(e); showToast('Chưa tạo được: ' + e.message, 'error'); } } });
  }
  function renderSent() { const el = gE('sent-list'), l = sent(); el.innerHTML = l.length ? `<ul class="sent">${l.map(e => `<li><div><b>${escapeHtml(e.to)}</b><small>${escapeHtml(e.file)}, ${new Date(e.ts).toLocaleDateString('vi-VN')}</small></div><code>${e.code}</code><button class="icon-b" data-h-click="delSent" data-a="${hA([e.id])}" aria-label="Xóa">${svgIcon('x')}</button></li>`).join('')}</ul>` : '<p class="hint empty">Chưa có bản nào. Che một ảnh, bấm Gửi cho người cụ thể là app tự ghi vào đây.</p>'; }
  async function traceFile(file) {
    const out = gE('trace-out'), bad = await checkFile(file); if (bad) { out.innerHTML = `<p class="note note-bad">${escapeHtml(bad)}</p>`; return; } if (!sent().length) { out.innerHTML = '<p class="note note-warn">Két chưa có bản nào để so.</p>'; return; }
    out.innerHTML = '<p class="hint busy">Đang tìm dấu ẩn, ảnh bị cắt thì có thể mất một lúc</p>'; await new Promise(r => setTimeout(r, 30)); const b = await createImageBitmap(file), c = document.createElement('canvas'), k = Math.min(1, 2200 / Math.max(b.width, b.height)); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); b.close(); const r = await trace(c);
    out.innerHTML = r && r.z > 8 ? `<div class="note note-bad"><b>Ảnh này từ bản gửi ${escapeHtml(r.e.to)}</b><p>${escapeHtml(r.e.file)}, tạo ngày ${new Date(r.e.ts).toLocaleDateString('vi-VN')}, mã ${r.e.code}. Dấu khớp rất rõ.</p></div>` : r && r.z > 6.3 ? `<div class="note note-warn"><b>Có thể từ bản gửi ${escapeHtml(r.e.to)}</b><p>Dấu còn yếu, đừng vội kết luận. Thử tìm ảnh rõ hơn.</p></div>` : '<p class="note">Không tìm thấy dấu của bản nào. Ảnh có thể đã bị cắt, chụp lại, hoặc không phải do bạn gửi.</p>';
  }
  // ---------- 6. Khung mẫu giấy tờ ----------
  const TPL = {
    cccd1: ['CCCD mặt trước', [['cccd', .37, .36, .46, .1], ['name', .33, .5, .5, .1], ['dob', .52, .59, .3, .07], ['address', .33, .72, .64, .08], ['address', .33, .81, .64, .15], ['face', .02, .36, .28, .52], ['qr', .76, .04, .2, .3]]],
    cccd2: ['CCCD mặt sau', [['cccd', .02, .62, .96, .35], ['other', .6, .08, .36, .5], ['name', .1, .42, .4, .18]]],
    gplx: ['Bằng lái xe', [['face', .03, .28, .25, .5], ['cccd', .36, .24, .5, .1], ['name', .3, .35, .62, .1], ['dob', .3, .45, .5, .08], ['address', .3, .6, .66, .14]]],
    hochieu: ['Hộ chiếu', [['face', .04, .16, .28, .55], ['passport', .68, .06, .29, .12], ['name', .34, .2, .6, .12], ['dob', .34, .42, .4, .1], ['cccd', .34, .54, .5, .1], ['passport', .02, .78, .96, .2]]],
    the: ['Thẻ ngân hàng', [['bank', .05, .47, .88, .15], ['cardsec', .3, .64, .45, .13], ['name', .05, .78, .6, .15]]]
  };
  function applyTpl(id) { const S = studioState, w = S.sourceCanvas.width, h = S.sourceCanvas.height; if (!st.user && !S.meta) return; pushStudioHistory(); TPL[id][1].forEach(([cat, x, y, a, b]) => S.regions.push({ id: 'tpl_' + Math.random().toString(36).slice(2, 9), cat, source: 'tpl', type: 'tpl', label: PII_CATALOG[cat].name, sample: '', x: x * w, y: y * h, w: a * w, h: b * h, custom: {} })); applyPurpose(); showToast('Đã đặt ô che theo mẫu. Kéo từng ô cho khớp giấy tờ của bạn.', 'info'); }
  // ---------- 7. Soi lừa đảo ----------
  const plain = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const OFFICIAL = ['vietcombank.com.vn', 'bidv.com.vn', 'techcombank.com', 'vpbank.com.vn', 'mbbank.com.vn', 'agribank.com.vn', 'vietinbank.vn', 'acb.com.vn', 'tpb.vn', 'sacombank.com.vn', 'sacombank.com', 'hdbank.com.vn', 'vib.com.vn', 'shb.com.vn', 'momo.vn', 'zalopay.vn', 'vnpay.vn', 'shopee.vn', 'lazada.vn', 'tiki.vn', 'ghn.vn', 'ghtk.vn', 'giaohangtietkiem.vn', 'vnpost.vn', 'viettelpost.vn', 'viettelpost.com.vn', 'spx.vn', 'evn.com.vn', 'viettel.vn', 'vinaphone.com.vn', 'mobifone.vn', 'facebook.com', 'zalo.me', 'google.com', 'apple.com', 'tiktok.com', 'youtube.com'];
  const BRANDS = ['vietcombank', 'vcb', 'bidv', 'techcombank', 'vpbank', 'mbbank', 'agribank', 'vietinbank', 'acb', 'tpbank', 'sacombank', 'hdbank', 'momo', 'zalopay', 'vnpay', 'shopee', 'lazada', 'tiki', 'ghtk', 'giaohang', 'vnpost', 'viettel', 'evn', 'dichvucong', 'vneid', 'baohiemxahoi', 'congan', 'facebook', 'apple', 'google'];
  const SCAM = [
    [4, /(cung cap|doc|gui|nhap|dien|cho|bao|xin|can|xac minh).{0,25}(otp|ma xac (thuc|nhan)|mat khau|ma pin|cvv)/, 'Đòi mã OTP, mật khẩu hoặc CVV', 'Ngân hàng, công an, người giao hàng không bao giờ cần những mã này.'],
    [4, /(cai|tai).{0,20}(ung dung|app|phan mem|file apk|\.apk|teamviewer|anydesk|ultraview)|\.apk\b/, 'Bảo cài ứng dụng lạ', 'Ứng dụng ngoài kho chính thức có thể điều khiển điện thoại và rút tiền.'],
    [3, /(cong an|vien kiem sat|toa an|canh sat|bo cong an).{0,80}(chuyen tien|rua tien|ma tuy|lenh bat|phong toa|dieu tra|lien quan|vu an)/, 'Tự xưng công an, tòa án để dọa', 'Cơ quan nhà nước không điều tra qua điện thoại và không yêu cầu chuyển tiền.'],
    [3, /tai khoan (an toan|tam giu)|chuyen.{0,15}(tien|khoan).{0,30}(de (xac minh|kiem tra|chung minh|mo khoa|nhan)|vao tai khoan)/, 'Yêu cầu chuyển tiền để xác minh hoặc nhận thưởng', 'Không ai cần bạn chuyển tiền trước để trả tiền cho bạn.'],
    [2, /(khoa|phong toa|tam ngung|dinh chi|vo hieu hoa|cat dien|cat sim|khoa sim|khoa thue bao).{0,40}(tai khoan|the|thue bao|sim|dich vu|24h|trong ngay|2 gio|gio toi)|(tai khoan|the|thue bao|sim).{0,40}(bi khoa|se bi khoa|bi phong toa|se bi (cat|huy|ngung))/, 'Dọa khóa tài khoản, cắt dịch vụ', 'Tạo sợ hãi để bạn làm theo mà không kịp nghĩ.'],
    [1, /(ngay lap tuc|ngay bay gio|gap|khan cap|trong (vong )?\d+ ?(h|gio|phut)|het han hom nay|chi con hom nay|nhanh tay)/, 'Thúc ép làm gấp', 'Việc thật luôn cho bạn thời gian gọi lại kiểm tra.'],
    [4, /viec nhe luong cao|(lam (them )?tai nha|cong tac vien|chot don|like (video|bai)|xem video|danh gia (san pham|khach san)).{0,80}(hoa hong|thu nhap|luong|\d{2,3} ?k|nghin|trieu|\/ngay)/, 'Việc nhẹ lương cao, làm nhiệm vụ online', 'Thường cho lãi vài lần đầu rồi bắt nạp tiền lớn.'],
    [2, /trung thuong|trung giai|qua tang tri an|nhan qua mien phi|ban (la|da) (khach hang )?may man|tang (iphone|xe)/, 'Báo trúng thưởng, tặng quà', 'Bạn không trúng thứ mình chưa từng tham gia.'],
    [4, /(dau tu|san|co phieu|tien ao|crypto|forex).{0,80}(cam ket|lai suat|loi nhuan|\d+ ?%|bao lo|khong rui ro|nhom kin)/, 'Mời đầu tư lãi cao, cam kết không lỗ', 'Không có khoản đầu tư nào vừa lãi cao vừa chắc chắn.'],
    [2, /(shipper|giao hang|buu dien|buu pham|don hang|kien hang).{0,100}(chuyen khoan|dong phi|phi ship|phi hai quan|cap nhat dia chi|bam (vao )?(link|duong dan)|khong giao duoc)/, 'Giả giao hàng để đòi tiền hoặc bấm link', 'Mở ứng dụng mua hàng kiểm tra đơn, đừng chuyển khoản khi chưa nhận hàng.'],
    [2, /chuyen nham|(?<![a-z])hoan (?:tien|phi)|nhan lai tien/, 'Chuyện chuyển nhầm, hoàn tiền', 'Hãy tự mở ứng dụng ngân hàng xem số dư, đừng bấm link trong tin.'],
    [3, /(vay|muon|chuyen giup).{0,30}(gap|tien|trieu).{0,40}(mai tra|toi tra|chieu tra|so tai khoan|stk)/, 'Người quen nhờ chuyển tiền gấp', 'Tài khoản có thể đã bị chiếm. Gọi video hoặc gọi số cũ để xác nhận.'],
    [2, /(vay|khoan vay|giai ngan).{0,60}(khong the chap|khong can|cccd|duyet nhanh|5 phut|online|phi (ho so|bao hiem))/, 'Vay tiền online dễ dãi', 'Thường thu phí trước rồi biến mất, hoặc lãi cắt cổ.'],
    [2, /(?:dung|khong|cam)[^,.!?]{0,8} (?:noi|ke|cho|bao)[^,.!?]{0,14} (?:ai|gia dinh|nguoi khac|bo me|ngan hang)(?![a-z])|giu bi mat/, 'Bảo bạn giữ bí mật', 'Kẻ gian sợ người thân nhận ra và ngăn bạn lại.'],
    [2, /(vneid|dinh danh dien tu|cap nhat (thong tin|cccd|sinh trac)|dong bo du lieu|bhxh|hoan thue).{0,80}(link|bam|truy cap|cai|tai|lien he|zalo)/, 'Giả cơ quan nhà nước, bắt cập nhật qua link', 'Chỉ dùng ứng dụng VNeID chính thức hoặc đến tận nơi.'],
    [2, /bam phim (so )?\d|gap (nhan vien|tong dai vien)|chuan hoa thong tin/, 'Bảo bấm phím gặp nhân viên', 'Nhà mạng, ngân hàng thật không gọi tự động rồi bắt bấm phím như vậy.'],
    [1, /ket ban zalo|lien he zalo|nhan tin (qua )?telegram|nhom telegram|vao nhom/, 'Kéo sang Zalo, Telegram', 'Rời nền tảng chính thức thì khó tố cáo và đòi lại tiền.']
  ];
  const TLD = /\.(top|xyz|vip|cc|icu|club|online|site|shop|live|info|pw|buzz|click|link|cfd|sbs|lol|life|win|bond)$/, SHORT = /^(bit\.ly|tinyurl\.com|cutt\.ly|t\.ly|rb\.gy|is\.gd|shorturl\.at|s\.id|goo\.su|by\.com\.vn|url\.vn|bom\.so|me-qr\.com)$/;
  function hosts(t) { const o = new Set(); (t.match(/(?:https?:\/\/)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s]*)?/gi) || []).forEach(u => { const h = u.replace(/^https?:\/\//i, '').split(/[/?#:]/)[0].toLowerCase(); if (!/\.(jpg|png|pdf|docx?|apk|exe|zip)$/.test(h) && !/@/.test(u)) o.add(h); }); (t.match(/https?:\/\/\d{1,3}(?:\.\d{1,3}){3}/g) || []).forEach(u => o.add(u.replace(/^https?:\/\//, ''))); return [...o]; }
  const isOfficial = h => OFFICIAL.some(d => h === d || h.endsWith('.' + d)) || h === 'gov.vn' || h.endsWith('.gov.vn');
  function scam(text) { return window.PXS ? PXS.scan(text, scamBase) : scamBase(text); }
  function scamBase(text) {
    const p = plain(text), signs = [], links = []; let s = 0;
    const q = p.replace(/(khong|dung|tuyet doi|chua) ?(bao gio |duoc |nen )?(chia se|cung cap|tiet lo|doc|gui|dua|noi)[^.!?\n]{0,60}/g, ' ');
    SCAM.forEach(([w, re, t, d], i) => { if (re.test(i ? p : q)) { s += w; signs.push({ w, t, d }); } });
    hosts(text).forEach(h => { let bad = ''; const flat = h.replace(/[^a-z0-9]/g, '').replace(/0/g, 'o').replace(/1/g, 'l'); if (isOfficial(h)) links.push({ h, ok: true, d: 'Đúng tên miền chính thức. Vẫn nên tự gõ địa chỉ thay vì bấm.' }); else { if (BRANDS.some(b => b.length > 3 ? flat.includes(b.replace(/1/g, 'l')) : h.split(/[.-]/).includes(b))) { bad = 'Mượn tên thương hiệu nhưng không phải tên miền chính thức.'; s += 5; } else if (/^\d+\./.test(h) || h.includes('xn--')) { bad = 'Địa chỉ dạng số hoặc ký tự giả, trang thật không dùng.'; s += 4; } else if (SHORT.test(h)) { bad = 'Link rút gọn che mất địa chỉ thật.'; s += 2; } else if (TLD.test(h)) { bad = 'Đuôi tên miền rẻ, hay dùng cho trang lừa đảo.'; s += 2; } links.push({ h, ok: false, bad: !!bad, d: bad || 'Chưa rõ. Đừng nhập mật khẩu hay mã OTP ở đây.' }); } });
    const lv = s >= 4 ? 3 : s >= 2 ? 2 : 1; return { s, lv, signs: signs.sort((a, b) => b.w - a.w), links };
  }
  const SCAM_SAMPLES = [['Giả ngân hàng', 'Vietcombank thông báo: Tài khoản của quý khách phát hiện đăng nhập lạ và sẽ bị khóa trong 24h. Vui lòng truy cập vietcombank-xacthuc.top để xác minh và nhập mã OTP.'], ['Việc nhẹ lương cao', 'Shop cần cộng tác viên like video tại nhà, hoa hồng 300-500k/ngày, không cần kinh nghiệm. Kết bạn Zalo để nhận nhiệm vụ ngay hôm nay!'], ['Tin bình thường', 'Chị ơi mai 3h chiều em qua lấy hàng nhé, nếu chị bận thì nhắn em trước.']];
  function renderScam(t) {
    const el = gE('scam-out'); if (!el) return; if (!t.trim()) { el.innerHTML = '<h2>Kết quả</h2><p class="hint empty">Chọn ảnh hoặc dán tin nhắn để soi.</p>'; return; } const r = scam(t);
    el.innerHTML = `<div class="verdict v${r.lv}"><b>${['', 'Chưa thấy dấu hiệu lừa đảo', 'Đáng ngờ, kiểm tra lại đã', 'Rất giống lừa đảo'][r.lv]}</b><p>${['', 'App chỉ soi theo mẫu đã biết, nên vẫn hãy cẩn thận nếu có người đòi tiền hoặc mã.', 'Đừng bấm link hay chuyển tiền trước khi gọi lại số chính thức.', 'Đừng bấm link, đừng cung cấp mã, đừng chuyển tiền.'][r.lv]}</p></div>
      ${r.signs.length ? `<h3>Dấu hiệu</h3><ul class="signs">${r.signs.map(x => `<li><b>${x.t}</b><small>${x.d}</small></li>`).join('')}</ul>` : ''}${r.links.length ? `<h3>Link trong tin</h3><ul class="signs">${r.links.map(l => `<li class="${l.ok ? 'good' : l.bad ? 'bad' : ''}"><b class="break">${escapeHtml(l.h)}</b><small>${l.d}</small></li>`).join('')}</ul>` : ''}
      ${r.lv > 1 ? '<h3>Nên làm gì</h3><ul class="plainlist"><li>Gọi số in trên thẻ ngân hàng hoặc trang chính thức, không gọi số trong tin.</li><li>Lỡ cung cấp mã hoặc chuyển tiền: gọi ngân hàng khóa tài khoản ngay, rồi báo công an nơi gần nhất.</li><li>Báo số lừa đảo: gọi 156 hoặc nhắn tới 5656, miễn phí.</li></ul>' : ''}`;
  }
  return { PURPOSES: PURPOSES2, byId, st, sniff, checkFile, openImage, applyPurpose, lens, lensNow, lensHtml, cats, attack, attackInto, copiesFlow, makeCopies, renderSent, traceFile, trace, embed, sent, TPL, applyTpl, scam, renderScam, SCAM_SAMPLES, plain, hosts, today, stampName, blobOf, save, slug, newCode };
})();
window.PCF = PCF;
