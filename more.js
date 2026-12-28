// Privex: đọc ảnh chụp tin nhắn, việc cần làm khi lỡ lộ, câu từ chối, nhắc xóa ảnh, chế độ dễ đọc
const PXM = (() => {
  // ---------- 1. Soi ảnh chụp màn hình tin nhắn ----------
  async function readText(cv, tick) { // chỉ đọc chữ trên máy, không lưu, không gửi
    const r = await PXR.read(cv, { tick }); if (r.failed) return null; return PXR.textOf(r);
  }
  async function shot(file) {
    const st = gE('scam-shot-st'), bad = await PCF.checkFile(file); if (bad) { st.textContent = bad; st.className = 'hint warn'; return null; }
    let b; try { b = await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch { st.textContent = 'Ảnh bị hỏng nên không đọc được.'; return null; }
    if (b.width * b.height > 8e7) { b.close(); st.textContent = 'Ảnh quá lớn. Hãy cắt bớt rồi thử lại.'; return null; }
    const k = Math.min(1, 2400 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k)); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(b, 0, 0, c.width, c.height); b.close();
    st.className = 'hint busy'; st.textContent = 'Đang đọc chữ trong ảnh'; mucMood('think', true); const t = await readText(c, p => { st.textContent = `Đang đọc chữ trong ảnh, ${p}%`; }); c.width = c.height = 0;
    if (t === null) { st.className = 'hint warn'; st.textContent = 'Chưa tải được bộ đọc chữ (cần mạng lần đầu). Bạn có thể gõ hoặc dán nội dung tin nhắn vào ô bên dưới.'; mucMood('idle'); return null; }
    if (t.replace(/\s/g, '').length < 6) { st.className = 'hint warn'; st.textContent = 'Không thấy chữ nào đọc được. Thử chụp rõ hơn, hoặc gõ nội dung vào ô bên dưới.'; mucMood('idle'); return null; }
    st.className = 'hint'; st.textContent = 'Máy đọc từ ảnh nên có thể sai vài chữ. Sửa ngay trong ô nếu cần.'; gE('scam-in').value = t; PCF.renderScam(t); const r = PCF.scam(t); mucMood(r.lv > 1 ? 'alert' : 'safe'); return { t, r };
  }

  // ---------- 2. Lỡ lộ thì làm gì ----------
  const T = (t, d, tel) => ({ t, d, tel });
  const PROOF = T('Giữ lại bằng chứng', 'Chụp màn hình tin nhắn, số điện thoại, số tài khoản, biên lai. Đừng xóa cuộc trò chuyện vì tức giận hay ngại.');
  const POLICE = T('Trình báo công an', 'Tới công an phường, xã gần nhất, hoặc dùng mục Tố giác tội phạm trong ứng dụng VNeID. Mang theo bằng chứng đã lưu.');
  const CALL156 = T('Báo số lừa đảo', 'Gọi 156, hoặc soạn LD, dấu cách, số lừa đảo, dấu cách, nội dung rồi gửi 156 hay 5656. Miễn phí.', '156');
  const RESCUE = {
    tien: { n: 'Đã chuyển tiền cho kẻ lừa', s: [T('Dừng lại, không chuyển thêm', 'Kể cả "phí hoàn tiền", "phí mở khóa" hay "tiền bảo lãnh". Càng nộp càng mất.'), T('Gọi ngân hàng ngay', 'Gọi số in sau thẻ hoặc trong ứng dụng ngân hàng. Nói rõ bạn bị lừa, đọc mã giao dịch và yêu cầu hỗ trợ giữ khoản tiền lại. Mỗi phút đều quan trọng.'), T('Khóa thẻ, đổi mật khẩu ứng dụng ngân hàng', 'Làm việc này nếu bạn có đưa mã, bấm link hay cài ứng dụng theo lời họ.'), PROOF, POLICE, T('Cẩn thận lừa lần hai', 'Người lạ nhận "lấy lại tiền" có thu phí thường cũng là kẻ lừa. Công an và ngân hàng không thu phí để lấy lại tiền.')] },
    otp: { n: 'Đã đọc mã OTP hoặc mật khẩu', s: [T('Gọi ngân hàng khóa tạm giao dịch', 'Gọi số in sau thẻ hoặc trong ứng dụng ngân hàng. Làm ngay cả khi chưa thấy mất tiền.'), T('Đổi mật khẩu', 'Đổi mật khẩu tài khoản vừa lộ và mọi nơi dùng chung mật khẩu đó. Đổi trên một máy bạn tin là sạch.'), T('Đăng xuất mọi thiết bị khác', 'Trong phần bảo mật của Gmail, Facebook, Zalo, ngân hàng đều có danh sách thiết bị đang đăng nhập.'), T('Bật xác minh 2 bước', 'Từ đó, biết mật khẩu thôi chưa đủ để vào tài khoản.'), T('Theo dõi biến động số dư', 'Thấy giao dịch lạ thì báo ngân hàng tra soát ngay.'), CALL156] },
    cccd: { n: 'Đã gửi ảnh CCCD cho người lạ', s: [T('Nhờ xóa hoặc thu hồi ảnh', 'Nếu vừa gửi, thu hồi tin nhắn ngay. Nếu đã đăng công khai thì gỡ bài và ảnh.'), T('Không đưa thêm gì nữa', 'Chỉ riêng ảnh CCCD thường chưa đủ để vay tiền. Kẻ xấu sẽ xin thêm ảnh mặt, video quay mặt hoặc mã OTP. Đừng đưa.'), T('Kiểm tra SIM đứng tên bạn', 'Soạn TTTB gửi 1414 để xem các số đang đăng ký bằng giấy tờ của bạn. Thấy số lạ thì báo nhà mạng.'), T('Kiểm tra khoản vay lạ', 'Tra lịch sử tín dụng ở cic.gov.vn hoặc ứng dụng CIC. Nên xem lại sau một, hai tháng.'), T('Bị đòi nợ khoản không vay thì đừng trả', 'Yêu cầu họ gửi hợp đồng, lưu lại rồi trình báo công an.'), T('Lần sau in chìm mục đích', 'Trong Privex, chọn nơi nhận để che bớt và in chìm dòng "chỉ dùng để..." lên ảnh.')] },
    app: { n: 'Đã cài ứng dụng lạ, bị điều khiển máy', s: [T('Ngắt mạng ngay', 'Bật chế độ máy bay hoặc tắt nguồn. Kẻ gian chỉ điều khiển được khi máy có mạng.'), T('Dùng máy khác gọi ngân hàng', 'Yêu cầu khóa tài khoản và ứng dụng ngân hàng trên máy bị nhiễm.'), T('Đổi mật khẩu trên máy khác', 'Gmail trước, rồi ngân hàng, Zalo, Facebook. Đừng đổi trên máy đang nhiễm vì chúng có thể nhìn thấy.'), T('Gỡ ứng dụng lạ', 'Vào Cài đặt, xem mục Ứng dụng và Trợ năng, tắt quyền rồi gỡ. Không gỡ được thì mang tới trung tâm bảo hành.'), T('Khôi phục cài đặt gốc', 'Cách chắc nhất. Chỉ sao lưu ảnh và danh bạ, không khôi phục ứng dụng cũ.'), POLICE] },
    the: { n: 'Lộ số thẻ, CVV', s: [T('Khóa thẻ trong ứng dụng ngân hàng', 'Nếu không thấy nút khóa, gọi số in sau thẻ.'), T('Xem giao dịch gần đây', 'Thấy khoản lạ, kể cả số tiền rất nhỏ, thì yêu cầu ngân hàng tra soát.'), T('Yêu cầu đổi thẻ mới', 'Thẻ mới có số mới, số cũ không dùng được nữa.'), T('Tắt thanh toán trực tuyến khi không dùng', 'Nhiều ngân hàng cho bật tắt ngay trong ứng dụng.')] },
    nick: { n: 'Mất tài khoản Zalo, Facebook, Gmail', s: [T('Lấy lại bằng trang chính thức', 'Dùng mục Quên mật khẩu ngay trong ứng dụng thật. Đừng thuê "dịch vụ lấy lại nick".'), T('Báo cho người thân', 'Gọi điện hoặc nhờ người khác đăng giúp: tài khoản bị chiếm, ai xin tiền thì đừng chuyển.'), T('Vào lại được thì đăng xuất mọi máy khác', 'Sau đó đổi mật khẩu và bật xác minh 2 bước.'), T('Kiểm tra tài khoản liên kết', 'Gmail bị chiếm thì mọi tài khoản dùng Gmail đó đều cần đổi mật khẩu.'), PROOF] },
    anh: { n: 'Bị dọa tung ảnh riêng tư', s: [T('Bạn không có lỗi, và không cần xử lý một mình', 'Kể với một người bạn tin. Nếu bạn dưới 18 tuổi, gọi 111, tổng đài bảo vệ trẻ em, miễn phí cả ngày đêm.', '111'), T('Đừng trả tiền, đừng gửi thêm ảnh', 'Trả một lần thường bị đòi tiếp.'), T('Lưu bằng chứng rồi mới chặn', 'Chụp lại lời đe dọa, tên và đường dẫn tài khoản của họ.'), T('Báo nền tảng gỡ ảnh', 'Facebook, Zalo, TikTok đều có mục báo cáo ảnh riêng tư. Người từ 18 tuổi có thể dùng thêm StopNCII.org, trang này so dấu của ảnh mà không cần tải ảnh lên.'), POLICE] }
  };
  const done = {}; let rk = '';
  function renderRescue(k) {
    if (k) rk = k; const box = gE('rescue-box'); if (!box) return;
    gE('rescue-pick').innerHTML = Object.entries(RESCUE).map(([i, r]) => `<button class="btn" aria-pressed="${i === rk}" data-h-click="rescue" data-a="${hA([i])}">${r.n}</button>`).join('');
    if (!rk) { box.innerHTML = '<p class="hint">Chọn chuyện vừa xảy ra ở trên. Mực sẽ xếp việc theo thứ tự nên làm trước.</p>'; return; }
    const r = RESCUE[rk], d = done[rk] = done[rk] || new Set(), n = r.s.length;
    box.innerHTML = `<div class="between"><h2>${r.n}</h2><span class="hint">Xong ${d.size}/${n}</span></div><div class="track"><div style="width:${d.size / n * 100}%"></div></div><ol class="resc">${r.s.map((s, i) => `<li class="${d.has(i) ? 'ok' : ''}"><button type="button" class="tickb" role="checkbox" aria-checked="${d.has(i)}" data-h-click="rescueTick" data-a="${hA([i])}" aria-label="${escapeHtml(s.t)}">${svgIcon('check')}</button><div><b>${s.t}</b><p>${s.d}</p>${s.tel ? `<a class="btn btn-sm" href="tel:${s.tel}">Gọi ${s.tel}</a>` : ''}</div></li>`).join('')}</ol><div class="row"><button class="btn btn-sm" data-h-click="rescueCopy">Sao chép danh sách</button></div><p class="hint">Đây là hướng dẫn chung, không thay lời khuyên của ngân hàng, công an hay luật sư. Danh sách này không được lưu lại.</p>`;
  }

  // ---------- 3. Từ chối khéo ----------
  const YOU = { ac: ['em', 'anh/chị'], ban: ['mình', 'bạn'], toi: ['tôi', 'anh/chị'] };
  const ASK = {
    cccd: ['Ảnh CCCD', ['Dạ {X} hơi ngại gửi ảnh CCCD qua tin nhắn vì sợ lộ thông tin. {X} có thể đưa bản gốc cho {Y} xem trực tiếp, hoặc gửi bản đã che số và ghi rõ mục đích, {Y} thấy được không ạ?', '{X} không gửi ảnh CCCD qua tin nhắn. Nếu cần đối chiếu, {X} sẽ mang bản gốc tới gặp trực tiếp.']],
    otp: ['Mã OTP, mật khẩu', ['{X} không đọc được mã này cho {Y} đâu ạ, ngân hàng dặn không đưa cho bất kỳ ai. Có gì {X} sẽ tự gọi lên tổng đài chính thức để hỏi.', '{X} không cung cấp mã OTP hay mật khẩu cho bất kỳ ai. {X} sẽ tự gọi số chính thức để kiểm tra.']],
    stk: ['Chuyển tiền, đặt cọc trước', ['{X} chưa tiện chuyển trước khi xem hàng ạ. {X} trả khi nhận và kiểm tra xong, hoặc giao dịch qua sàn để cả hai cùng yên tâm nhé.', '{X} không chuyển tiền trước. Nếu {Y} đồng ý thanh toán khi nhận hàng thì tiếp tục, không thì {X} xin dừng ở đây.']],
    vay: ['Vay tiền gấp qua tin nhắn', ['{X} gọi video cho {Y} một chút được không? Dạo này nhiều người bị chiếm tài khoản nên {X} cần nghe giọng {Y} trước đã.', '{X} không chuyển tiền theo tin nhắn. {Y} gọi lại bằng số điện thoại quen để {X} xác nhận.']],
    sdt: ['Số điện thoại, địa chỉ', ['{X} xin phép chưa chia sẻ số và địa chỉ nhà nha. Mình cứ nhắn ở đây, hoặc hẹn ở chỗ công cộng cho tiện ạ.', '{X} không chia sẻ số điện thoại và địa chỉ riêng. Có việc gì {Y} nhắn ở đây.']],
    mat: ['Ảnh mặt, video quay mặt', ['{X} không gửi ảnh hay video quay mặt được ạ, vì có thể bị dùng để giả {X} khi xác minh. {Y} cần xác nhận thì {X} gặp trực tiếp nhé.', '{X} không gửi ảnh hay video quay mặt. Việc xác minh, {X} chỉ làm trong ứng dụng chính thức hoặc tại quầy.']],
    app: ['Cài ứng dụng, bấm link', ['{X} chỉ cài ứng dụng từ kho chính thức thôi ạ. {Y} cho {X} tên ứng dụng, {X} tự tìm rồi xem sau nhé.', '{X} không cài ứng dụng hay bấm link từ tin nhắn. Nếu là việc thật, {X} sẽ tự tới quầy để làm.']]
  };
  const rf = { ask: 'cccd', you: 'ac', firm: 0 };
  const refusal = o => { const [x, y] = YOU[o.you] || YOU.ac, up = s => s.charAt(0).toUpperCase() + s.slice(1); let t = ASK[o.ask][1][o.firm ? 1 : 0].replace(/\{X\}/g, x).replace(/\{Y\}/g, y); if (o.you !== 'ac') t = t.replace(/^Dạ /, '').replace(/ ạ(?=[.?!,]|$)/g, ''); return t.replace(/(^|[.?!]\s+)(\p{L})/gu, (m, a, b) => a + up(b)); };
  function renderRefuse() { const f = gE('refuse-ask'); if (!f) return; if (!f.options.length) f.innerHTML = Object.entries(ASK).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join(''); f.value = rf.ask; gE('refuse-you').value = rf.you; gE('refuse-firm').value = rf.firm; gE('refuse-out').value = refusal(rf); }

  // ---------- 4. Nhắc nhờ xóa ảnh ----------
  const DAY = 864e5, notes = () => vaultHidden.filter(x => x.kind === 'nhac').sort((a, b) => a.due - b.due), due = () => notes().filter(x => x.due <= Date.now());
  async function addNote(to, days, file) { const n = { id: 'nhac-' + Math.random().toString(36).slice(2, 10), kind: 'nhac', to: String(to || 'người nhận').slice(0, 60), file: String(file || 'Ảnh').slice(0, 80), ts: Date.now(), due: Date.now() + days * DAY }; vaultHidden.push(n); await persistVaultToStorage(); renderNotes(); return n; }
  const ask4del = n => `Chào anh/chị, ngày ${new Date(n.ts).toLocaleDateString('vi-VN')} em có gửi ảnh giấy tờ để làm việc. Nay việc đã xong, anh/chị xóa giúp em ảnh đó ở cả tin nhắn lẫn album nhé. Em cảm ơn ạ.`;
  function ics(n) { // tệp lịch để điện thoại tự nhắc, không ghi thông tin riêng
    const f = t => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, ''), d = new Date(n.due); d.setHours(9, 0, 0, 0); const esc = s => s.replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
    const b = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Privex//VI', 'BEGIN:VEVENT', 'UID:' + n.id + '@privex', 'DTSTAMP:' + f(Date.now()), 'DTSTART:' + f(d), 'DTEND:' + f(+d + 9e5), 'SUMMARY:' + esc('Nhờ ' + n.to + ' xóa ảnh giấy tờ'), 'DESCRIPTION:' + esc('Mở Privex, mục Két, Ai làm lộ để lấy câu nhắn soạn sẵn.'), 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Privex', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n')], { type: 'text/calendar' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'nhac-xoa-anh.ics'; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  function renderNotes() {
    const el = gE('note-list'); if (!el) return; const l = notes();
    el.innerHTML = l.length ? `<ul class="sent">${l.map(n => `<li class="${n.due <= Date.now() ? 'late' : ''}"><div><b>${escapeHtml(n.to)}</b><small>Gửi ${new Date(n.ts).toLocaleDateString('vi-VN')}, ${n.due <= Date.now() ? 'đã tới ngày nhắc' : 'nhắc ngày ' + new Date(n.due).toLocaleDateString('vi-VN')}</small></div><button class="btn btn-sm" data-h-click="noteMsg" data-a="${hA([n.id])}">Soạn câu nhờ</button><button class="icon-b" data-h-click="noteIcs" data-a="${hA([n.id])}" aria-label="Thêm vào lịch điện thoại" title="Thêm vào lịch điện thoại">${svgIcon('cal')}</button><button class="icon-b" data-h-click="noteDone" data-a="${hA([n.id])}" aria-label="Đã xóa xong" title="Đã xóa xong">${svgIcon('check')}</button></li>`).join('')}</ul>` : '<p class="hint empty">Chưa có lời nhắc nào. Sau khi tải ảnh giấy tờ, Mực sẽ hỏi bạn có muốn nhắc không.</p>';
  }

  // ---------- 5. Chế độ dễ đọc ----------
  const isEasy = () => document.documentElement.classList.contains('easy');
  function setEasy(on) { document.documentElement.classList.toggle('easy', on); try { localStorage.setItem('pclip_easy', on ? '1' : '0'); } catch { } const c = gE('easy-on'); if (c) c.checked = on; document.querySelectorAll('[data-h-click=easy]').forEach(b => b.setAttribute('aria-pressed', on)); if (on && ['batch', 'history', 'relay', 'link'].includes(curTab)) switchAppTab('studio'); else if (document.body.dataset.view === 'app') document.dispatchEvent(new CustomEvent('pc:tab', { detail: curTab })); }
  // chỉ dùng giọng đọc cài sẵn trên máy, không dùng giọng phải gửi chữ lên mạng
  function speak(text) { const s = window.speechSynthesis, v = s && s.getVoices().find(x => /^vi/i.test(x.lang) && x.localService); if (!v) return showToast('Máy này chưa có giọng đọc tiếng Việt cài sẵn. Bạn thêm trong phần Cài đặt, Giọng nói của máy.', 'info'); s.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .92; s.speak(u); }

  Object.assign(H, {
    scamShot() { const f = this.files && this.files[0]; this.value = ''; if (f) shot(f); },
    rescue(e, a) { renderRescue(a[0]); gE('rescue-box').scrollIntoView({ block: 'nearest', behavior: STILL ? 'auto' : 'smooth' }); },
    rescueTick(e, a) { const d = done[rk]; d.has(a[0]) ? d.delete(a[0]) : d.add(a[0]); renderRescue(); const b = gE('rescue-box').querySelectorAll('.tickb')[a[0]]; if (b) b.focus(); mucMood(d.size === RESCUE[rk].s.length ? 'safe' : 'idle'); },
    rescueCopy() { const r = RESCUE[rk]; navigator.clipboard.writeText(r.n + '\n' + r.s.map((s, i) => `${i + 1}. ${s.t}. ${s.d}`).join('\n')).then(() => showToast('Đã sao chép danh sách.', 'success'), () => showToast('Trình duyệt không cho sao chép.', 'warn')); },
    refuseSet() { rf.ask = gE('refuse-ask').value; rf.you = gE('refuse-you').value; rf.firm = +gE('refuse-firm').value; gE('refuse-out').value = refusal(rf); },
    refuseCopy() { navigator.clipboard.writeText(gE('refuse-out').value).then(() => showToast('Đã sao chép. Dán vào khung chat rồi gửi.', 'success'), () => showToast('Trình duyệt không cho sao chép. Hãy chọn chữ rồi chép tay.', 'warn')); },
    noteMsg(e, a) { const n = notes().find(x => x.id === a[0]); if (!n) return; openCustomModal({ title: 'Câu nhờ xóa ảnh', body: 'Sửa lại cho hợp cách nói của bạn rồi sao chép.', extraHtml: '<textarea id="note-txt" rows="5" class="pf-in" aria-label="Câu nhờ xóa ảnh"></textarea>', confirmText: 'Sao chép', onConfirm: () => navigator.clipboard.writeText(gE('note-txt').value).then(() => showToast('Đã sao chép.', 'success'), () => showToast('Trình duyệt không cho sao chép.', 'warn')) }); gE('note-txt').value = ask4del(n); },
    noteIcs(e, a) { const n = notes().find(x => x.id === a[0]); if (n) ics(n); },
    async noteDone(e, a) { vaultHidden = vaultHidden.filter(x => x.id !== a[0]); await persistVaultToStorage(); renderNotes(); showToast('Đã gạch lời nhắc này.', 'success'); },
    easy() { setEasy(!isEasy()); showToast(isEasy() ? 'Đã bật chữ to, dễ đọc.' : 'Đã về cỡ chữ thường.', 'info'); }, easyC() { setEasy(this.checked); }
  });
  document.addEventListener('pc:tab', e => { if (e.detail === 'rescue') renderRescue(); if (e.detail === 'refuse') renderRefuse(); if (e.detail === 'sent') renderNotes(); });
  document.addEventListener('pc:view', e => { if (e.detail === 'landing') { rk = ''; for (const k in done) delete done[k]; const i = gE('scam-in'), s = gE('scam-shot-st'); if (i) i.value = ''; if (s) s.textContent = ''; } });
  let easy0 = false; try { easy0 = localStorage.getItem('pclip_easy') === '1'; } catch { } if (easy0) document.documentElement.classList.add('easy');
  addEventListener('DOMContentLoaded', () => { if (gE('easy-on')) gE('easy-on').checked = isEasy(); });
  return { shot, readText, RESCUE, renderRescue, refusal, ASK, rf, addNote, notes, due, ask4del, ics, setEasy, isEasy, speak };
})();
window.PXM = PXM;
