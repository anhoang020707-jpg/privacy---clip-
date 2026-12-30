// Privex: Hỏi Mực. Lừa đảo (hỏi lại, cách xác minh, câu trả lời an toàn), việc đang làm, tính năng app.
const PXH = (() => {
  const esc = t => escapeHtml(String(t)), F = t => PCF.plain(t), acct = () => !!currentUser && currentUser !== 'demo';
  let talk = null, last = null;
  const say = (t, a, m, scam) => { const d = MUC.say(t, a, m); if (scam && d) d.classList.add('scam-a'); if (curHost) document.body.classList.remove('muc-new'); return d; };
  const go = tab => () => { switchAppTab(tab); window.scrollTo(0, 0); };

  // ---------- 1. Lừa đảo ----------
  const KIND = [
    ['police', /cong an|vien kiem sat|toa an|canh sat|lenh bat|dieu tra|phat (giao thong|nguoi)|nop phat/, 'Cúp máy, đừng trả lời tiếp. Công an, tòa án làm việc bằng giấy mời và gặp trực tiếp. Nếu lo, tự đến công an phường nơi bạn ở để hỏi.', ['Tôi sẽ tự đến công an phường để làm việc. Tôi không trao đổi qua điện thoại hay tin nhắn.', 'Anh chị gửi giấy mời về địa chỉ của tôi. Tôi không chuyển tiền và không cung cấp thông tin ở đây.']],
    ['bank', /ngan hang|vietcombank|bidv|techcombank|mbbank|vpbank|agribank|tai khoan.{0,20}(khoa|phong toa)|the tin dung|momo|zalopay/, 'Tự mở ứng dụng ngân hàng xem có thông báo thật không, hoặc gọi số in ở mặt sau thẻ. Đừng bấm link và đừng gọi số ghi trong tin.', ['Tôi sẽ gọi tổng đài in trên thẻ để kiểm tra. Tôi không bấm link và không đọc mã.', 'Tôi không cung cấp OTP hay mật khẩu cho bất kỳ ai.']],
    ['ship', /giao hang|shipper|don hang|buu (dien|pham)|kien hang/, 'Mở ứng dụng mua hàng xem có đơn đó không. Chỉ trả tiền khi đã cầm hàng.', ['Mình chỉ thanh toán khi đã nhận và kiểm tra hàng, bạn giao tận nơi nhé.', 'Đơn này mình không thấy trong ứng dụng, mình không chuyển khoản trước.']],
    ['job', /viec (nhe|lam)|cong tac vien|hoa hong|nhiem vu|like video|tuyen (ctv|dung)/, 'Tra tên công ty trên trang đăng ký kinh doanh và gọi số trên trang chính thức. Việc bắt nạp tiền trước thì bỏ luôn.', ['Cảm ơn, mình không tham gia việc phải nạp tiền trước.', 'Bạn gửi giúp tên công ty, địa chỉ và hợp đồng, mình kiểm tra rồi mới trả lời.']],
    ['loan', /(vay|muon).{0,30}(tien|trieu|gap)|chuyen (giup|ho)|so tai khoan|stk/, 'Gọi video hoặc gọi số cũ bạn vẫn lưu của người đó. Hỏi một chuyện chỉ hai người biết. Chưa nghe được giọng thì chưa chuyển.', ['Để mình gọi lại số cũ của bạn rồi tính nhé.', 'Mình chưa chuyển được. Bạn gọi video cho mình một lúc đã.']],
    ['prize', /trung thuong|trung giai|qua tang|tri an|may man/, 'Bạn không trúng thứ mình chưa tham gia. Nếu là chương trình của hãng, tự vào trang chính thức của hãng để xem.', ['Mình không nhận quà phải trả phí hoặc đưa thông tin trước.']],
    ['gov', /vneid|dinh danh|bhxh|bao hiem xa hoi|thue|can cuoc|cccd/, 'Chỉ làm trong ứng dụng VNeID, VssID chính thức hoặc đến tận trụ sở. Cán bộ không bảo cài ứng dụng qua link.', ['Tôi sẽ đến trực tiếp trụ sở để làm. Tôi không cài ứng dụng và không gửi giấy tờ qua đây.']],
    ['other', /./, 'Tự tìm số hoặc trang chính thức của nơi họ xưng, rồi hỏi lại. Đừng dùng số hay link họ đưa.', ['Mình cần kiểm tra lại đã, mình sẽ liên hệ qua kênh chính thức.', 'Mình không chuyển tiền và không cung cấp mã hay giấy tờ qua tin nhắn.']]
  ];
  const kindOf = t => { const p = F(t); return KIND.find(k => k[1].test(p)); };
  function replies(k) {
    const d = say('Câu trả lời an toàn, bấm để chép:', k[3].map(r => [r, () => navigator.clipboard.writeText(r).then(() => showToast('Đã chép câu trả lời.', 'success'), () => showToast('Trình duyệt không cho chép, hãy bôi đen rồi chép tay.', 'warn'))]), 'calm', true);
    if (d) d.classList.add('replies');
  }
  function advise(k, text) {
    last = { type: 'scam', k, text };
    say(`Cách xác minh: ${k[2]}`, [['Soạn câu trả lời', () => replies(k)], ['Tôi lỡ làm theo rồi', () => { const a = PXN.told(F(text)).ask.map(x => PXT.ASK[x][3]).filter(Boolean); hurt(a); }], ['Xem từng dấu hiệu', detail], ['Báo lừa đảo', () => say('Gọi 156 hoặc nhắn tới 5656, miễn phí. Mất tiền thì gọi ngân hàng trước rồi trình báo công an gần nhất.', null, 'calm', true)]], 'calm', true);
  }
  const QS = [
    ['Họ có đòi tiền, mã OTP, mật khẩu, bảo cài ứng dụng hay gửi giấy tờ không?', 4],
    ['Đây có phải người lạ, số lạ, hoặc người quen nhưng nhắn từ tài khoản khác không?', 1],
    ['Họ có hối bạn làm gấp, dọa, hoặc dặn giữ bí mật không?', 2]
  ];
  function ask() {
    const [q] = QS[talk.i];
    say(`Câu ${talk.i + 1}/3: ${q}`, [['Có', () => reply('co')], ['Không', () => reply('khong')], ['Chưa rõ', () => reply('chua')]], 'think', true);
  }
  function reply(v) {
    if (!talk) return; const w = QS[talk.i][1]; if (v === 'co') { talk.s += w; if (w === 4) talk.money = true; } else if (v === 'chua') talk.s += w / 2;
    document.querySelectorAll('#muc-log .acts').forEach(x => x.remove());
    if (++talk.i < QS.length) return ask();
    const { s, money, k, text } = talk; talk = null;
    if (money && s >= 5 || s >= 6) say('Rất giống lừa đảo. Đừng làm theo, đừng trả lời thêm thông tin nào.', null, 'alert', true);
    else if (s >= 2.5) say('Đáng ngờ. Chưa làm gì cho tới khi xác minh được qua kênh chính thức.', null, 'think', true);
    else say('Chưa thấy dấu hiệu rõ. Vẫn đừng đưa mã hay tiền, và kiểm tra lại nếu họ bắt đầu đòi.', null, 'safe', true);
    advise(k, text);
  }
  function scam(text) {
    const r = PCF.scam(text), k = kindOf(text); talk = null; reset();
    if (!curHost) quiet(() => switchAppTab('scam')); gE('scam-in').value = text; PCF.renderScam(text);
    const why = r.signs.slice(0, 3).map(s => s.t.toLowerCase()).concat(r.links.filter(l => l.bad).map(l => 'link ' + l.h + ' không chính thức'));
    if (r.lv === 3) { say(`Rất giống lừa đảo. Dấu hiệu rõ nhất: ${why.join('; ')}.\nĐừng bấm link, đừng chuyển tiền, đừng đưa mã.`, null, 'alert', true); return advise(k, text); }
    say(r.lv === 2 ? `Đáng ngờ: ${why.join('; ')}. Mình hỏi thêm 3 câu để chắc hơn nhé.` : 'Chưa thấy dấu hiệu lừa đảo rõ trong chữ. Để chắc hơn, mình hỏi bạn 3 câu nhé.', null, 'think', true);
    talk = { i: 0, s: r.lv === 2 ? 1 : 0, k, text, money: false }; ask();
  }
  function dialog(t) { // trả lời bằng chữ khi đang hỏi dở
    if (!talk) return false;
    if (/^(co|u|uh|dung|vang|yes|co doi|co a|roi)[.! ]*$/.test(t)) { reply('co'); return true; }
    if (/^(khong|ko|no|khong co|chua)[.! ]*$/.test(t)) { reply('khong'); return true; }
    if (/^(chua ro|khong ro|khong biet|khong chac)[.! ]*$/.test(t)) { reply('chua'); return true; }
    talk = null; return false;
  }

  // ---------- 2. Biết bạn đang có gì ----------
  const day = t => new Date(t).toLocaleDateString('vi-VN');
  const sentAll = () => vaultHidden.filter(x => x.kind === 'sent').sort((a, b) => b.ts - a.ts);
  function context(t) {
    if (/(da )?gui .{0,30}(cho )?(ai|nhung ai)\b|ai (da )?(nhan|co|giu) .{0,20}(anh|giay to|cccd|ban)/.test(t)) {
      const docs = acct() ? PXD.docs() : [], d = docs.find(x => F(x.title).split(/\W+/).some(w => w.length > 3 && t.includes(w)) || /cccd|can cuoc/.test(t) && /Căn cước/.test(x.type) || /bang lai/.test(t) && /lái/.test(x.type) || /ho chieu/.test(t) && /Hộ chiếu/.test(x.type));
      const l = d ? PXD.sends(d.id) : sentAll();
      if (!l.length) { say(d ? `"${d.title}" chưa gửi cho ai.` : 'Mình chưa thấy bản nào đã gửi. Lúc tải ảnh, bạn chọn nơi gửi là app ghi lại.', null, 'calm'); return true; }
      say(`${d ? `"${d.title}"` : 'Bạn'} đã gửi ${l.length} bản:\n${l.slice(0, 5).map(e => `${e.to}, ${day(e.ts)}${e.asked ? ' (đã nhờ xóa)' : ''}`).join('\n')}`, [['Mở xem', () => d ? PXD.show(d.id) : go('sent')()]], 'calm'); return true;
    }
    if (/(sap )?het han/.test(t)) { if (!acct()) { say('Tạo tài khoản và cất giấy tờ vào két, mình sẽ nhắc khi sắp hết hạn.'); return true; } const x = PXD.expiring(); say(x.length ? x.map(d => `${d.title}: ${PXD.left(d) < 0 ? 'đã hết hạn' : 'còn ' + PXD.left(d) + ' ngày'}`).join('\n') : 'Chưa có giấy tờ nào sắp hết hạn trong 60 ngày tới.', [['Mở két', go('vault')]], x.length ? 'think' : 'happy'); return true; }
    if (/(trong )?ket .{0,16}(co gi|co nhung gi|bao nhieu|gom)|giay to (cua (toi|minh) )?(dau|co gi|nao)/.test(t)) {
      if (!acct()) { say(`Két thử đang có ${vaultItems.length} mục. Tạo tài khoản để cất được giấy tờ và sổ mật khẩu.`); return true; }
      const d = PXD.docs(); say(`Két có ${d.length} giấy tờ${d.length ? ': ' + d.slice(0, 5).map(x => x.title).join(', ') : ''}; ${vaultItems.length} thông tin để tự che; ${PXK.book().length} mật khẩu trong sổ.`, [['Mở két', go('vault')]]); return true;
    }
    if (/(so mat khau|mat khau nao).{0,24}(may|bao nhieu|trung|dung chung|co gi)|trung mat khau|dung chung mat khau/.test(t)) {
      if (!acct()) { say('Sổ mật khẩu cần tài khoản để mã hóa.'); return true; }
      const b = PXK.book(), dup = b.filter(x => b.some(y => y !== x && y.pass === x.pass)).map(x => x.place);
      say(`Sổ có ${b.length} mục. ${dup.length ? 'Đang dùng chung mật khẩu: ' + dup.join(', ') + '. Nên đổi cho khác nhau.' : b.length ? 'Không có mật khẩu nào dùng chung.' : ''} Mình không đọc mật khẩu ra đây.`, [['Mở sổ', go('pass')]], dup.length ? 'think' : 'happy'); return true;
    }
    if (/(che|an) (duoc )?(may|bao nhieu) (cho|vung)|dang che (may|nhung) gi/.test(t)) { const s = studioState; if (!PCF.st.user || !s.regions.length) { say('Chưa có ảnh nào đang che.'); return true; } say(`Ảnh đang mở: che ${s.regions.filter(r => !r.off).length} chỗ, để hở ${s.regions.filter(r => r.off).length} chỗ.`, [['Xem ảnh', go('studio')]]); return true; }
    return false;
  }

  // ---------- 3. Biết hết tính năng ----------
  const FEAT = [
    [/gui .{0,20}(nhieu|hai|ba) (noi|nguoi|cho)|nhieu noi|moi nguoi (mot )?ban|noi (gui )?khac/, 'Mở ảnh và che xong, bấm Gửi cho người cụ thể. Gõ số người và tên từng người, mỗi người một khối: tự khoanh chỗ che, chọn kiểu che và chữ watermark riêng. Tải xong, tên người nhận nằm trong Két theo từng kiểu giấy tờ.', 'studio'],
    [/(tai|cat|luu|them|up).{0,14}(giay to|cccd|bang lai|ho chieu|hop dong|pdf)|giay to.{0,20}(o dau|the nao|lam sao)/, 'Vào Két, bấm Tải giấy tờ lên (ảnh hoặc PDF) hoặc Chụp kín. App đoán loại, số, ngày hết hạn, rồi mã hóa trên máy trước khi gửi lên.', 'vault'],
    [/lich su gui|da nho xoa|nho (ho|nguoi ta) xoa/, 'Vào Két, mở giấy tờ. Mục Đã gửi cho ai ghi tên, ngày, để hở gì, mã dấu, và có ô Đã nhờ xóa.', 'vault'],
    [/so mat khau|(luu|nho|cat) mat khau/, 'Vào mục Mật khẩu, phần Sổ mật khẩu. Ghi nơi dùng, tên tài khoản, mật khẩu. Sổ mã hóa trong két, luôn được che.', 'pass'],
    [/(kiem tra|tra).{0,12}mat khau|mat khau.{0,20}(bi lo|manh|yeu|an toan)/, 'Vào mục Mật khẩu, gõ tên tài khoản và mật khẩu rồi bấm Kiểm tra. App cho biết đã lộ bao nhiêu lần, vì sao dễ đoán và cách sửa.', 'pass'],
    [/(ai (lam|da lam) lo|truy (ra )?nguon|anh (bi )?(phat tan|lo).{0,20}(tu ai|cua ai))/, 'Vào Ai làm lộ, chọn tấm ảnh bị phát tán. App tìm dấu ẩn xem nó từ bản gửi nào.', 'sent'],
    [/nhieu anh|hang loat|che (file )?pdf/, 'Vào Nhiều ảnh, PDF, kéo tất cả file vào rồi bấm bắt đầu.', 'batch'],
    [/che (chu|van ban|tin nhan)\b/, 'Vào Che văn bản, dán nội dung, app che số và tên giúp bạn.', 'text'],
    [/lam sach link|link.{0,20}theo doi/, 'Vào Làm sạch link, dán link vào là app gỡ mã theo dõi.', 'link'],
    [/chu to|de doc|cai dat/, 'Vào Cài đặt để bật chữ to, dễ đọc.', 'settings'],
    [/doi mat khau (app|privex|dang nhap)|tu khoa|xac minh (2|hai) buoc|bao mat (app|tai khoan)/, 'Vào Bảo mật để đổi mật khẩu, bật xác minh 2 bước hoặc tự khóa.', 'security'],
    [/lich su/, 'Vào Lịch sử để xem lại việc đã làm.', 'history']
  ];
  function feature(t) {
    const q = /\?|lam sao|the nao|o dau|cach|muon|duoc khong|giup|la gi|huong dan|^(mo|vao|xem)\b|co .* khong$/.test(t); if (!q) return false;
    const f = FEAT.find(x => x[0].test(t)); if (!f) return false;
    last = { type: 'feat', tab: f[2], text: f[1] };
    if (/^(mo|vao)\b/.test(t)) { go(f[2])(); say('Đây rồi. ' + f[1]); } else say(f[1], [['Mở giúp mình', go(f[2])]], 'calm');
    return true;
  }
  // ---------- 4. Nhớ mạch trò chuyện ----------
  function follow(t, raw) {
    if (!last) return false;
    if (/^(mo( giup)?( di| toi| minh)?|mo cho toi|vao do|o do la sao|lam luon di)[.!? ]*$/.test(t) && last.type === 'feat') { go(last.tab)(); say('Mình mở rồi đây.'); return true; }
    if (last.type === 'scam') {
      if (/(tra loi|nhan lai|noi) (sao|the nao|gi)|soan .{0,10}(cau|tin)|cau tra loi/.test(t)) { replies(last.k); return true; }
      if (/(xac minh|kiem tra) (sao|the nao|bang cach nao)|^(roi sao|lam gi (tiep|bay gio)|gio sao|tiep theo)[?.! ]*$/.test(t)) { advise(last.k, last.text); return true; }
      if (/^(co (chac|phai) (la )?(lua|that)|no co that khong|tin duoc khong)/.test(t)) { scam(last.text); return true; }
    }
    return false;
  }
  function answer(raw, t) {
    if (context(t)) return true;
    if (know(t, true)) return true;
    if (MUC.leakIn(t)) return false;
    if (follow(t, raw) || feature(t) || know(t)) return true;
    // kể lại chuyện bằng lời: "có người gọi bảo tôi…"
    if (PXN.story(t) && !/\b(che|anh nay|tai anh)\b/.test(t) && hear(t)) return true;
    if (/\b(co (nguoi|ai|so)|ho|no|ben kia)\b.{0,16}\b(goi|nhan|bao|keu|yeu cau|doi|gui)\b/.test(t) && !/\b(che|anh nay|tai anh)\b/.test(t)) { scam(raw); return true; }
    return false;
  }

  // ---------- 5. Kể chuyện đang gặp: Mực hiểu chữ gõ tay lẫn nút bấm ----------
  const call = PXT.call, names = o => Object.entries(o).map(([k, v]) => [k, v[0]]);
  const box = () => gE('muc-log');
  const top = d => { if (d) { const b = box(); b.scrollTop += d.getBoundingClientRect().top - b.getBoundingClientRect().top - 12; } return d; };
  const head = (d, lv) => { if (!d) return d; if (lv) d.classList.add('vd', 'v' + lv); const f = d.firstChild; if (f && f.nodeType === 3) { const b = document.createElement('b'); b.className = 'big'; b.textContent = f.textContent; f.replaceWith(b); if (b.nextSibling && b.nextSibling.nodeName === 'BR') b.nextSibling.remove(); } return d; };
  const picks = d => { if (d) d.classList.add('picks'); return d; };
  const reset = () => { call.who = ''; call.ask.clear(); };
  const copy = r => navigator.clipboard.writeText(r).then(() => showToast('Đã chép câu trả lời.', 'success'), () => showToast('Trình duyệt không cho chép, hãy bôi đen rồi chép tay.', 'warn'));
  let chan = 'goi';
  function detail() { quiet(() => switchAppTab('scam')); const b = gE('soi-box'); b.open = true; b.scrollIntoView({ block: 'start' }); }
  function askWho(t) { return picks(say(t || 'Họ xưng là ai? Bấm chọn, hoặc gõ điều bạn nghe được.', names(PXT.WHO).map(([k, n]) => [n, () => { call.who = k; call.ask.size ? verdict() : askWhat(); }]), 'listen', true)); }
  function askWhat() {
    const w = call.who ? PXT.WHO[call.who][1] + '\n' : '';
    return picks(say(`${w}${call.ask.size ? 'Họ còn đòi gì nữa?' : 'Họ đang đòi bạn làm gì?'}`, names(PXT.ASK).filter(([k]) => !call.ask.has(k)).map(([k, n]) => [n, () => { call.ask.add(k); verdict(); }]).concat([[call.ask.size ? 'Hết rồi' : 'Chưa đòi gì', () => call.ask.size ? verdict() : say(chan === 'goi' ? 'Chưa thấy dấu hiệu lừa đảo. Nghe tiếp cũng được, nhưng đừng đọc mã, đừng chuyển tiền và đừng cài gì. Họ đòi gì thì nói mình ngay.' : 'Chưa thấy dấu hiệu lừa đảo. Đừng gửi mã, tiền hay giấy tờ. Họ đòi gì thì nói mình ngay.', null, 'safe', true)]]), 'listen', true));
  }
  function verdict(pre) {
    const A = PXT.ASK, ks = [...call.ask].sort((x, y) => A[y][1] - A[x][1]), live = chan === 'goi'; let j = PXT.judge(call.who, call.ask);
    if (ks.length === 1 && ks[0] === 'gt' && ['', 'la', 'than', 'tr'].includes(call.who)) j = { lv: 2, t: 'Khoan gửi, xác minh trước đã', d: 'Nếu là nơi thật sự cần, hãy che bớt số và in chìm mục đích trước khi gửi.' };
    else if (!live) j = j.lv === 3 ? { lv: 3, t: call.who === 'than' ? 'Dừng lại, gọi vào số cũ' : 'Đừng làm theo', d: call.who === 'than' ? 'Tự bấm số bạn vẫn lưu của người đó, nghe giọng và hỏi một chuyện chỉ hai người biết.' : 'Dấu hiệu lừa đảo rất rõ. Đừng trả lời thêm, đừng bấm link.' } : j.lv === 2 ? { lv: 2, t: 'Đáng ngờ, xác minh trước đã', d: 'Tự tìm số chính thức để hỏi lại. Đừng dùng số hay link họ đưa.' } : j;
    const k = KIND.find(x => x[0] === ({ ca: 'police', nh: 'bank', nn: 'gov', ship: 'ship', than: 'loan', qua: 'prize', viec: 'job' })[call.who]) || KIND[KIND.length - 1]; last = { type: 'story', k };
    const acts = [live ? ['Tôi đã cúp máy', bye] : ['Soạn câu trả lời', () => replies(k)], ['Họ còn đòi thêm', askWhat], ['Tôi lỡ làm theo rồi', () => hurt(ks.map(x => A[x][3]).filter(Boolean))]];
    const d = head(say(`${j.t}\n${pre ? pre + ' ' : ''}${j.d}${call.who ? `\nNên biết: ${PXT.WHO[call.who][1]}` : ''}`, acts, j.lv > 2 ? 'alert' : 'think', true), j.lv);
    if (d && ks.length && live) { const q = document.createElement('div'); q.className = 'sayit'; q.innerHTML = `<small>Nói lại đúng câu này</small><q>${esc(A[ks[0]][2])}</q>`; d.insertBefore(q, d.querySelector('.acts')); }
    return top(d);
  }
  function bye() { reset(); say('Tốt lắm. Nếu muốn kiểm tra lại, hãy tự gọi số chính thức. Họ gọi lại thì đừng nghe, chặn số đó.\nTrong lúc nói chuyện, bạn có lỡ đưa gì cho họ không?', [['Không đưa gì', () => say('Vậy là ổn rồi. Báo số lừa đảo miễn phí: gọi 156 hoặc nhắn tới 5656.', null, 'happy', true)], ['Tôi lỡ đưa rồi', () => pickRescue()]], 'safe', true); }

  // ---- Lỡ làm theo ----
  function hurt(a) { const l = [...new Set(a)]; l.length === 1 ? rescue(l) : pickRescue(null, l); }
  function pickRescue(t, first) {
    const R = Object.entries(PXM.RESCUE).sort((x, y) => (first || []).includes(y[0]) - (first || []).includes(x[0]));
    return picks(say(t || 'Bình tĩnh, làm đúng thứ tự thì vẫn giảm được thiệt hại. Bạn lỡ đưa hay làm gì rồi? Bấm chọn, hoặc gõ chuyện vừa xảy ra.', R.map(([k, r]) => [r.n, () => rescue([k])]), 'calm', true));
  }
  function rescue(list) {
    const [k, ...more] = list; talk = null; last = { type: 'rescue' };
    if (k === 'link') return say('Đóng trang đó lại ngay. Chỉ mở link thì thường chưa mất gì, nguy hiểm là ở bước sau. Sau khi bấm link, bạn có làm gì nữa không?', [['Nhập mật khẩu, OTP', () => rescue(['otp'])], ['Nhập số thẻ', () => rescue(['the'])], ['Cài ứng dụng', () => rescue(['app'])], ['Gửi CCCD, ảnh mặt', () => rescue(['cccd'])], ['Chỉ bấm thôi', () => say('Vậy rủi ro thấp. Xóa file lạ nếu máy vừa tự tải về, đừng cài và đừng mở lại link. Vài ngày tới để ý tin báo đăng nhập lạ.', null, 'safe', true)]], 'think', true);
    const old = gE('rescue-box'); if (old) old.closest('.nh').remove();
    const a = say(k === 'anh' ? 'Mình rất tiếc vì bạn gặp chuyện này. Lỗi không nằm ở bạn. Làm theo thứ tự này nhé.' : `Bình tĩnh. Làm từ trên xuống, việc gấp nhất ở đầu.`, null, 'alert', true);
    const d = say('', null, 'alert', true); d.classList.add('resc-card'); d.replaceChildren(); const b = document.createElement('div'); b.id = 'rescue-box'; b.className = 'form'; d.append(b); PXM.renderRescue(k);
    const rest = more.filter(x => PXM.RESCUE[x]); if (rest.length) say('Bạn còn gặp chuyện này nữa, làm xong phần trên thì xem tiếp:', rest.map(x => [PXM.RESCUE[x].n, () => rescue([x])]), 'calm', true);
    return top(a);
  }

  // ---- Câu hay hỏi khi đang gặp chuyện ----
  const FAQ = [
    [/(lay|doi|lay) (lai )?(duoc )?.{0,10}tien.{0,14}(khong|sao|the nao|\?)|co lay lai|hoan lai tien/, 'Có thể, nhưng không chắc. Báo ngân hàng càng sớm thì càng dễ giữ lại được khoản tiền, nên gọi ngay số in sau thẻ, rồi trình báo công an. Ai nhận "lấy lại tiền" có thu phí thường cũng là kẻ lừa.'],
    [/(no|ho) (biet|doc dung|noi dung|co) .{0,24}(ten|cccd|can cuoc|dia chi|thong tin|so tai khoan)/, 'Họ biết tên, số CCCD hay địa chỉ của bạn không có nghĩa là họ thật. Dữ liệu cá nhân bị mua bán rất nhiều. Vẫn cúp máy và tự gọi số chính thức.'],
    [/(goi lai|goi hoai|goi mai|goi lien tuc|lam phien|van (dang )?goi)/, 'Đừng nghe và đừng gọi lại. Chặn số đó, rồi báo miễn phí qua 156 hoặc nhắn tới 5656. Nếu họ gọi từ nhiều số, bật chế độ im lặng với số lạ trên điện thoại.'],
    [/(so|tong dai) .{0,16}(ngan hang|chinh thuc|that)|goi (so|cho ai|dau|vao dau)|tim so/, 'Dùng số in ở mặt sau thẻ, hoặc số trong ứng dụng chính thức. Đừng lấy số trong tin nhắn, và cẩn thận số quảng cáo hiện đầu trang tìm kiếm.'],
    [/bao (lua dao|cong an|cao) (o dau|the nao|sao|cho ai)|to (cao|giac) .{0,16}(dau|sao|the nao)/, 'Báo số lừa đảo: gọi 156 hoặc nhắn tới 5656, miễn phí. Đã mất tiền hoặc bị đe dọa: tới công an phường, xã gần nhất, hoặc dùng mục Tố giác tội phạm trong VNeID. Nhớ giữ lại tin nhắn và biên lai.'],
    [/(cup may|khong nghe) .{0,20}(co sao|bi (bat|phat|gi)|duoc khong)|so .{0,14}bi bat/, 'Cúp máy không phạm luật gì cả. Công an thật cần làm việc sẽ gửi giấy mời hoặc gặp trực tiếp, không bắt ai qua điện thoại.']
  ];
  // Lời giải thích kỹ (kien.js)
  function explain(k) {
    const q = PXB.BY[k]; if (!q) return false; talk = null;
    const d = say(`${q[1]}\n${q[3]}`, q[4].filter(x => PXB.BY[x]).map(x => [PXB.BY[x][1], () => explain(x)]), 'calm', true);
    if (d) { d.classList.add('giai'); head(d); top(d); } return true;
  }
  // Câu hỏi để biết: trả lời bằng lời giải thích. strong = hỏi rõ ràng, xét trước cả "đã lỡ làm gì"
  const know = (t, strong) => { if (!(strong ? PXB.strong(t) : PXB.asking(t))) return false; const k = PXB.find(t); return k ? explain(k) : false; };
  // Nghe một câu kể: cập nhật "họ là ai, họ đòi gì" rồi kết luận
  function hear(t) {
    const r = PXN.told(t); if (!r.who && !r.ask.length) return false;
    if (curMode !== 'call') chan = PXN.calling(t) ? 'goi' : /\b(nhan tin|nhan|tin nhan|gui tin|zalo|messenger)\b/.test(t) || !curMode || !call.who && !call.ask.size ? 'tin' : chan;
    if (chan === 'tin' && !/^(no|ho|roi|con|gio|ben kia|va|ma|them)\b/.test(t)) reset(); // chuyện mới, không trộn với chuyện trước
    if (r.who && call.who && r.who !== call.who) call.ask.clear(); if (r.who) call.who = r.who; r.ask.forEach(k => call.ask.add(k));
    if (call.ask.size) verdict(r.not ? 'Tốt, bạn chưa làm theo, cứ giữ như vậy.' : ''); else askWhat(); return true;
  }
  // Mọi câu gõ trong mục Lừa đảo đi qua đây trước
  function triage(raw, t) {
    if (!curMode) return false; const hosts = PCF.hosts(raw).length, me = /\b(toi|minh)\b/.test(t), pasted = !PXN.story(t) && !me && (hosts || raw.length > 90 || /\n/.test(raw));
    if (pasted) { scam(raw); return true; }
    if (/^(mo|vao|den|xem|che|tai|quet|khoa man|dang xuat|chu to|bat chu|tat chu|cat|luu)\b|tu choi|doi giong/.test(t) && !PXN.story(t)) return false;
    if (know(t, true)) return true;
    const d = PXN.did(t); if (d.list.length) { rescue(d.list); return true; } if (d.some) { hurt([...call.ask].map(x => PXT.ASK[x][3]).filter(Boolean)); return true; }
    const f = FAQ.find(([re]) => re.test(t)); if (f) { say(f[1], null, 'calm', true); return true; }
    if (know(t)) return true;
    if (follow(t, raw)) return true;
    if (/(da|vua) (cup|tat|ngat) (may|roi)|cup (may )?roi/.test(t)) { bye(); return true; }
    if (/(co phai|la|co) (la )?(lua|that)( dao)?( khong)?|tin duoc khong/.test(t)) { if (call.ask.size) { verdict(); return true; } if (last && last.type === 'scam') { scam(last.text); return true; } }
    if (hear(t)) return true;
    if (/^(co nguoi|ho|no|dang)( van)?( dang)? goi/.test(t) || /(co|dang) (nguoi|so) .{0,8}goi/.test(t)) { chan = 'goi'; askWho(); return true; }
    if (PCF.scam(raw).lv > 1) { scam(raw); return true; }
    if (/\b(so qua|lo qua|hoang|run|khoc|roi qua)\b/.test(t)) { curMode === 'rescue' ? pickRescue() : askWho('Bình tĩnh, có mình đây. Chưa làm gì theo lời họ cả. Họ xưng là ai?'); return true; }
    return false;
  }
  function unsure() {
    if (curMode === 'rescue') return pickRescue('Mình chưa hiểu rõ câu này. Bạn gõ lại bằng một câu ngắn, ví dụ "lỡ chuyển tiền cho người lạ", hoặc chọn bên dưới.');
    return askWho('Mình chưa hiểu rõ câu này. Bạn gõ ngắn gọn họ là ai và đòi gì, ví dụ "công an gọi đòi chuyển tiền", hoặc chọn họ xưng là ai.');
  }

  // ---------- 6. Ba phần của mục Lừa đảo: cùng một khung trò chuyện, Mực mở lời theo từng phần ----------
  const OPEN = {
    scam: () => say('Bạn đang gặp chuyện gì?\nDán tin nhắn lạ, gửi ảnh chụp, hoặc gõ chuyện bạn gặp bằng lời của bạn. Mình xem ngay trên máy, không gửi đi đâu.', [['Gửi ảnh chụp tin nhắn', () => gE('muc-file').click()], ['Có người đang gọi', () => { chan = 'goi'; askWho(); }], ['Tôi lỡ làm theo rồi', () => pickRescue()]], 'hello', true),
    call: () => { chan = 'goi'; reset(); return askWho('Họ xưng là ai?\nBật loa ngoài rồi bấm chọn, hoặc gõ điều bạn nghe được, ví dụ "công an đòi chuyển tiền". Mình không nghe được cuộc gọi.'); },
    rescue: () => pickRescue('Bạn lỡ đưa hay làm gì rồi?\nBấm chọn, hoặc gõ chuyện vừa xảy ra, ví dụ "lỡ đọc OTP rồi". Mình xếp việc gấp nhất lên đầu.')
  };
  const HINT = { scam: 'Kể chuyện, dán tin', call: 'Gõ điều họ đang nói', rescue: 'Gõ chuyện vừa xảy ra', '': 'Nhắn cho Mực' };
  let curHost = false, curMode = '', hush = false;
  const quiet = f => { hush = true; try { f(); } finally { hush = false; } };
  function place(tab) {
    const panel = gE('muc-panel'), mode = OPEN[tab] ? tab : '', host = mode ? document.querySelector(`#tab-${mode} .hoi-chat`) : panel; if (!panel || !host) return;
    host.append(gE('muc-log'), gE('muc-chips'), document.querySelector('.muc-form')); curHost = !!mode; curMode = mode; document.body.classList.toggle('hoi-on', curHost); gE('muc-in').placeholder = HINT[mode];
    if (!mode) return; panel.hidden = true; document.body.classList.remove('muc-new', 'muc-open');
    const b = box(), l = b.lastElementChild; if (hush) { b.scrollTop = 1e9; return; }
    if (l && l.classList.contains('opener')) l.remove(); talk = null; const d = OPEN[mode](); if (d) { d.classList.add('opener'); head(d); top(d); }
  }
  document.addEventListener('pc:tab', e => place(e.detail));
  document.addEventListener('pc:view', e => { if (e.detail !== 'app') { talk = last = null; reset(); place(''); } });
  Object.assign(H, { hoiSoi() { say('Dán tin nhắn vào ô bên dưới rồi bấm Gửi, hoặc gửi mình ảnh chụp màn hình.', [['Chọn ảnh chụp', () => gE('muc-file').click()]], 'sniff', true); gE('muc-in').focus({ preventScroll: true }); } });
  return { scam, dialog, answer, explain, triage, unsure, rescue, pickRescue, quiet, place, replies, get inline() { return curHost; } };
})();
window.PXH = PXH;
