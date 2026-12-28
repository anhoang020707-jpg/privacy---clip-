// Privex: Chụp kín, Mật khẩu, Đang có người gọi, chạm vào chữ để che. Tất cả chạy trên máy.
const PXT = (() => {
  const S = () => studioState, esc = t => escapeHtml(String(t));

  // ================= 1. ĐANG CÓ NGƯỜI GỌI =================
  const WHO = {
    ca: ['Công an, tòa án', 'Công an thật gửi giấy mời hoặc gặp trực tiếp. Họ không lấy lời khai, không đòi tiền qua điện thoại.'],
    nh: ['Ngân hàng, ví điện tử', 'Ngân hàng thật không bao giờ hỏi mã OTP hay mật khẩu, kể cả khi họ gọi trước cho bạn.'],
    nn: ['Thuế, bảo hiểm, phường xã', 'Việc này chỉ làm tại trụ sở hoặc trong ứng dụng VNeID, VssID, không làm qua Zalo hay ứng dụng lạ.'],
    dn: ['Điện lực, nhà mạng', 'Tự mở ứng dụng của điện lực hoặc nhà mạng để xem có nợ thật không.'],
    ship: ['Người giao hàng', 'Mở ứng dụng mua hàng xem có đơn thật không. Chỉ trả tiền khi đã cầm hàng.'],
    than: ['Người thân, bạn bè', 'Giọng nói và cả hình ảnh đều làm giả được. Chỉ tin khi bạn tự gọi lại số cũ.'],
    tr: ['Trường học, bệnh viện', 'Gọi cho thầy cô chủ nhiệm, hoặc tổng đài của bệnh viện mà bạn tự tra được.'],
    qua: ['Báo trúng thưởng, tặng quà', 'Quà thật không bắt bạn trả tiền hay đọc mã trước.'],
    viec: ['Việc làm, vay tiền, đầu tư', 'Cứ phải nộp tiền trước là lừa đảo, dù lần đầu họ có trả lãi thật.'],
    la: ['Không rõ là ai', 'Bạn không có nghĩa vụ phải nghe tiếp. Cúp máy là quyền của bạn.']
  };
  const ASK = {
    tien: ['Chuyển tiền', 3, 'Tôi không chuyển tiền qua điện thoại. Tôi sẽ tự gọi lại số chính thức.', 'tien'],
    otp: ['Đọc mã OTP, mật khẩu', 5, 'Tôi không đọc mã cho bất kỳ ai. Tôi cúp máy đây.', 'otp'],
    app: ['Cài ứng dụng, bấm link', 5, 'Tôi không cài gì và không bấm link nào cả. Tôi cúp máy đây.', 'app'],
    kin: ['Giữ bí mật, không cho cúp máy', 5, 'Tôi cúp máy và nói chuyện với gia đình tôi trước.', ''],
    gt: ['Gửi CCCD, quay khuôn mặt', 4, 'Tôi không gửi giấy tờ. Cần gì tôi mang bản gốc tới tận nơi.', 'cccd'],
    zalo: ['Kết bạn Zalo, gọi video', 2, 'Tôi không kết bạn. Có việc thì gửi giấy tờ về địa chỉ nhà tôi.', ''],
    gap: ['Phải làm ngay, dọa dẫm', 2, 'Việc thật thì chờ được. Tôi sẽ kiểm tra rồi gọi lại.', ''],
    hoi: ['Hỏi thông tin của bạn', 2, 'Anh chị gọi cho tôi thì phải biết rồi. Tôi không cung cấp qua điện thoại.', '']
  };
  const call = { who: '', ask: new Set() };
  function judge(who, ask) {
    const a = [...ask], s = a.reduce((n, k) => n + ASK[k][1], 0), hard = a.some(k => ASK[k][1] >= 4) || s >= 5 || (['ca', 'nn', 'qua', 'viec'].includes(who) && a.some(k => ['tien', 'zalo'].includes(k)));
    if (hard) return { lv: 3, t: 'Cúp máy ngay', d: who === 'than' ? 'Dù giọng rất giống. Cúp máy rồi tự gọi vào số cũ của người đó.' : 'Đây là kiểu lừa đảo rất phổ biến. Không cần giải thích hay xin lỗi.' };
    if (who === 'than' && ask.has('tien')) return { lv: 3, t: 'Dừng lại, gọi lại số cũ', d: 'Cúp máy, tự bấm số bạn vẫn lưu của người đó. Hỏi một chuyện chỉ hai người biết.' };
    if (who === 'ship' && ask.has('tien')) return { lv: 3, t: 'Đừng chuyển khi chưa cầm hàng', d: 'Nhờ người nhà nhận giúp, hoặc hẹn giao lại lúc bạn ở nhà.' };
    if (s >= 2) return { lv: 2, t: 'Cẩn thận, cúp máy rồi tự gọi lại', d: 'Tự tìm số chính thức. Đừng gọi lại số vừa gọi cho bạn.' };
    return { lv: 1, t: 'Chưa thấy dấu hiệu lừa đảo', d: 'Nghe tiếp cũng được, nhưng đừng đọc mã, đừng chuyển tiền và đừng cài gì.' };
  }
  function renderCall() {
    const box = gE('call-box'); if (!box) return; const pick = (o, on, h) => Object.entries(o).map(([k, v]) => `<button type="button" class="cpick" aria-pressed="${on(k)}" data-h-click="${h}" data-a="${hA([k])}">${v[0]}</button>`).join('');
    const j = call.who || call.ask.size ? judge(call.who, call.ask) : null, a = [...call.ask].sort((x, y) => ASK[y][1] - ASK[x][1]), hurt = a.map(k => ASK[k][3]).find(Boolean) || 'tien';
    box.innerHTML = `<div class="panel form"><h2>Họ nói họ là ai?</h2><div class="cgrid">${pick(WHO, k => k === call.who, 'callWho')}</div><h2>Họ đòi bạn làm gì?</h2><div class="cgrid">${pick(ASK, k => call.ask.has(k), 'callAsk')}</div></div>
      <div class="call-side"><div class="call-out v${j ? j.lv : 0}" id="call-out" aria-live="assertive">${j ? `<b class="big">${j.t}</b><p>${j.d}</p>${a.length ? `<div class="sayit"><small>Nói lại đúng câu này</small><q>${ASK[a[0]][2]}</q></div>` : ''}` : '<b class="big">Bật loa ngoài, rồi bấm theo những gì bạn nghe thấy</b><p>Privex không nghe cuộc gọi và không biết ai đang gọi. Mục này dùng được cả khi mất mạng.</p>'}</div>${j ? `<div class="panel call-more"><p class="only-m">${j.d}</p>${call.who ? `<p><b>Nên biết:</b> ${WHO[call.who][1]}</p>` : ''}<div class="row"><button type="button" class="btn btn-main" data-h-click="callDone">Tôi đã cúp máy</button>${j.lv > 1 ? `<button type="button" class="btn" data-h-click="callHurt" data-a="${hA([hurt])}">Tôi lỡ làm theo rồi</button>` : ''}</div></div>` : ''}</div>`;
    mucMood(j ? (j.lv > 2 ? 'alert' : j.lv > 1 ? 'think' : 'safe') : 'listen');
  }

  // ================= 2. MẬT KHẨU =================
  const WORDS = 'an bao bap bay beo bien binh bong buom cam canh cao cat cau cay chanh chao chay chim cho chuoi chuong coi com cong cua cuoi dan dao dat dau den deo dep dieu doi don dong dua duong gach gao gau ghe gio giay goi gom gung hai hanh hat hau heo hoa hong hop hue huong keo khe khoai khoi kim kinh la lac lan lanh lau lem len lieu long lua luoi lung luoc mai man mang mat may men mep mia mieng mit moc moi mong mua muoi muop muong nai nam nang nau nen ngan ngo ngoc ngoi ngon ngot ngu nhan nhay nhim nho nhung no non nong nui nuoc nuong oi on ong ot phao phim pho phong qua quat quay que quyt ran rau reo rung ruou sach san sao sau sen soi son song sua sung suoi tam tan tao tau tay the thang thap thi thia thit tho thong thu thuyen tim tinh tia toi tom trai trang tranh trau tre treo tro trong tron tru trung tu tua tuoi tuyet uom vai vang ve vi vit vo voi vong vua vuon xanh xe xep xoai xoi xua yen banh bun chien chum co dam den dia dinh doc duoi gac ga giua ho hoc kem khan khoe kien lat lien linh lop luon me mo mun nang net nghe ngua nhan nhat nhe nhu noi nuoi pha phan phuong quan quen reu ro ron sang say som tac ta tai tap thay them thoi tiec tin toc to tram tuong tuong ut vach van vat ven vui vun xa xay xinh xuan xuong'.split(' ');
  const W = [...new Set(WORDS)], rnd = n => { const u = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n; do crypto.getRandomValues(u); while (u[0] >= lim); return u[0] % n; };
  const gen = { kind: 'cau', val: '' };
  function make(kind = gen.kind) {
    if (kind === 'cau') { const w = Array.from({ length: 6 }, () => W[rnd(W.length)]); const k = rnd(6); w[k] = w[k][0].toUpperCase() + w[k].slice(1); return w.join('-') + '-' + (10 + rnd(90)); }
    const A = 'abcdefghijkmnpqrstuvwxyz', B = 'ABCDEFGHJKLMNPQRSTUVWXYZ', D = '23456789', X = '!@#$%&*?+=', all = A + B + D + X; for (; ;) { const s = Array.from({ length: 16 }, () => all[rnd(all.length)]).join(''); if ([A, B, D, X].every(z => [...s].some(c => z.includes(c)))) return s; }
  }
  async function leaked(pw) { // chỉ gửi 5 ký tự đầu của mã băm. Trả về số lần lộ, hoặc null khi chưa tra được
    try {
      const h = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(pw))), b => b.toString(16).padStart(2, '0')).join('').toUpperCase(), ac = new AbortController(), tm = setTimeout(() => ac.abort(), 7000);
      const r = await fetch('https://api.pwnedpasswords.com/range/' + h.slice(0, 5), { signal: ac.signal, headers: { 'Add-Padding': 'true' }, referrerPolicy: 'no-referrer' }); clearTimeout(tm); if (!r.ok) return null;
      const l = (await r.text()).split('\n').find(x => x.startsWith(h.slice(5))); return l ? +l.split(':')[1] || 0 : 0;
    } catch { return null; }
  }
  const SEQ = ['0123456789', '9876543210', 'abcdefghijklmnopqrstuvwxyz', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1q2w3e4r5t', 'qazwsxedc'];
  const COMMON = 'matkhau password iloveyou anhyeuem emyeuanh yeuem yeuanh vietnam hanoi saigon admin welcome facebook zalo gmail concho meocon tinhyeu giadinh maiyeu chocon khongbiet hoilamgi'.split(' ');
  function local(pw) { // xem điểm yếu ngay trên máy
    const out = [], p = PXR.low(pw), flat = p.replace(/[^a-z0-9]/g, ''), dg = pw.replace(/\D/g, '');
    for (const v of vaultItems) { const val = String(v.value || ''), vd = val.replace(/\D/g, ''), isN = vd.length >= 6 && vd.length >= val.replace(/[\s.\-+/]/g, '').length * .7; if (isN) { for (let n = Math.min(vd.length, dg.length); n >= 5; n--) if (Array.from({ length: vd.length - n + 1 }, (_, i) => vd.slice(i, i + n)).some(x => dg.includes(x))) { out.push([3, `Có ${n} số trùng với ${v.label.toLowerCase()} trong két của bạn. Kẻ xấu thử thông tin cá nhân đầu tiên.`]); break; } } else if (/^(?:họ tên|khác|biển số xe)$/i.test(v.label)) { const parts = PXR.low(val).split(/[^a-z0-9]+/).filter(x => x.length > 2), last = parts[parts.length - 1]; if (parts.length && (flat.includes(parts.join('')) || (last && flat.includes(last) && (parts.length < 2 || parts.filter(x => flat.includes(x)).length > 1 || /\d{2,}/.test(dg))))) out.push([3, `Có chứa ${v.label.toLowerCase()} trong két của bạn.`]); } }
    if (/(?:19[5-9]\d|20[0-3]\d)/.test(dg)) out.push([2, 'Có vẻ chứa năm sinh. Đây là thứ dễ đoán nhất.']);
    if (/(?:^|\D)(?:0[35789]\d{8})(?:\D|$)/.test(pw)) out.push([3, 'Có vẻ chứa số điện thoại.']);
    const sq = SEQ.find(q => { for (let i = 0; i + 4 <= q.length; i++) if (p.includes(q.slice(i, i + 4))) return true; return false; }); if (sq) out.push([2, 'Có dãy phím liền nhau như 1234 hoặc qwer.']);
    if (/(.)\1{2,}/.test(pw)) out.push([1, 'Có ký tự lặp nhiều lần liền nhau.']);
    const cm = COMMON.find(x => flat.includes(x)); if (cm) out.push([2, 'Có cụm từ rất nhiều người dùng.']);
    if (pw.length < 8) out.push([3, `Chỉ dài ${pw.length} ký tự, máy tính dò ra rất nhanh.`]); else if (pw.length < 12) out.push([1, `Dài ${pw.length} ký tự. Nên từ 12 trở lên.`]);
    if (/^\d+$/.test(pw)) out.push([3, 'Chỉ toàn số.']); else if (/^[a-z]+$/.test(pw) && pw.length < 16) out.push([1, 'Chỉ có chữ thường.']);
    return out.sort((a, b) => b[0] - a[0]);
  }
  let pwRun = 0, pwT = 0;
  async function check() {
    const i = gE('pw-in'), out = gE('pw-out'), pw = i.value, my = ++pwRun; clearTimeout(pwT); if (!pw) { out.innerHTML = ''; return null; }
    const weak = local(pw); out.innerHTML = '<p class="hint busy">Đang tra trong kho mật khẩu đã lộ</p>'; const n = await leaked(pw); if (my !== pwRun) return null; pwT = setTimeout(pwClear, 90000);
    const lv = n > 0 || weak.some(x => x[0] > 2) ? 3 : n === null || weak.some(x => x[0] > 0) ? 2 : 1, head = n > 0 ? 'Đổi mật khẩu này ngay' : weak.some(x => x[0] > 2) ? 'Quá dễ đoán, nên đổi' : weak.length ? 'Tạm được, có thể mạnh hơn' : n === null ? 'Chưa tra được trên kho đã lộ' : 'Mật khẩu này ổn';
    out.innerHTML = `<div class="verdict v${lv}"><b>${head}</b><p>${n > 0 ? `Đã xuất hiện ${n.toLocaleString('vi-VN')} lần trong các vụ lộ dữ liệu. Kẻ xấu có sẵn mật khẩu này trong danh sách để thử.` : n === null ? 'Không kết nối được kho tra cứu. Kết quả dưới đây chỉ dựa trên cách đặt mật khẩu.' : 'Chưa thấy trong các vụ lộ đã biết. Điều này không bảo đảm tuyệt đối.'}</p></div>${weak.length ? `<ul class="plainlist">${weak.map(x => `<li>${x[1]}</li>`).join('')}</ul>` : ''}<p class="hint">Đang dùng chung mật khẩu này ở nhiều nơi thì vẫn nên đổi, mỗi nơi một mật khẩu.</p>`;
    mucMood(lv > 2 ? 'alert' : lv > 1 ? 'think' : 'safe'); return { n, weak, lv };
  }
  function pwClear() { pwRun++; clearTimeout(pwT); const i = gE('pw-in'); if (i) { i.value = ''; i.type = 'password'; gE('pw-out').innerHTML = ''; } }
  const PLACES = [
    ['gmail', 'Gmail, Google', 'Quan trọng nhất, vì mọi nơi khác đều gửi mã về đây.', 'https://myaccount.google.com/security'],
    ['bank', 'Ngân hàng, ví điện tử', 'Đổi trong ứng dụng ngân hàng, mục Cài đặt hoặc Bảo mật.', ''],
    ['fb', 'Facebook, Instagram', 'Mục Mật khẩu và bảo mật. Nhớ đăng xuất các máy lạ.', 'https://accountscenter.facebook.com/password_and_security'],
    ['zalo', 'Zalo', 'Trong ứng dụng: Cá nhân, Tài khoản và bảo mật.', ''],
    ['shop', 'Shopee, TikTok, Lazada', 'Trong ứng dụng, mục Cài đặt tài khoản.', ''],
    ['khac', 'Những nơi dùng chung mật khẩu cũ', 'Nghĩ xem còn trang nào nữa rồi đổi nốt.', '']
  ];
  const marks = () => vaultHidden.filter(x => x.kind === 'mk');
  function renderPass() {
    if (!gE('pass-list')) return; if (!gen.val) gen.val = make(); gE('pw-gen').textContent = gen.val; document.querySelectorAll('#pw-kind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === gen.kind));
    gE('pw-gen-note').textContent = gen.kind === 'cau' ? 'Sáu từ ghép ngẫu nhiên, dài mà vẫn thuộc được. Hợp cho mật khẩu bạn phải tự gõ.' : 'Rất khó đoán, khó nhớ. Hợp khi để trình duyệt hoặc điện thoại nhớ hộ.';
    const m = marks(); gE('pass-list').innerHTML = PLACES.map(([k, n, d, u]) => { const x = m.find(z => z.id === 'mk-' + k); return `<li class="${x ? 'ok' : ''}"><button type="button" class="tickb" role="checkbox" aria-checked="${!!x}" data-h-click="passTick" data-a="${hA([k])}" aria-label="Đã đổi ${esc(n)}">${svgIcon('check')}</button><div><b>${n}</b><small>${x ? 'Đã đổi ngày ' + new Date(x.ts).toLocaleDateString('vi-VN') : d}</small></div>${u ? `<a class="btn btn-sm" href="${u}" target="_blank" rel="noopener noreferrer">Mở trang đổi</a>` : ''}</li>`; }).join('');
  }

  // ================= 3. CHỤP KÍN =================
  const cam = { st: null, face: 'environment', frame: 'the', el: null, back: null };
  const FR = { the: ['Thẻ, CCCD', 1.586], giay: ['Giấy tờ A4', .707], tu: ['Tự do', 0] };
  async function camOpen() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return showToast('Trình duyệt này không cho mở camera. Hãy thử Chrome, Safari hoặc Edge bản mới.', 'warn');
    if (!currentUser) await loginDemoAccount(); navigateTo('app'); switchAppTab('studio'); cam.back = document.activeElement;
    const el = cam.el = document.createElement('div'); el.className = 'cam'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Chụp kín');
    el.innerHTML = `<div class="cam-top"><b>Chụp kín</b><button type="button" class="icon-b" data-c="x" aria-label="Đóng camera">${svgIcon('x')}</button></div><div class="cam-view"><video playsinline muted autoplay></video><div class="cam-fr" hidden></div><p class="cam-msg">Đang mở camera</p></div><div class="cam-bot"><div class="cam-seg">${Object.entries(FR).map(([k, v]) => `<button type="button" data-c="f" data-k="${k}" aria-pressed="${k === cam.frame}">${v[0]}</button>`).join('')}</div><div class="cam-act"><button type="button" class="cam-s" data-c="flip">Đổi camera</button><button type="button" class="cam-go" data-c="shot" aria-label="Chụp" disabled><span></span></button><button type="button" class="cam-s" data-c="torch" hidden>Bật đèn</button></div><p class="cam-note">Ảnh gốc không lưu vào thư viện, không tự lên Google Photos hay iCloud.</p></div>`;
    el.addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; const c = b.dataset.c; if (c === 'x') camClose(); else if (c === 'shot') camShot(); else if (c === 'flip') { cam.face = cam.face === 'user' ? 'environment' : 'user'; camStart(); } else if (c === 'f') { cam.frame = b.dataset.k; el.querySelectorAll('[data-c=f]').forEach(x => x.setAttribute('aria-pressed', x === b)); camFrame(); } else if (c === 'torch') { cam.light = !cam.light; cam.track.applyConstraints({ advanced: [{ torch: cam.light }] }).catch(() => { }); b.textContent = cam.light ? 'Tắt đèn' : 'Bật đèn'; } });
    el.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); camClose(); } if (e.key === 'Tab') { const f = [...el.querySelectorAll('button:not([hidden]):not(:disabled)')], i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } });
    document.body.appendChild(el); document.body.classList.add('cam-on'); el.querySelector('[data-c=x]').focus(); addEventListener('resize', camFrame); await camStart();
  }
  const camStop = () => { if (cam.st) cam.st.getTracks().forEach(t => t.stop()); cam.st = cam.track = null; };
  function camClose() { camStop(); removeEventListener('resize', camFrame); document.body.classList.remove('cam-on'); if (cam.el) cam.el.remove(); cam.el = null; if (cam.back && cam.back.isConnected) cam.back.focus(); }
  async function camStart() {
    camStop(); const el = cam.el, v = el.querySelector('video'), msg = el.querySelector('.cam-msg'), go = el.querySelector('[data-c=shot]'), my = cam.run = (cam.run || 0) + 1; go.disabled = true; msg.hidden = false; msg.textContent = 'Đang mở camera';
    try {
      const st = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: cam.face }, width: { ideal: 2560 }, height: { ideal: 1440 } } }); if (cam.el !== el || my !== cam.run) return st.getTracks().forEach(t => t.stop());
      cam.st = st; cam.track = st.getVideoTracks()[0]; v.srcObject = st; v.classList.toggle('mir', cam.face === 'user'); await v.play().catch(() => { }); if (!v.videoWidth) await new Promise(r => { v.onloadedmetadata = r; setTimeout(r, 3000); }); msg.hidden = true; go.disabled = false; go.focus(); camFrame();
      const cp = cam.track.getCapabilities ? cam.track.getCapabilities() : {}; cam.light = false; const tb = el.querySelector('[data-c=torch]'); tb.hidden = !cp.torch; tb.textContent = 'Bật đèn';
    } catch (e) { if (cam.el !== el) return; const n = e && e.name; msg.hidden = false; msg.textContent = n === 'NotAllowedError' || n === 'SecurityError' ? 'Camera đang bị chặn. Bấm biểu tượng ổ khóa cạnh địa chỉ trang, cho phép Camera, rồi mở lại.' : n === 'NotFoundError' || n === 'OverconstrainedError' ? 'Máy này không có camera phù hợp.' : 'Camera đang được ứng dụng khác dùng. Tắt ứng dụng đó rồi thử lại.'; }
  }
  function camRect() { // khung ngắm trên màn hình, tính theo phần video đang hiện
    const v = cam.el.querySelector('video'), b = v.getBoundingClientRect(), vw = v.videoWidth, vh = v.videoHeight; if (!vw) return null; const s = Math.min(b.width / vw, b.height / vh), W0 = vw * s, H0 = vh * s, x0 = (b.width - W0) / 2, y0 = (b.height - H0) / 2, r = FR[cam.frame][1]; if (!r) return { s, x: x0, y: y0, w: W0, h: H0, x0, y0, all: true };
    let w = W0 * .92, h = w / r; if (h > H0 * .92) { h = H0 * .92; w = h * r; } return { s, x: x0 + (W0 - w) / 2, y: y0 + (H0 - h) / 2, w, h, x0, y0 };
  }
  function camFrame() { if (!cam.el) return; const f = cam.el.querySelector('.cam-fr'), r = camRect(); f.hidden = !r || r.all; if (r && !r.all) Object.assign(f.style, { left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px' }); }
  async function camShot() {
    const v = cam.el.querySelector('video'), r = camRect(); if (!r) return; const m = r.all ? 0 : .035, sx = Math.max(0, (r.x - r.x0) / r.s - r.w / r.s * m), sy = Math.max(0, (r.y - r.y0) / r.s - r.h / r.s * m), sw = Math.min(v.videoWidth - sx, r.w / r.s * (1 + 2 * m)), sh = Math.min(v.videoHeight - sy, r.h / r.s * (1 + 2 * m)), k = Math.min(1, 2200 / Math.max(sw, sh));
    const c = document.createElement('canvas'); c.width = Math.round(sw * k); c.height = Math.round(sh * k); c.getContext('2d').drawImage(v, sx, sy, sw, sh, 0, 0, c.width, c.height); camClose(); await takeCanvas(c, { origin: 'camera', name: 'Ảnh chụp kín ' + new Date().toLocaleDateString('vi-VN').replace(/\//g, '-') });
  }
  async function takeCanvas(c, meta) { S().nextMeta = meta; loadCanvasIntoStudio(c); PCF.st.user = true; document.dispatchEvent(new CustomEvent('pc:image')); navigateTo('app'); switchAppTab('studio'); setStep('edit'); await runAutoScan('all'); }

  // ================= 4. TỰ XOAY THẲNG, NHẬN LOẠI GIẤY TỜ, CHẠM ĐỂ CHE =================
  let pre = null;
  async function straighten() { // gọi trước khi quét chữ; kết quả đọc giữ lại để khỏi đọc hai lần
    pre = null; const s = S(), cv = s.sourceCanvas; if (!window.Tesseract || s.meta && s.meta.straight) return false; let a = 0; try { a = PXR.skew(cv); } catch { return false; } if (Math.abs(a) < 2 || s.regions.length || s.overlays.length) return false;
    const rot = PXR.rotated(cv, a), r = await PXR.read(rot, { noSkew: true }); const n = r.failed ? 0 : r.lines.reduce((q, l) => q + l.words.filter(w => (w.confidence ?? 80) > 60 && /[\p{L}\d]{2}/u.test(w.text)).length, 0); if (n < 6) return false;
    const m = { ...(s.meta || {}), straight: true }, k = { purpose: PCF.st.user }; s.nextMeta = m; loadCanvasIntoStudio(rot); PCF.st.user = k.purpose; pre = { ver: rot.width + 'x' + rot.height, r }; showToast('Ảnh bị nghiêng, app đã xoay thẳng giúp bạn.', 'info'); return true;
  }
  const usePre = cv => { const p = pre; pre = null; return p && p.ver === cv.width + 'x' + cv.height ? p.r : null; };
  const DOCS = [['Căn cước, mặt trước', /can cuoc.*(ho va ten|ho, chu dem|ngay sinh|full name)/], ['Căn cước, mặt sau', /(dac diem nhan dang|ngon tro|noi cu tru|idvnm)/], ['Bằng lái xe', /giay phep lai xe|driver.?s licen/], ['Hộ chiếu', /ho chieu.*passport|passport.*(ho chieu|vnm)/], ['Thẻ bảo hiểm y tế', /the bao hiem y te|bhyt.*(gia tri|noi dk)/], ['Đăng ký xe', /dang ky (xe|mo to|o to)/], ['Biên lai chuyển tiền', /(chuyen tien|giao dich) thanh cong/], ['Vé máy bay', /the len may bay|boarding pass|ma dat cho/], ['Đơn giao hàng', /van don|giao hang|thu ho|cod/], ['Phiếu khám, đơn thuốc', /phieu kham|don thuoc|chan doan|benh nhan/], ['Phiếu lương', /phieu luong|thuc linh/], ['Hợp đồng', /hop dong/]];
  const docType = lines => { const t = PXR.low(lines.join(' ')); return (DOCS.find(([, re]) => re.test(t)) || [])[0] || ''; };
  document.addEventListener('pc:scanned', () => { const s = S(), el = gE('doc-type'); if (!el) return; const t = s.words && s.words.lines ? docType(s.words.lines) : ''; el.hidden = !t; el.textContent = t ? 'Nhận ra: ' + t : ''; });
  document.addEventListener('pc:image', () => { S().words = null; const el = gE('doc-type'); if (el) el.hidden = true; });
  function tapWord(pt) {
    const s = S(); if (!s.words) return false; const pad = 6, w = s.words.find(q => pt.x >= q.x - pad && pt.x <= q.x + q.w + pad && pt.y >= q.y - pad && pt.y <= q.y + q.h + pad); if (!w) return false;
    pushStudioHistory(); s.regions.push({ id: 'tap_' + Math.random().toString(36).slice(2, 9), cat: 'manual', source: 'manual', type: 'manual', label: 'Chữ bạn chọn', sample: maskPreview(w.t), x: Math.max(0, w.x - 5), y: Math.max(0, w.y - 4), w: w.w + 10, h: w.h + 8, custom: {}, user: true }); s.selectedId = null; s.ver++; renderRegionsList(); return true;
  }
  function bindTap() {
    const cv = gE('studio-canvas'); let d = null; const at = e => { const t = e.touches ? e.touches[0] : e; return [t.clientX, t.clientY]; };
    const down = e => { d = { p: at(e), t: Date.now(), n: S().regions.length, on: S().regions.some(r => { const q = getCanvasCoords(e); return q.x >= r.x && q.x <= r.x + r.w && q.y >= r.y && q.y <= r.y + r.h; }) }; }; cv.addEventListener('mousedown', down, true); cv.addEventListener('touchstart', down, { capture: true, passive: true });
    cv.addEventListener('click', e => { const s = S(); if (!d || s.cropMode || d.on || Math.hypot(e.clientX - d.p[0], e.clientY - d.p[1]) > 6 || Date.now() - d.t > 700) return; if (s.regions.length > d.n && !s.dragAction) return; tapWord(getCanvasCoords(e)); });
  }
  // Danh sách chữ vẫn đọc được trên ảnh sắp tải
  function leftHtml(words) {
    if (!words || !words.length) return ''; const L = []; words.forEach((w, i) => { const z = L[L.length - 1]; if (z && z[0].line === w.line) z.push({ ...w, i }); else L.push([{ ...w, i }]); }); const cut = L.slice(0, 40);
    return `<details class="fold left-w"${words.length <= 40 ? ' open' : ''}><summary>Người nhận vẫn đọc được ${words.length} chữ này</summary><p class="hint">Bấm vào chữ nào bạn không muốn lộ.</p><div class="left-l">${cut.map(l => `<p>${l.map(w => `<button type="button" aria-pressed="false" data-w="${w.i}">${esc(w.t)}</button>`).join(' ')}</p>`).join('')}</div><button type="button" class="btn btn-sm btn-mark" id="left-go" disabled>Che chữ đã chọn</button></details>`;
  }
  function leftBind(el, words, k, reshow) { const pick = new Set(), go = el.querySelector('#left-go'); if (!go) return; el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { const i = +b.dataset.w; pick.has(i) ? pick.delete(i) : pick.add(i); b.setAttribute('aria-pressed', pick.has(i)); go.disabled = !pick.size; go.textContent = pick.size ? `Che ${pick.size} chữ đã chọn` : 'Che chữ đã chọn'; }); go.onclick = () => { pushStudioHistory(); const s = S(); pick.forEach(i => { const w = words[i]; s.regions.push({ id: 'left_' + Math.random().toString(36).slice(2, 9), cat: 'manual', source: 'manual', type: 'manual', label: 'Chữ bạn chọn', sample: maskPreview(w.t), x: Math.max(0, w.x / k - 5), y: Math.max(0, w.y / k - 4), w: w.w / k + 10, h: w.h / k + 8, custom: {}, user: true }); }); s.ver++; renderRegionsList(); reshow(); }; }

  // ================= nối nút =================
  let who = '';
  Object.assign(H, {
    callWho(e, a) { call.who = call.who === a[0] ? '' : a[0]; renderCall(); refocus('callWho', a[0]); callShow(); }, callAsk(e, a) { call.ask.has(a[0]) ? call.ask.delete(a[0]) : call.ask.add(a[0]); renderCall(); refocus('callAsk', a[0]); callShow(); },
    callDone() { call.who = ''; call.ask.clear(); renderCall(); window.scrollTo(0, 0); showToast('Tốt lắm. Giờ tự gọi số chính thức nếu bạn muốn kiểm tra lại.', 'success'); }, callHurt(e, a) { switchAppTab('rescue'); PXM.renderRescue(a[0]); },
    async callNow() { if (!currentUser) await loginDemoAccount(); navigateTo('app'); switchAppTab('call'); },
    pwCheck(e) { if (e) e.preventDefault(); check(); }, pwEye() { const i = gE('pw-in'); i.type = i.type === 'password' ? 'text' : 'password'; this.textContent = i.type === 'password' ? 'Hiện' : 'Ẩn'; }, pwTyping() { gE('pw-out').innerHTML = ''; pwRun++; },
    pwKind(e, a) { gen.kind = a[0]; gen.val = make(); renderPass(); }, pwNew() { gen.val = make(); renderPass(); }, pwCopy() { navigator.clipboard.writeText(gen.val).then(() => showToast('Đã sao chép. Dán vào chỗ đổi mật khẩu rồi để máy nhớ hộ.', 'success'), () => showToast('Trình duyệt không cho sao chép. Hãy bôi đen rồi chép tay.', 'warn')); },
    async passTick(e, a) { const id = 'mk-' + a[0]; if (vaultHidden.some(x => x.id === id)) vaultHidden = vaultHidden.filter(x => x.id !== id); else vaultHidden.push({ id, kind: 'mk', ts: Date.now() }); await persistVaultToStorage(); renderPass(); refocus('passTick', a[0]); },
    camOpen() { camOpen(); },
    vaultShow(e, a) { const c = this.closest('.vi').querySelector('code'), on = c.dataset.on === '1', v = vaultItems.find(x => x.id === a[0]); if (!v) return; c.dataset.on = on ? '' : '1'; c.textContent = on ? veil(v) : v.value; this.textContent = on ? 'Xem' : 'Ẩn'; if (!on) setTimeout(() => { if (c.isConnected && c.dataset.on === '1') { c.dataset.on = ''; c.textContent = veil(v); this.textContent = 'Xem'; } }, 12000); }
  });
  function refocus(h, k) { const b = [...document.querySelectorAll(`[data-h-click="${h}"]`)].find(x => x.dataset.a && JSON.parse(x.dataset.a)[0] === k); if (b) b.focus({ preventScroll: true }); }
  function callShow() { const o = gE('call-out'); if (o && matchMedia('(max-width: 860px)').matches) return; }
  const veil = v => { const s = String(v.value || ''), n = s.replace(/\D/g, '').length; if (n >= 6 && n >= s.length * .6) return s.slice(0, 2) + '•'.repeat(Math.max(4, s.length - 5)) + s.slice(-3); const w = s.split(' '); return w.length > 1 ? w[0] + ' ' + '•••• '.repeat(Math.min(3, w.length - 1)).trim() : s.slice(0, 1) + '••••'; };
  document.addEventListener('pc:tab', e => { if (e.detail === 'call') renderCall(); if (e.detail === 'pass') renderPass(); else pwClear(); });
  document.addEventListener('pc:view', e => { if (e.detail !== 'app') { pwClear(); gen.val = ''; call.who = ''; call.ask.clear(); if (cam.el) camClose(); } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && cam.el) camClose(); });
  addEventListener('DOMContentLoaded', () => { bindTap(); const m = new URLSearchParams(location.search).get('mo'); if (['goi', 'chup', 'tra', 'soi'].includes(m)) { history.replaceState(null, '', location.pathname); setTimeout(async () => { if (!currentUser) await loginDemoAccount(); navigateTo('app'); if (m === 'chup') camOpen(); else switchAppTab({ goi: 'call', tra: 'sent', soi: 'scam' }[m]); }, 400); } });
  return { judge, WHO, ASK, call, renderCall, make, local, leaked, check, renderPass, pwClear, camOpen, camClose, cam, takeCanvas, straighten, usePre, docType, tapWord, leftHtml, leftBind, veil, W };
})();
window.PXT = PXT;
