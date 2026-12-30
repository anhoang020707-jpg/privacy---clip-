// Privex: đọc chữ trong ảnh, nhận ra thông tin cá nhân theo giấy tờ và cách viết của người Việt. Chạy trên máy.
const PXR = (() => {
  const bare = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); // giữ nguyên độ dài khi chuỗi đã ở dạng NFC
  const low = t => bare(t).toLowerCase();
  PII_CATALOG.health = { ...PII_CATALOG.bhxh, name: 'Thông tin sức khỏe', short: 'SỨC KHỎE', why: 'Bệnh án là chuyện riêng, dễ bị lợi dụng để bán thuốc, lừa đảo.' };
  // ---- Nhãn: [loại, mẫu, số dòng tối đa phía dưới, kiểm tra giá trị] ----
  const alpha = v => /[A-Za-zÀ-ỹ]{2}/.test(v), dig = n => v => (v.match(/\d/g) || []).length >= n;
  const NAME_L = 'ho(?:,? (?:va|chu dem va))? ?ten(?: khai sinh)?|ho ten|ten (?:chu xe|khach hang|nguoi (?:nhan|benh|gui|thu huong|mua)|chu (?:the|ho|tk|tai khoan)|day du|toi|benh nhan|hoc sinh|sinh vien|don vi)|hanh khach|benh nhan|nguoi (?:nhan|gui|mua|ban|thu huong|huong|chuyen|benh|dai dien|lap|lien he|bao tin)|khach hang|nhan vien|chu (?:tai khoan|the|xe|ho|tk)|sinh vien|hoc sinh|full ?name|passenger(?: name)?|name of [a-z]+|ho ten nguoi [a-z]+|con (?:ong|ba)|toi la|toi ten(?: la)?';
  const L = [
    ['cccd', '(?:so )?(?:cccd|cmnd|cmtnd|can cuoc(?: cong dan)?|dinh danh(?: ca nhan)?|cmt)(?: ?/ ?(?:cmnd|cccd|ho chieu))?(?: so)?|so ?/ ?no|personal (?:id|identification) (?:no|number)', 1, dig(8)],
    ['name', NAME_L, 1, alpha],
    ['name', '^(?:den|tu|kinh gui|gui)(?= ?:)', 1, alpha],
    ['dob', 'ngay,? (?:thang,? nam )?sinh|nam sinh|sinh (?:ngay|nam)|date of birth|dob|ns', 1, dig(4)],
    ['address', 'dia chi(?: (?:thuong tru|lien he|nhan hang|giao hang|hien tai))?|noi (?:thuong tru|cu tru|o(?: hien (?:tai|nay))?|dang ky (?:khai sinh|ho khau|thuong tru)|sinh|tam tru)|que quan|ho khau(?: thuong tru)?|nguyen quan|cho o(?: hien (?:tai|nay))?|d/?c|place of (?:residence|origin|birth)|address', 2, alpha],
    ['phone', 'sdt|s\\.?d\\.?t|so dt|(?:so )?dien thoai(?: lien he)?|dt|di dong|hotline|tel|phone|mobile|zalo(?= ?:)', 1, dig(8)],
    ['bank', 'stk|so (?:tai khoan|tk|the|thẻ)|tai khoan (?:nhan|nguon|chuyen|thu huong|dich|trich no)|tu tai khoan|den tai khoan|account(?: no| number)?|card (?:no|number)|tk(?= ?:)', 1, dig(6)],
    ['cardsec', 'cvv2?|cvc2?|exp(?:iry)?(?: date)?|valid thru|het han the', 1, dig(3)],
    ['mst', 'ma so thue(?: ca nhan)?|mst|tax code', 1, dig(8)],
    ['bhxh', '(?:ma (?:so |the )?|so (?:the |so )?)?(?:bhyt|bhxh|bao hiem (?:y te|xa hoi))(?: so)?', 1, dig(8)],
    ['passport', '(?:so )?ho chieu(?: so)?|passport(?: no| number)?', 1, dig(6)],
    ['email', 'e-?mail', 1, v => /@/.test(v)],
    ['plate', 'bien (?:so|kiem soat)(?: xe| dang ky)?|bks', 1, dig(4)],
    ['vin', 'so (?:may|khung)|(?:engine|chassis) (?:no|number)', 1, dig(4)],
    ['pnr', 'ma (?:dat (?:cho|ve)|booking)|booking (?:ref(?:erence)?|code|no)|pnr', 1, v => /^[A-Z0-9]{5,8}\b/.test(v)],
    ['order', 'ma (?:van don|don(?: hang)?|giao dich|gd|tham chieu|ho so|benh nhan|bn|sinh vien|sv|nhan vien|nv|hoc sinh|khach hang|kh|hop dong|hd)|mssv|msv|so (?:ve|gplx|hop dong|ho so|bien lai|seri)|ticket (?:no|number)|tracking (?:no|number)', 1, dig(3)],
    ['salary', '(?:luong(?: (?:co ban|thuc nhan|thuc linh|net|gross))?|thuc (?:linh|nhan)|tong thu nhap|thu nhap|so du(?: (?:kha dung|hien tai|cuoi))?|sd|balance)', 1, dig(4)],
    ['health', 'chan doan(?: [a-z]+){0,2}|ket luan|tien su(?: benh)?|benh (?:ly|chinh|kem theo)|di ung|nhom mau', 1, alpha],
    ['otp', '(?:mat khau|password|pass|mk|ma (?:pin|otp|xac (?:thuc|nhan|minh))|otp|pin)(?: (?:wifi|wi-fi|fb|facebook|zalo|gmail|mail|dang nhap|giao dich|cua (?:ban|minh|toi|em|con|quy khach|anh|chi)|tai khoan|moi|may|dien thoai|nha))*', 1, v => /^\S*\d\S*/.test(v) || /^\S{6,}$/.test(v)]
  ].map(([c, p, n, ok]) => ({ c, re: new RegExp((p[0] === '^' ? '' : '(?<![a-z0-9])') + '(?:' + p + ')(?![a-z0-9])', 'g'), n, ok }));
  const NEU = /(?<![a-z0-9])(?:gioi tinh|quoc tich|ngay (?:cap|vao|ra|kham|di|dat|lap|het han)|co gia tri den|noi (?:cap|den|di)|dan toc|ton giao|thu ho|tong (?:tien|cong)|so tien|noi dung|chuyen bay|khoi luong|thoi gian|trang thai|nhan hieu|so loai|mau son|chuc vu|phong ban|bo phan|(?:lop|truong|khoa|ghe|phi|loai|chuyen)(?= ?:)|ngay,? thang,? nam(?! sinh)|date of (?:issue|expiry)|sex|nationality|ngan hang)(?![a-z0-9])/g;
  const ENG = /^(?:no|full|name|date|of|birth|place|origin|residence|sex|nationality|expiry|issue|number|so|la|day|month|year)$/;
  // ---- Họ người Việt, địa danh ----
  const HO = new Set('nguyen tran le pham hoang huynh phan vu vo dang bui do ho ngo duong ly dinh doan trinh truong lam mai dao cao ha luong luu ta chu to thai tong kieu quach la trieu vuong thach giang nghiem mac khuc chau bach ton phung lai tang lo quan khong ninh cu dam luc hua diep lieu thieu tieu trang ung vi viem nong ma sam vang giap han an au duy ngoc'.split(' ').filter(x => !['duy', 'ngoc', 'an', 'viem', 'quan', 'trang'].includes(x)));
  const PROV = 'ha noi|ho chi minh|hcm|sai gon|da nang|hai phong|can tho|an giang|vung tau|bac giang|bac kan|bac lieu|bac ninh|ben tre|binh dinh|binh duong|binh phuoc|binh thuan|ca mau|cao bang|dak lak|dak nong|dien bien|dong nai|dong thap|gia lai|ha giang|ha nam|ha tinh|hai duong|hau giang|hoa binh|hung yen|khanh hoa|kien giang|kon tum|lai chau|lam dong|lang son|lao cai|long an|nam dinh|nghe an|ninh binh|ninh thuan|phu tho|phu yen|quang binh|quang nam|quang ngai|quang ninh|quang tri|soc trang|son la|tay ninh|thai binh|thai nguyen|thanh hoa|thua thien hue|hue|tien giang|tra vinh|tuyen quang|vinh long|vinh phuc|yen bai|viet tri|ha long|bien hoa|nha trang|da lat|thu duc|vinh';
  const PV = new RegExp('(?<![a-z])(?:' + PROV + ')(?![a-z])');
  const NOTNAME = new RegExp('^(?:' + PROV + '|chu nghia|chu tich|dang (?:ky|nhap|xuat|bay|giao)|ho (?:so|ten|chieu|khau|tro)|le (?:phi|tan)|to khai|cao dang|mai mot|ha (?:long|dong)|vu viec|vo (?:thuat|chong)|do (?:tuoi|dung)|tong (?:dai|cong|tien|ket)|cu (?:the|tru)|ma (?:so|the|don)|an (?:toan|ninh)|la (?:gi|ai)|mac dinh|hoang (?:mai|sa)|tran (?:trong|duy hung|phu)|trang (?:chu|thai)|ta (?:co|se)|lam (?:sach|viec))');
  const HON = new Set('anh chi ban ong ba co chu em be me bo bac di cau mr ms mrs mister gui kh khach hang ten la shop thay dong con cua cho va voi nguoi nhan benh vien'.split(' '));
  const SYL = /^(?:ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|[bcdghklmnprstvx])?[aeiouy]{1,3}(?:ch|ng|nh|[cmnpt])?$/;
  const isCap = t => /^\p{Lu}/u.test(t);
  const HEADS = /(?:cong hoa xa hoi|doc lap|tu do|hanh phuc|can cuoc|bao hiem|giay phep|uy ban|cong ty|ngan hang|benh vien|truong dai hoc)/;

  // Dòng chữ -> chuỗi kèm vị trí từng từ
  function build(line) { let s = ''; const at = []; line.words.forEach((w, i) => { if (s) s += ' '; const t = w.text.normalize('NFC'); at.push([s.length, s.length + t.length]); s += t; }); return { s, p: low(s).replace(/(?<![a-z0-9])s[60](?= [a-z])/g, 'so').replace(/(?<![a-z0-9])h[0o] (?=(?:va )?ten)/g, 'ho '), at, w: line.words, b: line.bbox }; }
  const wordsIn = (o, a, b) => o.w.map((_, i) => i).filter(i => o.at[i][0] < b && o.at[i][1] > a);
  const digitFix = t => t.replace(/[^\s]+/g, w => { const d = (w.match(/\d/g) || []).length; return d >= 3 && d * 2 >= w.replace(/[.\-]/g, '').length ? w.replace(/[oO]/g, '0').replace(/[lI|]/g, '1') : w; });

  // lines: [{text, bbox, words:[{text,bbox}]}] -> [{cat, sample, boxes}]
  function analyze(lines, vault = []) {
    const O = lines.filter(l => l.words && l.words.length).map(build), hits = [], used = O.map(o => new Set());
    const take = (i, idx, cat, pri) => { idx = idx.filter(k => !used[i].has(k) && /[\p{L}\d]/u.test(O[i].w[k].text)); if (!idx.length) return false; idx.forEach(k => used[i].add(k)); hits.push({ i, idx, cat, pri }); return true; };
    // 1. Thông tin trong két, so cả khi thiếu dấu hoặc khác cách viết
    for (const v of vault) {
      const val = String(v.value || ''); if (val.length < 4) continue; const vd = val.replace(/\D/g, ''), isNum = vd.length >= 6 && vd.length >= val.replace(/[\s.\-+]/g, '').length * .7, vp = low(val.normalize('NFC')).replace(/\s+/g, ' ').trim();
      O.forEach((o, i) => {
        if (isNum) { let ds = '', mp = []; [...digitFix(o.s)].forEach((c, k) => { if (/\d/.test(c)) { ds += c; mp.push(k); } }); const forms = [vd, vd.replace(/^84/, '0'), vd.replace(/^0/, '84')]; for (const f of forms) { let a = ds.indexOf(f); if (a >= 0) { take(i, wordsIn(o, mp[a], mp[a + f.length - 1] + 1), 'vault'); break; } } }
        else { let a = o.p.indexOf(vp); if (a >= 0) take(i, wordsIn(o, a, a + vp.length), 'vault'); else if (vp.length > 14) { const parts = vp.split(/[,;]\s*/).filter(x => x.length > 5); parts.forEach(x => { const b = o.p.indexOf(x); if (b >= 0) take(i, wordsIn(o, b, b + x.length), 'vault'); }); } }
      });
    }
    // 2. Theo nhãn, giá trị nằm cùng dòng hoặc dòng dưới
    const marks = O.map(o => { const m = []; L.forEach((l, li) => { l.re.lastIndex = 0; let r; while ((r = l.re.exec(o.p))) { m.push({ a: r.index, b: r.index + r[0].length, l }); if (!r[0].length) l.re.lastIndex++; } }); NEU.lastIndex = 0; let r; while ((r = NEU.exec(o.p))) m.push({ a: r.index, b: r.index + r[0].length, l: null }); m.sort((x, y) => x.a - y.a || y.b - x.b); const k = []; m.forEach(x => { const z = k[k.length - 1]; if (!z || x.a >= z.b) k.push(x); }); return k; });
    const isLabelLine = i => marks[i].some(m => m.a < 4 && (/^[^a-z0-9]*(?:[/:]|$)/.test(O[i].p.slice(m.b)) || m.b > O[i].p.length - 3 || /^\s*[/(]?\s*[a-z ]{2,24}:/.test(O[i].p.slice(m.b))));
    const below = i => { const o = O[i], h = Math.max(8, o.b.y1 - o.b.y0); let best = -1; O.forEach((q, j) => { if (j === i) return; const gap = q.b.y0 - o.b.y1; if (gap < -h * .5 || gap > h * 2.3 || q.b.y0 <= o.b.y0) return; if (q.b.x0 > o.b.x1 + h * 2 || q.b.x1 < o.b.x0 - h) return; if (best < 0 || q.b.y0 < O[best].b.y0) best = j; }); return best; };
    O.forEach((o, i) => marks[i].forEach((m, k) => {
      if (!m.l) return; const l = m.l; let end = marks[i][k + 1] ? marks[i][k + 1].a : o.p.length, a = m.b, rest = o.p.slice(a, end); const same = marks[i][k + 1];
      if (same && /^\s*\/\s*$/.test(rest)) return; // "Số điện thoại / Tel:" để nhãn sau lo
      let sep = false, c = rest.search(/[:=]/); if (c >= 0 && c < 34 && !/\d{4}/.test(rest.slice(0, c))) { a += c + 1; sep = true; } else { const g = rest.match(/^\s*(?:la|is)\s+/); if (g) { a += g[0].length; sep = true; } else if (/^\s*[/(]/.test(rest)) { let q = rest.replace(/^\s*[/(]\s*/, ''), off = rest.length - q.length, t; while ((t = q.match(/^([a-z]+)[.:)\s]*/)) && ENG.test(t[1])) { off += t[0].length; q = q.slice(t[0].length); } a += off; sep = true; } }
      const pv = marks[i][k - 1], lineStart = m.a < 3 || (pv && pv.a < 3 && /^[\s/(.:,-]*$/.test(o.p.slice(pv.b, m.a))); let val = o.s.slice(a, end).trim();
      const strong = sep || lineStart; const v0 = val.replace(/^[^\p{L}\d]+/u, ''); if (!strong && !['cccd', 'phone', 'bank', 'plate', 'mst', 'bhxh', 'passport', 'order', 'vin'].includes(l.c) && !(l.c === 'dob' && /^\d/.test(v0)) && !(l.c === 'name' && isCap(v0) && HO.has(low(v0.split(/[\s/]/)[0]))) && !(l.c === 'pnr' && l.ok(v0)) && !(l.c === 'salary' && /^\d/.test(v0))) return;
      if (l.c === 'otp' && !sep && !/^\S*\d{4}/.test(val)) return;
      const clean = val.replace(/^[^\p{L}\d+]+/u, ''); let got = false;
      if (clean && l.ok(clean)) {
        let idx = wordsIn(o, a, end); if (l.c === 'name') { const z = []; for (const q of idx) { const w = o.w[q].text; if (/\d/.test(w) || /^[|–-]$/.test(w)) break; if (!isCap(w) && z.length && !/^(?:thi|van|de|le)$/.test(low(w))) break; z.push(q); if (z.length > 6) break; } idx = /^(?:shop|cong ty|cua hang|cty|kho|buu cuc|quy khach|vui long|mua hang)/.test(low(clean)) ? [] : z.length && z.some(q => isCap(o.w[q].text)) ? z : []; }
        else if (l.c === 'email') { const q = idx.findIndex(z => /\.\s*(?:com|vn|net|org|edu)$/i.test(o.w[z].text) || /^(?:com|vn|net|org)$/i.test(o.w[z].text)); idx = idx.slice(0, q >= 0 && q < 5 ? q + 1 : 1); } else if (['otp', 'pnr'].includes(l.c)) idx = idx.slice(0, 1); else if (!['address', 'health'].includes(l.c)) { const z = []; for (const q of idx) { const w = o.w[q].text; if (!/\d/.test(w) && z.length && !/^[A-Z]{1,3}$|^[.\-–/x*•]+$|^vn[dđ]?$|^đ$/i.test(w)) break; if (/\d/.test(w) || z.length || /[A-Z]{2,}|^[*x•]+$/.test(w)) z.push(q); } idx = z; }
        got = take(i, idx, l.c); if (got && l.c === 'name' && idx.length === 1 && idx[0] === o.w.length - 1) { const j = below(i); if (j >= 0) { const z = []; for (let q = 0; q < Math.min(4, O[j].w.length) && isCap(O[j].w[q].text) && SYL.test(low(O[j].w[q].text)); q++) z.push(q); take(j, z, 'name'); } }
      }
      if ((got && l.c !== 'address') || (!got && clean.length > 3 && !['address'].includes(l.c)) || (!got && !strong)) return;
      let cur = i; const max = got ? l.n - 1 : l.n; for (let t = 0; t < Math.max(max, l.c === 'address' ? (got ? 1 : 2) : max); t++) { const j = below(cur); if (j < 0 || isLabelLine(j) || !l.ok(O[j].s)) break; if (t > 0 && l.c === 'address' && !/,|\d/.test(O[j].p) && !PV.test(O[j].p)) break; if (got && l.c === 'address' && !(/,\s*$/.test(O[cur].s) || PV.test(O[j].p) || /(?:phuong|quan|huyen|xa|tinh|tp|thanh pho|thi)/.test(O[j].p))) break; if (l.c === 'name' && !isCap(O[j].w[0].text)) break; if (!take(j, O[j].w.map((_, q) => q), l.c)) break; cur = j; if (l.c !== 'address') break; }
    }));
    // 3. Không có nhãn: dò theo dạng số và cách viết
    const RX = [
      ['email', /[a-z0-9._%+\-]+ ?@ ?[a-z0-9.\-]+\.[a-z]{2,}/g], ['passport', /[a-z0-9<]{6,}<{2,}[a-z0-9<]*/g], ['cardsec', /(?:cvv2?|cvc2?|exp)[ :.]*\d[\d/ ]{2,}/g],
      ['cccd', /(?<!\d)0\d{2}(?:[ .\u00A0-]?\d{3}){3}(?!\d)/g], ['phone', /(?<![\d.])(?:\+?84|0)[ .\-]?[35789](?:[ .\-]?\d){8}(?!\d)/g], ['bank', /(?<!\d)(?:\d{4}[ -]?){3}\d{4}(?:[ -]?\d{3})?(?!\d)/g],
      ['order', /(?<![a-z0-9])(?:spxvn|spx|ghn|ghtk|jt|vnpost|ft|vtp|ee)[a-z0-9]{6,}/g], ['plate', /(?<![\d.])\d{2} ?-? ?[a-z][a-z\d]? ?-? ?\d{3}\.?\d{2}(?!\d)/g], ['bhxh', /(?<![a-z0-9])[a-z]{2}\d{13}(?!\d)/g], ['passport', /(?<![a-z0-9])[bcnkp]\d{7}(?!\d)/g],
      ['other', /(?<![\d.,])(?:\d[ .\-]?){8,}\d(?!\d)/g]];
    O.forEach((o, i) => { const s = low(digitFix(o.s)); RX.forEach(([c, re]) => { re.lastIndex = 0; let r; while ((r = re.exec(s))) { if (c === 'other' && (/^\d{1,3}(?:[.,]\d{3})+$/.test(r[0].trim()) || /\d{2}[./-]\d{2}[./-]\d{4}/.test(r[0]))) continue; if (c === 'plate' && !/\d{2} ?-? ?[A-Z]/.test(digitFix(o.s).slice(r.index, r.index + r[0].length))) continue; take(i, wordsIn(o, r.index, r.index + r[0].length), c); } }); });
    // 4. Địa chỉ viết tự do
    O.forEach((o, i) => {
      const a1 = o.p.search(/(?<![a-z0-9])(?:so nha ?\d*|so \d+[a-z]?(?:\/\d+)*,? ?(?:ngo|ngach|hem|duong|pho|to|khu|lo|toa|[a-z]+ [a-z]+)|\d+[a-z]?(?:\/\d+[a-z]?)*,? (?:ngo|ngach|hem|duong|pho|ap|thon|xom|to|khu)|(?:ngo|ngach|hem|kiet|to|thon|xom|ap|khu(?: pho)?|toa(?: nha)?|chung cu|can ho|lo|phong|tang|ktx|ky tuc xa|day) [a-z]?\d+[a-z]?)(?![a-z])/), a2 = o.p.search(/(?<![a-z0-9])(?:phuong|quan|huyen|xa|thi tran|thi xa|tp|thanh pho|tinh|duong|pho)\.? ?(?=[a-z0-9])|(?<![a-z0-9])(?:q|p|x|h|t)(?:\. ?(?=[a-z0-9])| ?(?=\d))/), pv = o.p.match(PV);
      const capAfter = a2 >= 0 && /^\S+(?: (?:trấn|xã|phố|tran|xa|pho))?\.? ?[\p{Lu}0-9]/u.test(o.s.slice(a2)); let st = -1;
      if (a1 >= 0) { st = a1; let q = wordsIn(o, 0, a1).length - 1; while (q >= 0 && (isCap(o.w[q].text) || /^(?:chung|cư|tòa|nhà|căn|hộ|khu|đô|thị|phòng|tầng|số)$/i.test(o.w[q].text)) && !/:$/.test(o.w[q].text)) q--; q++; for (let z = q, lim = wordsIn(o, 0, a1).length; z + 1 < lim; z++) if (isCap(o.w[z].text) && HO.has(low(o.w[z].text)) && isCap(o.w[z + 1].text)) { let y = z; while (y < lim && !/,$/.test(o.w[y].text)) y++; if (y < lim) { q = y + 1; z = y; } } if (q < o.w.length && o.at[q][0] < st) st = o.at[q][0]; } else if (capAfter && (/,/.test(o.s) || pv || /\d/.test(o.s.slice(0, a2))) && !HEADS.test(o.p)) { const c = o.p.lastIndexOf(':', a2); st = c >= 0 ? c + 1 : (/^[\p{Lu}0-9]/u.test(o.s) ? 0 : a2); } else if (pv && /,\s*$/.test(o.s.slice(0, pv.index)) && !HEADS.test(o.p) && !/ngay \d/.test(o.p)) { const m = o.s.slice(0, pv.index).match(/\p{Lu}[^:;.!?]*$/u); st = m ? m.index : pv.index; }
      if (st < 0) return; let en = o.p.length; const sm = o.s.slice(st + 7).search(/ (?:nhé|nha|nhá|nhe|giúp|trước|để|rồi|lúc|vào|cho|ạ|nghe|với|ai|thì|mà|hoặc|có|giá)(?: |$|[.,!?])/), stop = sm < 0 ? -1 : sm + 7; if (stop > 0) en = st + stop; take(i, wordsIn(o, st, en), 'address');
      const j = below(i); if (stop < 0 && j >= 0 && /,\s*$/.test(o.s) && !isLabelLine(j)) take(j, O[j].w.map((_, q) => q), 'address');
    });
    // 5. Tên người: họ Việt Nam đi kèm chữ viết hoa
    O.forEach((o, i) => {
      if (HEADS.test(o.p)) return; const T = o.w.map(w => w.text.normalize('NFC').replace(/^[^\p{L}]+|[^\p{L}]+$/gu, ''));
      for (let a = 0; a < T.length; a++) {
        const part = T[a].split('/'), f = low(part[0]); if (used[i].has(a) || !isCap(T[a]) || !HO.has(f)) continue; let b = a + 1; if (!/[,;:.]$/.test(o.w[a].text)) while (b < T.length && b - a < 5 && T[b] && isCap(T[b]) && SYL.test(low(T[b])) && !used[i].has(b)) { b++; if (/[,;:.]$/.test(o.w[b - 1].text)) break; }
        const n = b - a + (part.length > 1 ? 1 : 0); if (n < 2) { if (a === T.length - 1 && T[a].length > 1 && !/[,;:.]$/.test(o.w[a].text)) { const j = below(i), z = []; if (j >= 0) for (let q = 0; q < Math.min(4, O[j].w.length) && isCap(O[j].w[q].text) && SYL.test(low(O[j].w[q].text)) && (T[a] === T[a].toUpperCase()) === (O[j].w[q].text === O[j].w[q].text.toUpperCase()); q++) z.push(q); if (z.length > 1) { take(i, [a], 'name'); take(j, z, 'name'); } } continue; } const up = T[a] === T[a].toUpperCase() && T[a].length > 1, phrase = low(T.slice(a, b).join(' ')); if (NOTNAME.test(phrase)) { a = b - 1; continue; }
        const pv = a > 0 ? T[a - 1] : ''; if (pv && isCap(pv) && !/[:,.;|]$/.test(o.w[a - 1].text) && !HON.has(low(pv))) { a = b - 1; continue; } if (n === 2 && !up && f === T[a].toLowerCase() && !/^(?:le|ho|ta|la|to|mai|lam|cao|ha|chu|an)$/.test(f) === false) continue;
        take(i, Array.from({ length: b - a }, (_, k) => a + k), 'name'); a = b - 1;
      }
      for (let a = 0; a + 1 < T.length; a++) if (/^(?:mẹ|bố|cô|chú|anh|chị|bác|ông|bà|dì|cậu|thầy)$/i.test(T[a]) && isCap(T[a + 1]) && T[a + 1] !== T[a + 1].toUpperCase() && SYL.test(low(T[a + 1])) && !used[i].has(a + 1)) take(i, [a + 1], 'name');
    });
    return hits.map(h => { const o = O[h.i], ws = h.idx.map(k => o.w[k]); return { cat: h.cat, line: h.i, words: ws, text: ws.map(w => w.text).join(' ') }; });
  }
  const boxOf = ws => { const b = ws.map(w => w.bbox); const x = Math.min(...b.map(q => q.x0)), y = Math.min(...b.map(q => q.y0)); return { x, y, w: Math.max(...b.map(q => q.x1)) - x, h: Math.max(...b.map(q => q.y1)) - y }; };

  // ---- Đo góc nghiêng bằng cách tìm hướng các dòng chữ xếp thẳng hàng nhất ----
  function skew(cv) {
    const k = Math.min(1, 700 / Math.max(cv.width, cv.height)), w = Math.max(8, Math.round(cv.width * k)), h = Math.max(8, Math.round(cv.height * k)), c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h); for (let i = 0; i < g.length; i++) g[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
    const P = []; for (let y = 1; y < h - 1; y++) for (let i = 2; i < w - 2; i++) { const q = y * w + i, e = Math.abs(g[q] - g[q + 1]); if (e < 26) continue; const e2 = Math.abs(g[q - 1] - g[q]) + Math.abs(g[q + 1] - g[q + 2]); if (e2 < 12) continue; P.push(i, y); } // chữ có nhiều nét dọc sát nhau
    if (P.length < 400) return 0; const st = Math.max(1, Math.floor(P.length / 2 / 9000)), R = Math.hypot(w, h);
    const score = a => { const s = Math.sin(a * Math.PI / 180), co = Math.cos(a * Math.PI / 180), H = new Float32Array(Math.ceil(R * 2) + 4); let n = 0; for (let i = 0; i < P.length; i += 2 * st) { H[Math.round(P[i + 1] * co - P[i] * s + R)]++; n++; } let v = 0; for (let i = 1; i < H.length; i++) v += (H[i] - H[i - 1]) ** 2; return v / n; };
    let best = 0, bs = score(0) * 1.06; for (let a = -32; a <= 32; a += 1) { const v = score(a); if (v > bs) { bs = v; best = a; } } const c0 = best; for (let a = c0 - .75; a <= c0 + .75; a += .25) { const v = score(a); if (v > bs) { bs = v; best = a; } }
    return best;
  }
  function rotated(cv, deg) { const r = -deg * Math.PI / 180, s = Math.abs(Math.sin(r)), c = Math.abs(Math.cos(r)), o = document.createElement('canvas'); o.width = Math.ceil(cv.width * c + cv.height * s); o.height = Math.ceil(cv.width * s + cv.height * c); const x = o.getContext('2d'); x.fillStyle = '#fff'; const px = cv.getContext('2d').getImageData(0, 0, 1, 1).data; x.fillStyle = `rgb(${px[0]},${px[1]},${px[2]})`; x.fillRect(0, 0, o.width, o.height); x.imageSmoothingQuality = 'high'; x.translate(o.width / 2, o.height / 2); x.rotate(r); x.drawImage(cv, -cv.width / 2, -cv.height / 2); return o; }
  // Chữ mờ, nền hoa văn, nền tối: kéo tương phản theo từng vùng, chữ luôn thành đen trên nền trắng
  function sharpen(cv) {
    const w = cv.width, h = cv.height, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(cv, 0, 0); const im = x.getImageData(0, 0, w, h), d = im.data, W1 = w + 1, I = new Float64Array(W1 * (h + 1)), J = new Float64Array(W1 * (h + 1)), g = new Float32Array(w * h);
    for (let y = 0; y < h; y++) { let a = 0, b = 0; for (let i = 0; i < w; i++) { const q = y * w + i, v = g[q] = d[q * 4] * .4 + d[q * 4 + 1] * .5 + d[q * 4 + 2] * .1; a += v; b += v * v; I[(y + 1) * W1 + i + 1] = I[y * W1 + i + 1] + a; J[(y + 1) * W1 + i + 1] = J[y * W1 + i + 1] + b; } }
    const R = Math.max(14, Math.round(Math.max(w, h) / 45)); for (let y = 0; y < h; y++) { const t = Math.max(0, y - R), u = Math.min(h, y + R + 1); for (let i = 0; i < w; i++) { const a = Math.max(0, i - R), b = Math.min(w, i + R + 1), n = (b - a) * (u - t), S = F => F[u * W1 + b] - F[t * W1 + b] - F[u * W1 + a] + F[t * W1 + a], m = S(I) / n, sd = Math.sqrt(Math.max(0, S(J) / n - m * m)), q = y * w + i; let z = (g[q] - m) / (sd + 9); if (m < 105) z = -z; const v = Math.max(0, Math.min(255, 228 + z * 88)); d[q * 4] = d[q * 4 + 1] = d[q * 4 + 2] = v; } }
    x.putImageData(im, 0, 0); return c;
  }
  // ---- Bộ đọc chữ, giữ lại dùng cho ảnh sau để nhanh hơn ----
  let wk = null, wkT = 0; const prog = { fn: null };
  async function worker() { clearTimeout(wkT); if (!wk) wk = Tesseract.createWorker('vie+eng', 1, { ...TESS_OPTS, logger: m => { if (m.status === 'recognizing text' && prog.fn) prog.fn(m.progress); } }).catch(e => { wk = null; throw e; }); return wk; }
  const release = () => { clearTimeout(wkT); wkT = setTimeout(async () => { const w = wk; wk = null; try { (await w).terminate(); } catch { } }, 90000); };
  const conf = w => w.confidence ?? w.conf ?? 80;
  async function ocr(cv) { const w = await worker(); try { const { data } = await w.recognize(cv); return (data.lines || []).map(l => ({ text: l.text, bbox: l.bbox, words: (l.words || []).filter(q => q.text && q.text.trim() && conf(q) > 12) })).filter(l => l.words.length).map(l => ({ ...l, bbox: { x0: Math.min(...l.words.map(q => q.bbox.x0)), y0: Math.min(...l.words.map(q => q.bbox.y0)), x1: Math.max(...l.words.map(q => q.bbox.x1)), y1: Math.max(...l.words.map(q => q.bbox.y1)) } })); } catch (e) { wk = null; throw e; } finally { release(); } }
  const good = ls => ls.reduce((n, l) => n + l.words.filter(w => conf(w) > 60 && /[\p{L}\d]{2}/u.test(w.text)).length, 0);
  // Đọc cả ảnh. Trả về dòng chữ theo toạ độ ảnh gốc, kèm góc nghiêng
  async function read(cv, opt = {}) {
    if (opt.tick) prog.fn = p => opt.tick(Math.round(p * 100));
    const out = { lines: [], angle: 0 }; if (!window.Tesseract) { out.failed = true; return out; }
    try {
      const M = Math.max(cv.width, cv.height), k = Math.min(3, Math.max(M > 2600 ? 2600 / M : 1, 2200 / M)), up = document.createElement('canvas'); up.width = Math.round(cv.width * k); up.height = Math.round(cv.height * k); const x = up.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, up.width, up.height);
      const ang = opt.noSkew ? 0 : skew(up), src = Math.abs(ang) >= 1 ? rotated(up, ang) : up; out.angle = Math.abs(ang) >= 1 ? ang : 0;
      let ls = await ocr(src); const g1 = good(ls); const all = ls.reduce((n, l) => n + l.words.length, 0);
      const l2 = opt.fast && all && g1 / all > .85 ? null : await ocr(sharpen(src)); out.two = !!l2; const g2 = l2 ? good(l2) : -1; out.sets = [ls]; if (l2) out.sets.push(l2); if (g2 > g1) ls = l2;
      const r = out.angle * Math.PI / 180, cs = Math.cos(r), sn = Math.sin(r), back = b => { if (!out.angle) return { x0: b.x0 / k, y0: b.y0 / k, x1: b.x1 / k, y1: b.y1 / k }; const X = [], Y = []; [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]].forEach(([px, py]) => { const a = px - src.width / 2, c = py - src.height / 2; X.push((a * cs - c * sn + up.width / 2) / k); Y.push((a * sn + c * cs + up.height / 2) / k); }); return { x0: Math.min(...X), y0: Math.min(...Y), x1: Math.max(...X), y1: Math.max(...Y) }; };
      out.back = back; out.lines = ls;
    } catch (e) { console.warn('OCR', e); out.failed = true; }
    return out;
  }
  // Kết quả thô của Tesseract -> dòng chữ
  const fromTess = d => (d.lines || []).map(l => ({ text: l.text, bbox: l.bbox, words: (l.words || []).filter(q => q.text && q.text.trim()) })).filter(l => l.words.length);
  // Chữ trong PDF: gom các mảnh cùng dòng rồi dùng chung bộ nhận diện
  function fromPdf(items) {
    const L = []; items.filter(t => t.str.trim() && t.h > 0).sort((a, b) => a.y - b.y || a.x - b.x).forEach(t => { const l = L.find(l => Math.abs(l.y - t.y) < Math.max(l.h, t.h) * .5); if (l) l.p.push(t); else L.push({ y: t.y, h: t.h, p: [t] }); });
    return L.map(l => { const words = []; l.p.sort((a, b) => a.x - b.x).forEach(t => { const re = /\S+/g; let m; while ((m = re.exec(t.str))) { const a = t.x + t.w * m.index / t.str.length, b = t.x + t.w * (m.index + m[0].length) / t.str.length, z = words[words.length - 1]; if (z && a - z.bbox.x1 < t.h * .12) { z.text += m[0]; z.bbox.x1 = b; } else words.push({ text: m[0], bbox: { x0: a, y0: t.y, x1: b, y1: t.y + t.h } }); } }); return { words, bbox: { x0: words[0].bbox.x0, y0: l.y, x1: words[words.length - 1].bbox.x1, y1: l.y + l.h } }; });
  }
  const textOf = r => (r.lines || []).map(l => l.words.map(w => w.text).join(' ')).join('\n').trim();
  // Văn bản dán vào: giả lập toạ độ theo dòng để dùng chung bộ nhận diện
  function text(raw) {
    if (raw.length > 60000) return []; const lines = []; let y = 0, base = 0; // dấu phẩy dính liền, chấm phẩy, tab là ranh giới cột (CSV), trừ dấu phẩy hàng nghìn
    for (const row of raw.split('\n')) for (const ln of row.split(/(?<=[;\t])|(?<=,)(?=\S)(?!(?<=\d,)\d{3}(?!\d))/)) { const words = []; const re = /\S+/g; let m; while ((m = re.exec(ln))) words.push({ text: m[0], at: base + m.index, bbox: { x0: m.index * 9, y0: y, x1: (m.index + m[0].length) * 9, y1: y + 16 } }); if (words.length) lines.push({ text: ln, words, bbox: { x0: words[0].bbox.x0, y0: y, x1: words[words.length - 1].bbox.x1, y1: y + 16 } }); y += 24; base += ln.length + 1; }
    return analyze(lines, []).map(h => { const a = h.words[0], b = h.words[h.words.length - 1]; let start = a.at, end = b.at + b.text.length; while (end > start && /[,;:.!?)\]"']/.test(raw[end - 1])) end--; while (start < end && /[("'\[]/.test(raw[start])) start++; if (/^(phone|cccd|bank)$/.test(h.cat)) { const n = raw.slice(start, end).match(/\+?\d(?:[ .\-]?\d){7,}/); if (n) { start += n.index; end = start + n[0].length; } } return { cat: h.cat, start, end }; }).filter(x => x.end > x.start); // số thì chỉ lấy đúng dãy số, không lấy cả chữ đi sau
  }
  const mask = t => typeof maskPreview === 'function' ? maskPreview(t) : t;
  // Thay cho bộ đọc cũ: cùng kiểu kết quả, thêm danh sách chữ để chạm vào là che
  async function detect(cv, opt) {
    prog.fn = opt && opt.quiet ? null : p => setScanProgress(true, 'Đang đọc chữ', Math.round(70 + p * 25)); const r = opt && opt.pre ? opt.pre : await read(cv, opt); prog.fn = null; const out = []; if (r.failed) { out.failed = true; return out; }
    const push = (cat, ws) => { const parts = []; if (Math.abs(r.angle) < 3) parts.push(ws); else ws.forEach(w => { const p = parts[parts.length - 1]; if (p && w.bbox.x1 - p[0].bbox.x0 < (w.bbox.y1 - w.bbox.y0) * 4) p.push(w); else parts.push([w]); }); parts.forEach(p => { const b = boxOf(p), q = r.back({ x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h }), z = { cat, src: 'ocr', sample: mask(p.map(w => w.text).join(' ')), x: q.x0, y: q.y0, w: q.x1 - q.x0, h: q.y1 - q.y0 }; const o = out.find(o => { const ix = Math.max(0, Math.min(o.x + o.w, z.x + z.w) - Math.max(o.x, z.x)), iy = Math.max(0, Math.min(o.y + o.h, z.y + z.h) - Math.max(o.y, z.y)), a = Math.min(o.w * o.h, z.w * z.h), sw = Math.min(o.h, z.h); return ix * iy > .4 * a || (o.cat === z.cat && iy > .6 * sw && Math.max(o.x, z.x) - Math.min(o.x + o.w, z.x + z.w) < sw * .7); }); if (o && Math.max(o.h, z.h) < 2.2 * Math.min(o.h, z.h)) { const x = Math.min(o.x, z.x), y = Math.min(o.y, z.y); o.w = Math.max(o.x + o.w, z.x + z.w) - x; o.h = Math.max(o.y + o.h, z.y + z.h) - y; o.x = x; o.y = y; if (z.sample.length > o.sample.length) o.sample = z.sample; if (z.cat === 'vault' || o.cat === 'other') o.cat = z.cat; } else out.push(z); }); };
    r.sets.forEach(s => analyze(s, vaultItems).forEach(h => push(h.cat, h.words)));
    out.words = r.lines.flatMap((l, li) => l.words.filter(w => conf(w) > 40 && /[\p{L}\d]/u.test(w.text)).map(w => { const q = r.back(w.bbox); return { t: w.text, line: li, x: q.x0, y: q.y0, w: q.x1 - q.x0, h: q.y1 - q.y0 }; })); out.angle = r.angle; out.lines = r.lines.map(l => l.words.map(w => w.text).join(' '));
    return out;
  }
  return { fromPdf, fromTess, textOf, text, analyze, detect, read, skew, rotated, sharpen, low, bare, boxOf, HO };
})();
window.PXR = PXR;
detectSensitiveTextOCR = (cv, opt) => PXR.detect(cv, opt);
