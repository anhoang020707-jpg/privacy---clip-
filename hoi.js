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
    say(`Cách xác minh: ${k[2]}`, [['Soạn câu trả lời', () => replies(k)], ['Lỡ làm theo rồi', () => { switchAppTab('rescue'); PXM.renderRescue(/otp|ma xac/.test(F(text)) ? 'otp' : /app|apk/.test(F(text)) ? 'app' : 'tien'); }], ['Báo lừa đảo', () => say('Gọi 156 hoặc nhắn tới 5656, miễn phí. Mất tiền thì gọi ngân hàng trước rồi trình báo công an gần nhất.', null, 'calm', true)]], 'calm', true);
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
    const r = PCF.scam(text), k = kindOf(text); talk = null;
    switchAppTab('scam'); gE('scam-in').value = text; PCF.renderScam(text);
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
    if (MUC.leakIn(t)) return false;
    if (follow(t, raw) || feature(t)) return true;
    // kể lại chuyện bằng lời: "có người gọi bảo tôi…"
    if (/(co (nguoi|ai|so)|ho|no|ben kia).{0,16}(goi|nhan|bao|keu|yeu cau|doi|gui)/.test(t) && !/\b(che|anh nay|tai anh)\b/.test(t)) { scam(raw); return true; }
    return false;
  }

  // ---------- 5. Màn Hỏi Mực: khung trò chuyện nằm ngay trong trang ----------
  let curHost = false;
  function place(tab) {
    const host = gE('hoi-chat'), panel = gE('muc-panel'); if (!host || !panel) return; const into = tab === 'scam', parts = ['muc-log', 'muc-chips'].map(gE).concat(panel.querySelector('.muc-form') || host.querySelector('.muc-form'));
    (into ? host : panel).append(...parts); curHost = into; document.body.classList.toggle('hoi-on', into);
    if (into) { panel.hidden = true; document.body.classList.remove('muc-new', 'muc-open'); if (!gE('muc-log').children.length) say('Dán tin nhắn lạ vào đây, hoặc kể cho mình chuyện đang xảy ra. Mình soi, hỏi thêm nếu chưa rõ, rồi chỉ cách xác minh và soạn câu trả lời.', null, 'hello', true); gE('muc-log').scrollTop = 1e9; }
  }
  document.addEventListener('pc:tab', e => place(e.detail));
  document.addEventListener('pc:view', e => { if (e.detail !== 'app') { talk = last = null; place(''); } });
  Object.assign(H, { hoiSoi() { gE('soi-box').scrollIntoView({ behavior: 'smooth', block: 'start' }); gE('scam-in').focus({ preventScroll: true }); } });
  return { scam, dialog, answer, place, replies, get inline() { return curHost; } };
})();
window.PXH = PXH;
