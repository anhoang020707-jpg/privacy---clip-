// Privex: hiểu lời người dùng tự gõ khi gặp lừa đảo. Chạy trên máy, không gửi đi đâu.
// Đầu vào là câu đã bỏ dấu, viết thường, đã đổi chữ viết tắt (xem N trong muc.js).
const PXN = (() => {
  // Họ xưng là ai. Xếp theo thứ tự ưu tiên khi một câu nhắc nhiều nơi.
  const WHO = [
    ['ca', /cong an|canh sat|vien kiem sat|toa an|dieu tra vien|csgt|bo cong an|an ninh mang|lenh bat|rua tien|phat nguoi/],
    ['ship', /\bship(per)?\b|giao hang|don hang|buu (dien|pham|kien|ta)|kien hang|chuyen phat/],
    ['nh', /ngan hang|vietcombank|\bvcb\b|\bbidv\b|techcombank|\bmb ?bank\b|vpbank|agribank|sacombank|tpbank|vietinbank|\bacb\b|\bmomo\b|zalo ?pay|the tin dung|vi dien tu/],
    ['nn', /(can bo|nhan vien|chi cuc|co quan|cuc|ben|xung( la)?|la) thue\b|hoan thue|quyet toan thue|\bbhxh\b|bao hiem (xa hoi|y te)|uy ban|(can bo|ben|o|cong chuc) (phuong|xa)\b|vneid|vssid|dinh danh|dich vu cong|co quan nha nuoc/],
    ['dn', /dien luc|\bevn\b|tien (dien|nuoc)|cat (dien|nuoc)|nha mang|viettel|vinaphone|mobifone|khoa sim|thue bao/],
    ['tr', /benh vien|nha truong|truong (hoc|con|chau)|bac si|co giao|thay giao|giao vien|chu nhiem/],
    ['qua', /trung (thuong|giai)|qua tang|tang qua|nhan (thuong|qua)|tri an|hai quan|boc tham/],
    ['than', /nguoi (than|quen|nha|yeu)|ban be|\bsep\b|giong (con|me|bo|em|chi|anh|ban|chau)|(?:^|\b)(con|chau|em|anh|chi|me|bo|ban|chong|vo|co|chu|bac|di) (gai |trai |than |hoc |cung lop )*(toi|minh|em|trai|gai|ho|ruot)\b.{0,24}(gap|bi|goi|nhan|muon|dang|nho|xin|vay|hoi)/],
    ['viec', /viec (lam|nhe)|cong tac vien|\bctv\b|nhiem vu|dau tu|cho vay|vay (von|nhanh|online)|khoan vay|lai (suat|cao|khung)|chung khoan|tien ao|\bcoin\b|tuyen dung|tuyen (nguoi|nhan vien)|hoa hong/],
    ['la', /nguoi la|so la|so nuoc ngoai|(khong|chua) (biet|ro|noi|xung)( ho| no)?( la)? ?ai\b/]
  ];
  // Họ đang đòi gì
  const ASK = [
    ['otp', /\botp\b|ma xac (thuc|nhan)|mat khau|\bma pin\b|\bcvv\b|(doc|dua|cho|gui|xin|cung cap|nhap)( giup| cho)?( \w+){0,3} (cai )?ma\b(?! qr| don| hang| van)|ma (\d|sau|bon) (chu )?so|so the\b/],
    ['app', /(cai|tai) .{0,14}(app|ung dung|phan mem|\bapk)|\bapk\b|(bam|nhan|mo|vao|truy cap|click|gui).{0,12}(\blink\b|duong dan|duong link)|teamviewer|anydesk|ultraview|chia se man hinh/],
    ['kin', /bi mat|khong (duoc |cho )?(toi |minh |em |con )?(cup|tat|ngat|gac) (may|dien thoai|cuoc goi)|khong (duoc |cho )?(toi |minh |em |con )?(noi|ke|bao|tiet lo)( cho| voi)?( \w+)? ?(ai|gia dinh|nguoi nha|bo me|bo|me|vo|chong|con)\b|cam (cup|noi|ke|bao)|(o|vao|ra|tim) .{0,14}mot minh|giu may/],
    ['gt', /\bcccd\b|can cuoc|\bcmnd\b|giay to|khuon mat|quay mat|chup mat|sinh trac|ho chieu|so ho khau/],
    ['tien', /chuyen (khoan|tien|\d|gap|vao|cho (no|ho|ben))|chuyen .{0,16}(tien|trieu|\d ?tr\b|coc|phi\b)|(nop|dong|gui|nap|tra|xin|dua|doi|hoi) .{0,12}(tien|phat|phi\b|vien phi|coc|\d+ ?(tr|trieu|k)\b)|(muon|vay) .{0,16}(tien|trieu|\d+ ?(tr|k)\b)|dat coc|thanh toan|(mua|gui|nap) (the cao|the dien thoai|ma the)|so tai khoan|\bstk\b|quet (ma )?qr|rut tien/],
    ['zalo', /ket ban|\bzalo\b(?! ?pay)|goi video|telegram|\bviber\b/],
    ['gap', /ngay (lap tuc|bay gio)|lap tuc|\bgap\b(?! (lai|mat|truc|nguoi|chuyen|phai))|\bdoa\b|lenh bat|se (bi )?(bat|khoa|cat|phat|khoi to)|(bat|khoa|cat) (toi|minh|em|tai khoan|sim|dien)|bi (khoa|phong toa|khoi to|truy na)|lien quan .{0,20}(vu|duong day|an)|rua tien|ma tuy|trong .{0,8}(phut|gio|tieng)|hoi thuc|di tu|tai nan|cap cuu/],
    ['hoi', /hoi .{0,20}(thong tin|dia chi|ho ten|\bten\b|ngay sinh|so du|o dau|tai khoan|que|lam gi)|(xin|doi|can) .{0,8}(thong tin|dia chi)|(xac minh|xac nhan|cung cap|cap nhat) .{0,8}thong tin/]
  ];
  // "họ không đòi tiền" thì không tính là họ đòi tiền
  const strip = t => t.replace(/\b(khong|chua)( he| thay| co| bi)? (doi|hoi|yeu cau|xin)\b(?!.{0,4}ai\b).*?(?=\bnhung\b|\bchi\b|[,.;\n]|$)/g, ' ');
  const NOT = /\b(?:(?:toi|minh|em|chau) (?:van )?(?:chua|khong|suyt|ko)|chua|suyt|may ma chua)(?: he| co| kip| dam)* (?:chuyen|doc|gui|cai|bam|dua|nhap|lam|dong|nop)\b(?![^,.;]* thi )[^,.;]*/g;
  function told(t) {
    const not = (t.match(NOT) || []).length > 0, p = strip(t).replace(NOT, ' ').replace(/\bso (bi |se )?lo\b[^,.;]*/g, ' '), w = WHO.find(([, re]) => re.test(p)), a = ASK.filter(([, re]) => re.test(p)).map(([k]) => k);
    return { who: w ? w[0] : '', ask: a, not };
  }

  // Người dùng đã lỡ làm gì
  const DID = [
    ['app', /(cai|tai) .{0,14}(app|ung dung|phan mem|\bapk)|(cai|tai|mo) .{0,8}(teamviewer|anydesk|ultraview)|chia se man hinh/],
    ['link', /(bam|nhan|click|mo|vao|truy cap) .{0,12}(\blink\b|duong dan|duong link)/],
    ['tien', /(chuyen|gui|nop|dong|nap|dua|tra|mat|bay) .{0,14}(tien|khoan|coc|trieu|\d ?(tr|k|cu)\b|ty\b)|chuyen (khoan|tien|coc)|dat coc|(gui|mua|doc) .{0,8}(the cao|ma the)/],
    ['the', /(doc|dua|gui|nhap|cho|lo|chup|dien) .{0,16}(so the\b|\bcvv\b|the (ngan hang|tin dung|atm))/],
    ['otp', /(doc|dua|gui|nhap|cho|noi|lo|dien|cung cap) .{0,16}(\botp\b|ma xac (thuc|nhan)|mat khau|\bma pin\b|\bma\b(?! qr| don| hang| van| the))/],
    ['cccd', /(gui|dua|chup|cho|lo|cung cap|quay|quet|nhap|dien) .{0,18}(\bcccd\b|can cuoc|\bcmnd\b|giay to|ho chieu|khuon mat|quay mat|\bmat\b(?! khau| tien| ma\b| mang))/]
  ];
  const DONE1 = /\b(lo|trot|lu|da|vua|nham|dai|ngu|xong|lam theo|nghe theo|nghe loi|moi|bi lua)\b/, DONE2 = /\b(roi|xong|mat|mat roi)\b/;
  const NOTYET = /\b(chua|khong|suyt|dinh|sap|co nen|dung|tinh|chuan bi)\b[^,.;]{0,14}$/, THEYSAY = /\b(no|ho|ben kia|nguoi ta|nguoi la|cong an|ngan hang|shipper)?\b ?(bao|bat|doi|yeu cau|keu|giuc|xin|nho|hoi|ep|ru|muon|noi (la )?(toi|minh|em|phai))\b[^,.;]{0,26}$/;
  const parts = t => t.split(/[,.;!?\n]+| va | nhung | nen | thi | xong (?=\w+ (?:toi|minh|no|ho))| roi (?=\S)/).map(s => s.trim()).filter(Boolean);
  function did(t) {
    const out = new Set(); let all = false;
    if (/doa .{0,16}(tung|dang|phat tan|gui)|tung .{0,8}(anh|clip|video)|tong tien/.test(t) && /\b(anh|clip|video|hinh|nong|tong tien)\b/.test(t)) out.add('anh');
    if (/((mat|bi hack|bi chiem|bi lay|bi cuop|hack mat) .{0,14}(tai khoan (facebook|zalo|gmail|fb)|facebook|zalo|gmail|instagram|tiktok))|(bi (hack|chiem)|mat) (cai )?tai khoan(?! ngan hang)|khong vao (lai )?duoc (facebook|zalo|gmail|tai khoan)/.test(t)) out.add('nick');
    if (/dieu khien (may|dien thoai)|(may|dien thoai) .{0,14}(tu chay|tu bam|bi chiem quyen)/.test(t)) out.add('app');
    if (/bi (lua|mat) .{0,14}(tien|trieu|\d ?(tr|k)\b|ty\b)|(mat|bay|bi rut|bi tru|lay|rut|cuom) (het |sach |mat )?tien/.test(t) && !/\b(so|neu|keo) .{0,8}mat tien/.test(t)) out.add('tien');
    // " roi " vừa ngăn câu vừa báo việc đã xong, nên giữ lại dấu vết trước khi tách
    const cs = parts(t.replace(/ roi (?=\S)/g, ' roi, '));
    cs.forEach(c => DID.forEach(([k, re]) => {
      const m = c.match(re); if (!m) return; const before = c.slice(0, m.index), after = c.slice(m.index + m[0].length), whole = before + ' ' + m[0];
      if (NOTYET.test(before) || /\b(chua|khong)\b ?$/.test(after) && !DONE1.test(before)) return;
      const slip = /\b(lo|trot|lu|nham|dai|da|vua|lam theo|nghe theo)\b/.test(before) || (/^(lo) /.test(m[0]) && !/\b(so|lo|neu)\b/.test(before));
      if (THEYSAY.test(before) && !slip) return;
      if (/\b(no|ho|ben kia|cong an|nguoi ta|ngan hang) (noi|bao|vu|cho rang)( la| rang)? (toi|minh|em|chau) (da|co|dang|vua)\b/.test(before) && !/\b(lo|trot|lu|nham)\b/.test(before)) return;
      if (slip || DONE2.test(after) || /^(toi|minh|em|con|chau)? ?bi lua/.test(whole)) out.add(k);
    }));
    if (/\b(lo|trot|da|vua) (lam|nghe) theo|bi lua (roi|mat roi|that roi)|\b(toi|minh|em) bi lua\b(?! (khong|dao))|^bi lua( roi)?$|lam theo (ho |no |loi ho |loi no )?(roi|mat roi)/.test(t)) all = true;
    if (out.has('the')) out.delete('otp'); if (out.size > 1) out.delete('link');
    const order = ['anh', 'app', 'tien', 'otp', 'the', 'nick', 'cccd', 'link'];
    return { list: order.filter(k => out.has(k)), some: all };
  }
  // Có phải đang kể chuyện, không phải dán nguyên tin nhắn
  const story = t => /\b(no|ho|ben kia|nguoi ta|co nguoi|nguoi la|co ai|co so|so la|thang nay|thang do|ong nay|ba nay|con nay|dua nao|ai do)\b.{0,40}\b(goi|nhan|bao|keu|yeu cau|doi|gui|xung|noi|bat|doa|hoi|xin|ru|muon|cu)\b/.test(t) || /\b(toi|minh|em|chau)\b.{0,24}\b(bi|nhan duoc|vua nhan|dang nghe|dang bi)\b/.test(t);
  const calling = t => /\b(dang )?(goi dien|goi toi|goi cho|goi den|goi bao|goi noi|cuoc goi|nghe may|dau day|goi la)\b|\bgoi\b(?! (lai|video))/.test(t);
  return { told, did, story, calling, WHO, ASK };
})();
window.PXN = PXN;
