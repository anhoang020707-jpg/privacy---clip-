// Privex: đăng nhập, quên mật khẩu và đồng bộ nhiều thiết bị qua Supabase
// Mỗi máy nhớ bản đồng bộ gần nhất (base). Khi hai máy cùng sửa, thay đổi được GỘP thay vì ghi đè.
(function () {
  const sb = window.privacyClipSupabase;
  if (!sb) return console.error('cloud-sync: chưa khởi tạo Supabase');

  const orig = { register: handleRegister, login: handleLogin, save: saveUsersDB, logout: logoutUser, changePw: changeMasterPassword, enter: enterWorkspace };
  const FIELDS = ['gmail', 'profile', 'stats', 'games', 'streakV3', 'encVault', 'kickAt'];
  let sess = null;   // phiên đang đồng bộ: { uid, key, email, pass, pw, name }
  let next = null;   // phiên chờ, bắt đầu khi vào không gian làm việc
  let state = 'local', timer = null, chain = Promise.resolve(), lastTry = 0;

  const metaKey = k => 'pclip_sync_v2:' + k;
  function getMeta(u) { try { return JSON.parse(localStorage.getItem(metaKey(u)) || 'null'); } catch { return null; } }
  function setMeta(u, m) { if (m) localStorage.setItem(metaKey(u), JSON.stringify(m)); else localStorage.removeItem(metaKey(u)); }
  const canon = v => v === undefined ? 'null' : JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((o, i) => (o[i] = x[i], o), {}) : x);
  const same = (a, b) => canon(a) === canon(b);
  const CL_COUNTER = /^(stats\.(scans|masked)|streakV3\.xp|games\.st\.(plays|correct|wrong|score|time|by\..+))$/;
  const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
  function merge3(l, b, r, path = '') {
    if ((!path && same(l, r)) || same(r, b)) return l; if (same(l, b)) return r;
    if (l === undefined || l === null) return r; if (r === undefined || r === null) return l;
    if (isObj(l) && isObj(r)) { const o = {}; new Set([...Object.keys(r), ...Object.keys(l)]).forEach(k => { const v = merge3(l[k], isObj(b) ? b[k] : undefined, r[k], path ? path + '.' + k : k); if (v !== undefined) o[k] = v; }); return o; }
    if (Array.isArray(l) && Array.isArray(r)) {
      const seen = new Set(), u = [...r, ...l].filter(x => { const c = canon(x); return seen.has(c) ? false : seen.add(c); });
      return /^games\.rec\./.test(path) ? u.sort((x, y) => (y.score || 0) - (x.score || 0)).slice(0, 10) : /claimed$/.test(path) ? u : l;
    }
    if (typeof l === 'number' && typeof r === 'number') return CL_COUNTER.test(path) && typeof b === 'number' ? Math.max(l, r, l + r - b) : Math.max(l, r);
    if (typeof l === 'boolean' && typeof r === 'boolean' && /^(streakV3)/.test(path)) return l || r;
    if (/lastCompleted$/.test(path)) return l > r ? l : r;
    return l;
  }
  function mergeVault(L, B, R) {
    const m = a => new Map((a || []).map(x => [String(x.id), x])), l = m(L), b = m(B), r = m(R), out = [];
    new Set([...r.keys(), ...l.keys()]).forEach(id => {
      const x = l.get(id), y = b.get(id), z = r.get(id), v = same(x, y) ? z : same(z, y) ? x : (x || z);
      if (v && !out.some(o => !o.kind && !v.kind && o.label === v.label && o.value === v.value)) out.push(v);
    });
    return out;
  }
  const tryDec = async (enc, pw) => { try { return enc ? await decryptVaultData(enc, pw) : null; } catch { return null; } };


  const pick = (rec, name) => { const o = { username: name }; FIELDS.forEach(k => { if (rec[k] !== undefined && rec[k] !== null) o[k] = rec[k]; }); return JSON.parse(JSON.stringify(o)); };
  const cleanRow = d => pick(d || {}, (d || {}).username);
  const weakPw = p => p.length < 8 || pwChecks(p).filter(c => c[0]).length < 3;
  // Gmail và hồ sơ (tên, tuổi, nghề, ảnh đại diện…) được mã hoá bằng mật khẩu trước khi gửi lên bảng vaults
  async function seal(d, pw) { const { gmail, profile, ...rest } = d; return { ...rest, v: 3, priv: await encryptVaultData({ gmail, profile }, pw) }; }
  async function openRow(raw, pws) { // null = mật khẩu này không mở được
    raw = raw || {}; if (!raw.priv) return { data: cleanRow(raw), legacy: true };
    for (const pw of pws) { const p = pw && await tryDec(raw.priv, pw); if (p) return { data: cleanRow({ ...raw, ...p }), legacy: false }; }
    return null;
  }
  const offErr = m => Object.assign(new Error(m || 'Không kết nối được máy chủ.'), { offline: true });
  const isNet = e => !!e && (!navigator.onLine || e.name === 'AuthRetryableFetchError' || e.status === 0 || e.status >= 500 || /fetch|network|load failed/i.test(e.message || ''));

  // Supabase chỉ nhận chuỗi dẫn xuất, không nhận mật khẩu chính (thứ dùng để giải mã két)
  async function cloudPass(email, password) {
    if (!window.crypto || !crypto.subtle) throw new Error('Cần mở ứng dụng bằng https hoặc localhost.');
    const enc = new TextEncoder();
    const k = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('privacyclip:' + email), iterations: 310000 }, k, 256);
    return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, '0')).join('');
  }

  // ---- Bảng vaults: updated_at dùng làm số phiên bản để phát hiện máy khác đã lưu trước ----
  async function run(q) {
    let tm; const r = await Promise.race([q, new Promise((_, no) => { tm = setTimeout(() => no(offErr()), 15000); })]).finally(() => clearTimeout(tm));
    if (r.error && r.error.code !== '23505') { console.warn('[Đồng bộ]', r.error); throw Object.assign(offErr('Máy chủ báo lỗi: ' + r.error.message), { raw: r.error }); }
    return r;
  }
  const getRow = async uid => (await run(sb.from('vaults').select('data,updated_at').eq('user_id', uid).maybeSingle())).data;
  const getVer = async uid => (await run(sb.from('vaults').select('updated_at').eq('user_id', uid).maybeSingle())).data;
  async function putRow(uid, data, ver) { // trả về phiên bản mới, hoặc null nếu máy khác đã lưu trước
    const row = { data, updated_at: new Date().toISOString() };
    if (ver === undefined) { const r = await run(sb.from('vaults').insert({ user_id: uid, ...row }).select('updated_at')); return r.error ? null : r.data[0].updated_at; }
    const q = sb.from('vaults').update(row).eq('user_id', uid);
    const r = await run((ver === null ? q.is('updated_at', null) : q.eq('updated_at', ver)).select('updated_at'));
    return r.data && r.data.length ? r.data[0].updated_at : null;
  }
  async function ensureAuth(S) {
    const { data } = await sb.auth.getSession();
    if (data && data.session && data.session.user.id === S.uid) return true;
    const r = await sb.auth.signInWithPassword({ email: S.email, password: S.pass });
    if (r.error) { if (isNet(r.error) || r.error.status === 429) throw offErr(); return false; }
    if (await needCode()) { if (S.noCode) throw offErr('Cần nhập mã 2 bước.'); if (!await passMfa()) { S.noCode = true; throw offErr('Cần nhập mã 2 bước.'); } }
    return true;
  }

  // ---- Xác minh 2 bước (ứng dụng tạo mã 6 số) ----
  const mfa = () => sb.auth.mfa;
  async function needCode() { if (!mfa()) return false; const { data } = await mfa().getAuthenticatorAssuranceLevel(); return !!data && data.nextLevel === 'aal2' && data.currentLevel !== 'aal2'; }
  async function passMfa() {
    if (!await needCode()) return true;
    const { data } = await mfa().listFactors(), f = (data && data.totp) || []; if (!f.length) return true;
    return new Promise(done => {
      const ask = msg => {
        openCustomModal({ title: 'Nhập mã 2 bước', body: 'Mở ứng dụng tạo mã trên điện thoại và nhập 6 số của Privex.', extraHtml: `<input id="mfa-code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" class="pf-in otp" aria-label="Mã 6 số">${msg ? `<p class="auth-err">${msg}</p>` : ''}`, confirmText: 'Xác nhận', onCancel: () => done(false),
          onConfirm: async () => { const code = gE('mfa-code').value.trim(); for (const x of f) { const r = await mfa().challengeAndVerify({ factorId: x.id, code }); if (!r.error) return done(true); if (isNet(r.error)) return ask('Không kết nối được máy chủ.'); } ask('Mã không đúng. Mã đổi sau mỗi 30 giây.'); } });
        const inp = gE('mfa-code'); inp.focus(); inp.onkeydown = ev => { if (ev.key === 'Enter') gE('modal-confirm').click(); };
      }; ask('');
    });
  }
  window.renderMfa = async function () {
    const box = gE('mfa-box'); if (!box) return;
    if (!sess || !mfa()) { box.innerHTML = '<p class="hint">Đăng nhập bằng Gmail và có mạng để dùng.</p>'; return; }
    const { data, error } = await mfa().listFactors(); if (error) { box.innerHTML = '<p class="hint">Chưa kết nối được máy chủ.</p>'; return; }
    const on = (data.totp || []);
    box.innerHTML = on.length ? `<p class="note note-ok">Đang bật trên ${on.length} thiết bị tạo mã.</p><div class="row"><button class="btn" data-h-click="mfaAdd">Thêm thiết bị dự phòng</button><button class="btn" data-h-click="mfaOff">Tắt</button></div>` : '<p class="hint">Nên quét mã bằng hai điện thoại. Mất thiết bị tạo mã mà không có dự phòng thì bạn không đăng nhập được nữa.</p><button class="btn btn-main" data-h-click="mfaAdd">Bật xác minh 2 bước</button>';
  };
  H.mfaAdd = async () => {
    const old = await mfa().listFactors(); for (const f of ((old.data && old.data.all) || []).filter(x => x.status === 'unverified')) await mfa().unenroll({ factorId: f.id });
    const { data, error } = await mfa().enroll({ factorType: 'totp', friendlyName: 'Privex ' + Date.now().toString(36), issuer: 'Privex' });
    if (error) return showToast('Chưa bật được: ' + error.message, 'error');
    const ask = msg => { openCustomModal({ title: 'Quét mã bằng ứng dụng tạo mã', body: 'Mở Google Authenticator hoặc ứng dụng tương tự, quét mã này rồi nhập 6 số hiện ra.', extraHtml: `<img alt="Mã QR để cài xác minh 2 bước" class="mfa-qr" id="mfa-qr"><p class="hint">Không quét được? Nhập tay: <code id="mfa-sec"></code></p><input id="mfa-code" inputmode="numeric" maxlength="6" class="pf-in otp" aria-label="Mã 6 số">${msg ? `<p class="auth-err">${msg}</p>` : ''}`, confirmText: 'Bật', onCancel: () => { mfa().unenroll({ factorId: data.id }); },
      onConfirm: async () => { const r = await mfa().challengeAndVerify({ factorId: data.id, code: gE('mfa-code').value.trim() }); if (r.error) return ask('Mã không đúng, thử lại.'); showToast('Đã bật xác minh 2 bước.', 'success'); renderMfa(); } });
      gE('mfa-qr').src = data.totp.qr_code; gE('mfa-sec').textContent = data.totp.secret; };
    ask('');
  };
  H.mfaOff = () => openCustomModal({ title: 'Tắt xác minh 2 bước?', body: 'Tài khoản sẽ chỉ còn mật khẩu bảo vệ.', confirmText: 'Tắt', onConfirm: async () => { if (!await passMfa()) return; const { data } = await mfa().listFactors(); for (const f of data.totp) { const r = await mfa().unenroll({ factorId: f.id }); if (r.error) return showToast('Chưa tắt được: ' + r.error.message, 'error'); } showToast('Đã tắt xác minh 2 bước.', 'info'); renderMfa(); } });
  // Đăng xuất mọi máy khác: ghi mốc mới lên máy chủ, máy nào thấy mốc lạ thì tự đăng xuất
  H.logoutOthers = async () => {
    const S = sess; if (!S) return showToast('Đăng nhập bằng Gmail và có mạng để dùng.', 'warn');
    const db = getUsersDB(); db[S.key].kickAt = Date.now(); orig.save(db);
    try { await sb.auth.signOut({ scope: 'others' }); } catch { }
    showToast(await sync() ? 'Các máy khác sẽ bị đăng xuất trong khoảng 15 giây khi có mạng.' : 'Chưa gửi được, app sẽ tự thử lại khi có mạng.', 'info');
  };

  // ---- Cửa sổ còn giữ mật khẩu cũ không được ghi đè (các tab dùng chung bản lưu trên máy) ----
  const OLD_PW = 'Mật khẩu đã được đổi ở cửa sổ hoặc thiết bị khác. Hãy đăng nhập lại.';
  async function staleHere(S) { // tab khác trên máy này đã đăng nhập bằng mật khẩu mới
    const h = (getUsersDB()[S.key] || {}).passHash; if (!h || S.oldPw || h === S.okHash) return false;
    if (await passMatches(S.pw, S.key, h)) { S.okHash = h; return false; }
    return true;
  }
  async function staleServer(S) { // máy chủ đang giữ dữ liệu khoá bằng mật khẩu khác
    const row = await getRow(S.uid); if (!row || row.updated_at === S.fix) return false;
    const d = row.data || {}, pws = [S.pw, S.oldPw];
    if (d.priv) return !await openRow(d, pws);
    if (!d.encVault) return false;
    for (const pw of pws) if (pw && await tryDec(d.encVault, pw)) return false;
    return true;
  }

  // ---- Đồng bộ (mỗi lúc một việc) ----
  function lock(fn) { const p = chain.then(fn); chain = p.catch(() => { }); return p; }
  function setState(s) { state = s; renderPill(); }
  function schedule(ms = 1500) { if (!sess) return; clearTimeout(timer); timer = setTimeout(() => sync(), ms); }
  function sync(manual) {
    const S = sess; if (!S) return Promise.resolve(false); lastTry = Date.now();
    return lock(() => doSync(S)).then(ok => { if (manual && sess === S) showToast(ok ? 'Đã đồng bộ với các thiết bị khác.' : 'Chưa đồng bộ xong, ứng dụng sẽ tự thử lại.', ok ? 'success' : 'warn'); return ok; })
      .catch(e => { if (sess === S) setState('offline'); if (!e.offline) console.error(e); if (manual) showToast('Chưa đồng bộ được: ' + e.message, 'warn'); return false; });
  }
  function kick(msg) { end(); logoutUser(); showToast(msg, 'warn'); }
  async function doSync(S) {
    if (await staleHere(S)) { if (sess === S) kick(OLD_PW); return false; }
    if (!await ensureAuth(S)) { if (sess === S) kick('Mật khẩu đã được đổi trên thiết bị khác. Hãy đăng nhập lại.'); return false; }
    for (let i = 0; i < 6; i++) {
      const meta = getMeta(S.key), rec = getUsersDB()[S.key]; if (!meta || !rec) return false;
      const mine = pick(rec, S.name);
      if (!same(mine, meta.base) || meta.legacy) {
        if (sess === S) setState('syncing');
        if (await staleServer(S)) { if (sess === S) kick(OLD_PW); return false; }
        const v = await putRow(S.uid, await seal(mine, S.pw), meta.version);
        if (v !== null) { setMeta(S.key, { ...meta, version: v, base: mine, legacy: false }); continue; }
      } else {
        const v = await getVer(S.uid);
        if (v && v.updated_at === meta.version) { if (sess === S) setState('synced'); return true; }
      }
      const row = await getRow(S.uid);
      if (!row) {
        try { const v = await putRow(S.uid, await seal(mine, S.pw)); if (v !== null) setMeta(S.key, { ...meta, version: v, base: mine, legacy: false }); continue; }
        catch (e) { if (!e.raw || e.raw.code !== '23503') throw e; setMeta(S.key, null); if (sess === S) kick('Tài khoản này đã bị xóa khỏi máy chủ.'); return false; }
      }
      if (sess !== S) return false; // đã đăng xuất: giữ bản trên máy, lần đăng nhập sau sẽ gộp
      if (!await applyRow(S, row)) return false;
    }
    schedule(3000); return false;
  }
  // Nhận bản mới từ máy khác khi đang làm việc
  async function applyRow(S, row) {
    const pw = currentMasterPassword, meta = getMeta(S.key), base = meta.base || {}, op = await openRow(row.data, [pw, S.oldPw]), theirs = op && op.data;
    if (sess !== S || pw !== currentMasterPassword) return false;
    if (!op) { kick('Mật khẩu đã được đổi trên thiết bị khác. Hãy đăng nhập lại.'); return false; }
    if ((theirs.kickAt || 0) > (getUsersDB()[S.key].kickAt || 0)) { const d = getUsersDB(); d[S.key].kickAt = theirs.kickAt; orig.save(d); kick('Bạn đã chọn đăng xuất mọi máy khác. Hãy đăng nhập lại.'); return false; }
    const dec = async e => await tryDec(e, pw) || (S.oldPw ? await tryDec(e, S.oldPw) : null);
    const rv = await dec(theirs.encVault), bv = await dec(base.encVault);
    if (sess !== S || pw !== currentMasterPassword) return false;
    if (theirs.encVault && !rv) { kick('Mật khẩu đã được đổi trên thiết bị khác. Hãy đăng nhập lại.'); return false; }
    const db = getUsersDB(), rec = db[S.key], mine = pick(rec, S.name), noV = o => { const c = { ...o }; delete c.encVault; return c; };
    const m = merge3(noV(mine), noV(base), noV(theirs)), oldPf = canon({ ...(rec.profile || {}), lastLogin: 0 }), inRam = buildVaultPayload();
    let mv = inRam, save = false; m.encVault = mine.encVault;
    if (rv) { mv = mergeVault(inRam, bv, rv); if (same(mv, rv) && !S.oldPw) m.encVault = theirs.encVault; else save = true; }
    FIELDS.forEach(k => { if (m[k] === undefined) delete rec[k]; else rec[k] = m[k]; });
    S.name = theirs.username || S.name;
    orig.save(db); setMeta(S.key, { ...meta, version: row.updated_at, base: theirs, legacy: op.legacy });
    if (!same(mv, inRam)) {
      const keys = canon(aiKeyStore); splitVaultPayload(mv); renderVaultList();
      if (canon(aiKeyStore) !== keys) { renderAiKeyManager(); refreshRelayProviderOptions(); }
    }
    if (canon({ ...(rec.profile || {}), lastLogin: 0 }) !== oldPf) applyProfile();
    refreshOverviewStats(); renderPersonalCard();
    if (save) await persistVaultToStorage();
    return true;
  }
  function begin(S) { sess = S; setState(S.offline ? 'offline' : 'synced'); schedule(800); }
  function end() { clearTimeout(timer); sess = null; setState('local'); }

  window.saveUsersDB = function (db) { orig.save(db); schedule(); };
  // Mã hoá két mất một lúc: đọc lại dữ liệu ngay trước khi ghi để không đè lên bản vừa nhận từ máy khác
  window.persistVaultToStorage = async function () {
    if (!currentUser || !currentMasterPassword) return;
    const u = currentUser, pw = currentMasterPassword;
    if (sess && sess.key === u && await staleHere(sess)) return kick(OLD_PW);
    for (; ;) {
      const plain = buildVaultPayload(), enc = await encryptVaultData(plain, pw);
      if (currentUser !== u || currentMasterPassword !== pw) return;
      if (!same(plain, buildVaultPayload())) continue;
      const db = getUsersDB(); if (!db[u]) return;
      db[u].encVault = enc; saveUsersDB(db); return;
    }
  };
  window.enterWorkspace = async function (username, password) {
    end(); await orig.enter(username, password); renderPill();
    const S = next; next = null; if (S && S.key === username) begin(S);
  };

  // ---- Đăng ký ----
  window.handleRegister = async function (e) {
    e.preventDefault();
    if (REG.step < 3 || ![1, 2, 3].every(s => regValidate(s))) return orig.register(e);
    const username = gE('reg-user').value.trim().toLowerCase(), email = normGmail(gE('reg-gmail').value), password = gE('reg-pass').value, btn = gE('reg-submit');
    let S, exists = null;
    try {
      authBusy(btn, true, 'Đang tạo tài khoản…'); await chain;
      if (await pwLeaked(password)) return authErr('reg-err-3', 'Mật khẩu này từng xuất hiện trong các vụ lộ dữ liệu. Hãy chọn mật khẩu khác.');
      const pass = await cloudPass(email, password), { data, error } = await sb.auth.signUp({ email, password: pass });
      // Gmail đã đăng ký (thường do bấm lại lần hai): đúng mật khẩu thì đăng nhập luôn thay vì báo lỗi
      if (error && /already/i.test(error.code + error.message)) exists = (await sb.auth.signInWithPassword({ email, password: pass })).error ? 'wrong' : 'ok';
      else if (error) return authErr('reg-err-3', isNet(error) ? 'Không kết nối được máy chủ. Đăng ký cần có mạng.' : error.message);
      else if (!data.session) return authErr('reg-err-3', 'Hãy tắt "Confirm email" trong Supabase rồi thử lại.');
      else S = { uid: data.user.id, key: username, email, pass, pw: password, name: username };
    } catch (err) { return authErr('reg-err-3', err.message); }
    finally { authBusy(btn, false); }
    if (exists) {
      switchAuthMode('login'); gE('login-user').value = email; gE('login-pass').value = exists === 'ok' ? password : '';
      if (exists === 'wrong') return authErr('login-err', 'Gmail này đã đăng ký trước đó. Hãy nhập mật khẩu đã đặt, hoặc bấm "Quên mật khẩu".');
      await window.handleLogin(e); if (currentUser) showToast('Gmail này đã đăng ký từ trước nên ứng dụng đưa bạn vào tài khoản đó.', 'info');
      return;
    }
    await orig.register(e);
    const rec = getUsersDB()[username]; if (!rec) return;
    // Hộp thoại thành công: chỉ còn một nút để không rơi lại vào biểu mẫu đăng ký
    const cancel = gE('modal-cancel'); cancel.classList.add('hidden');
    gE('modal-confirm').addEventListener('click', () => cancel.classList.remove('hidden'), { once: true });
    gE('modal-confirm').textContent = 'Vào ứng dụng'; gE('modal-extra').innerHTML = '';
    gE('modal-body').textContent = 'Tài khoản đã lưu trên máy chủ. Trên thiết bị khác, hãy đăng nhập bằng ' + email + ' và mật khẩu vừa đặt. Nếu quên mật khẩu, mã xác nhận sẽ được gửi về Gmail này.';
    // Chưa lưu được cũng không sao: base rỗng nên lần đồng bộ đầu sẽ gửi lên
    setMeta(username, { uid: S.uid, base: null }); next = S;
    lock(async () => { const d = pick(rec, username), v = await putRow(S.uid, await seal(d, password)); if (v !== null && !(getMeta(username) || {}).version) setMeta(username, { uid: S.uid, version: v, base: d }); }).catch(() => { });
  };

  const askDrop = () => new Promise(done => openCustomModal({ title: 'Két không mở được', body: 'Két trên máy chủ đang khoá bằng một mật khẩu cũ. Bạn có thể vào tài khoản với két trống, hoặc hủy để giữ nguyên dữ liệu.', confirmText: 'Vào với két trống', onConfirm: () => done(true), onCancel: () => done(false) }));

  // ---- Đăng nhập ----
  window.handleLogin = async function (e) {
    e.preventDefault(); if (lockoutTimer) return;
    const input = gE('login-user').value.trim().toLowerCase(), password = gE('login-pass').value, btn = gE('login-btn');
    if (input === 'demo') return orig.login(e); // chỉ hiện lời nhắc, không đăng nhập
    authErr('login-err', '');
    let db = getUsersDB();
    const email = input.includes('@') ? normGmail(input) : normGmail((db[input] || {}).gmail);
    if (!email || !password) return authErr('login-err', 'Hãy nhập Gmail và mật khẩu.');
    try {
      authBusy(btn, true, 'Đang kiểm tra…'); await chain;
      const pass = await cloudPass(email, password);
      let key = Object.keys(db).find(k => normGmail(db[k].gmail) === email);
      const localOk = !!key && await passMatches(password, key, db[key].passHash);
      const remember = () => { loginFailCount = 0; if (gE('login-remember').checked) localStorage.setItem('pclip_last_user', key); else localStorage.removeItem('pclip_last_user'); gE('login-pass').value = ''; };
      const goOffline = async () => {
        if (!localOk) return authErr('login-err', 'Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.');
        const mt = getMeta(key); if (mt) next = { uid: mt.uid, key, email, pass, pw: password, name: (mt.base || {}).username || key, offline: true };
        remember(); await enterWorkspace(key, password); showToast('Đang ngoại tuyến: dùng bản lưu trên máy, sẽ tự đồng bộ khi có mạng.', 'warn');
      };
      let res = await sb.auth.signInWithPassword({ email, password: pass });
      if (isNet(res.error)) return await goOffline();
      if (res.error && res.error.status === 429) return authErr('login-err', 'Thử quá nhiều lần. Hãy đợi vài phút rồi đăng nhập lại.');
      // Tài khoản cũ chỉ có trên máy này: đưa lên đám mây ở lần đăng nhập đầu
      if (res.error && localOk && !getMeta(key)) res = await sb.auth.signUp({ email, password: pass });
      if (res.error || !res.data.session) { loginFailCount++; if (loginFailCount >= 5) startAuthLockout(); else authErr('login-err', `Sai Gmail hoặc mật khẩu (${loginFailCount}/5 lần).`); return; }
      if (!await passMfa()) { await sb.auth.signOut({ scope: 'local' }); return authErr('login-err', 'Cần mã 2 bước để đăng nhập.'); }
      const uid = res.data.user.id; let row;
      try { row = await getRow(uid); } catch (err) { if (localOk && isNet(err.raw || err) || err.offline && !err.raw && localOk) return await goOffline(); throw err; }
      db = getUsersDB();
      const op = row && await openRow(row.data, [password]);
      // Máy chủ đã nhận mật khẩu mà dữ liệu không mở được (bị ghi đè bằng mật khẩu cũ): cứu phần còn mở được
      const broken = !!row && (!op || !!op.data.encVault && !await tryDec(op.data.encVault, password));
      let theirs = op ? op.data : row ? cleanRow(row.data) : null;
      if (broken) {
        const here = (db[key] || {}).encVault;
        if (theirs.encVault && !await tryDec(theirs.encVault, password)) {
          if (await tryDec(here, password)) theirs.encVault = here;
          else {
            if (!await askDrop()) return authErr('login-err', 'Chưa đăng nhập. Dữ liệu trên máy chủ được giữ nguyên.');
            delete theirs.encVault;
          }
        }
        try { localStorage.setItem('pclip_hong:' + uid, JSON.stringify(row.data)); } catch { } // giữ bản hỏng, còn mật khẩu cũ thì vẫn mở được
      }
      const local = localOk ? db[key] : null;
      let rec = local || {}, meta = local && getMeta(key); if (broken || meta && meta.uid !== uid) meta = null;
      if (theirs) {
        const rv = await tryDec(theirs.encVault, password);
        if (theirs.encVault && !rv) throw new Error('két chưa mở được bằng mật khẩu này. Nếu vừa đổi mật khẩu, hãy mở ứng dụng có mạng trên máy đã đổi rồi thử lại.');
        const base = (meta && meta.base) || {}, name = theirs.username, mine = local ? pick(local, name) : {}, m = local ? merge3(mine, base, theirs) : { ...theirs };
        if (local && mine.encVault && !same(mine.encVault, theirs.encVault)) {
          const lv = await tryDec(mine.encVault, password), mv = lv && mergeVault(lv, await tryDec(base.encVault, password), rv || []);
          m.encVault = mv && !same(mv, rv) ? await encryptVaultData(mv, password) : theirs.encVault || mine.encVault;
        }
        if (!key) key = db[name] || !name ? (name || email.split('@')[0].replace(/[^a-z0-9_]/g, '')) + '_' + uid.slice(0, 4) : name;
        FIELDS.forEach(k => { if (m[k] === undefined) delete rec[k]; else rec[k] = m[k]; });
        if (!rec.profile && db[key] && normGmail(db[key].gmail) === email) rec.profile = db[key].profile; // vừa đặt lại mật khẩu: lấy hồ sơ còn lưu trên máy này
      } else if (!key) key = email.split('@')[0].replace(/[^a-z0-9_]/g, '') + '_' + uid.slice(0, 4);
      // Tài khoản cũ chỉ có trên máy này, vừa đặt lại mật khẩu: giữ hồ sơ và điểm (két cũ khoá bằng mật khẩu cũ nên không mở được)
      else if (!local) FIELDS.forEach(k => { if (k !== 'encVault' && db[key][k] !== undefined) rec[k] = db[key][k]; });
      if (broken && rec.encVault && !await tryDec(rec.encVault, password)) delete rec.encVault;
      if (!rec.encVault) rec.encVault = await encryptVaultData([], password);
      else if (!rec.encVault.iter) { const v = await tryDec(rec.encVault, password); if (v) rec.encVault = await encryptVaultData(v, password); } // nâng két cũ lên mức mã hoá mới
      rec.gmail = email; rec.username = key; rec.passHash = await passHashOf(password, key);
      rec.stats = Object.assign({ streak: 0, scans: 0, masked: 0 }, rec.stats);
      rec.profile = Object.assign(defaultProfile(key), rec.profile || {}, { lastLogin: Date.now() });
      db = getUsersDB(); db[key] = rec; orig.save(db);
      setMeta(key, row ? { uid, version: row.updated_at, base: theirs, legacy: broken || op.legacy } : { uid, base: null });
      next = { uid, key, email, pass, pw: password, name: (theirs && theirs.username) || key, fix: broken ? row.updated_at : undefined };
      remember(); await enterWorkspace(key, password);
      if (broken) showToast('Đã khôi phục tài khoản. Hãy kiểm tra lại hồ sơ và két.', 'warn');
    } catch (err) {
      console.error(err); authErr('login-err', 'Không thể đăng nhập: ' + (err.message || err));
    } finally { authBusy(btn, false); }
  };

  // ---- Quên mật khẩu qua Gmail ----
  function mailErr(e) {
    const m = (e && e.message) || String(e), c = (e && e.code) || '';
    if (isNet(e) && !(e.status >= 500)) return 'Không kết nối được máy chủ. Hãy kiểm tra mạng rồi thử lại.';
    if (/not_authorized|not authorized/i.test(c + m)) return 'Supabase chưa được phép gửi thư tới Gmail này: cần bật Custom SMTP trong Supabase.';
    if (/rate_limit|rate limit|security purposes/i.test(c + m) || e.status === 429) return 'Đã gửi quá nhiều thư. Hãy đợi rồi thử lại.';
    if (/error sending/i.test(m)) return 'Supabase không gửi được thư: kiểm tra Gmail gửi và mật khẩu ứng dụng trong mục Custom SMTP.';
    if (/otp_expired|expired|invalid.*(token|otp)|token.*invalid/i.test(c + m)) return 'Mã không đúng hoặc đã hết hạn. Hãy dùng mã trong thư mới nhất.';
    if (/same_password|different from the old/i.test(c + m)) return 'Mật khẩu mới phải khác mật khẩu cũ.';
    return m;
  }
  let fpSending = false;
  window.fpSend = async function (e) {
    if (e) e.preventDefault();
    const errId = FP.user ? 'fp-err-2' : 'fp-err-1', typed = normGmail(FP.user || gE('fp-user').value), email = typed.includes('@') ? typed : normGmail((getUsersDB()[typed] || {}).gmail), btn = gE('fp-send-btn');
    authErr(errId, '');
    if (!isGmail(email)) return authErr(errId, 'Hãy nhập một địa chỉ Gmail hợp lệ (đuôi @gmail.com).');
    if (fpSending) return; fpSending = true; // bấm hai lần liên tiếp chỉ gửi một thư
    let error; authBusy(btn, true, 'Đang gửi…');
    try {
      await chain;
      // chỉ gửi cho Gmail đã đăng ký; máy chủ không cho biết có tài khoản hay không
      ({ error } = await sb.auth.resetPasswordForEmail(email));
    } catch (err) { error = err; } finally { fpSending = false; authBusy(btn, false); }
    if (error) { console.warn('[Quên mật khẩu]', error); return authErr(errId, mailErr(error)); }
    Object.assign(FP, { user: email, lastSent: Date.now(), verified: false });
    gE('fp-mail-mask').textContent = maskGmail(email);
    gE('fp-step1').classList.add('hidden'); gE('fp-step2').classList.remove('hidden');
    fpCooldown();
  };

  window.fpVerify = async function (e) {
    e.preventDefault();
    const token = gE('fp-otp').value.trim(), np = gE('fp-new-pass').value, email = FP.user, btn = gE('fp-verify-btn');
    authErr('fp-err-2', '');
    if (weakPw(np)) return authErr('fp-err-2', 'Mật khẩu mới cần tối thiểu 8 ký tự và ít nhất 3 trong 4 nhóm (hoa/thường, số, ký tự đặc biệt).');
    try {
      authBusy(btn, true, 'Đang xác minh…');
      if (await pwLeaked(np)) return authErr('fp-err-2', 'Mật khẩu này từng xuất hiện trong các vụ lộ dữ liệu. Hãy chọn mật khẩu khác.');
      if (!FP.verified) {
        const { error } = await sb.auth.verifyOtp({ email, token, type: 'recovery' });
        if (error) throw error;
        FP.verified = true;
      }
      if (!await passMfa()) throw new Error('Cần mã 2 bước để đặt lại mật khẩu.');
      const upd = await sb.auth.updateUser({ password: await cloudPass(email, np) });
      if (upd.error) throw upd.error;
      const uid = upd.data.user.id;
      const { data: row, error } = await sb.from('vaults').select('data').eq('user_id', uid).maybeSingle();
      if (error) throw error;
      // Phần mã hoá bằng mật khẩu cũ không mở được nữa nên bỏ đi; streak và điểm được giữ lại
      let nd = null;
      if (row) { const { priv, gmail, profile, ...rest } = row.data; rest.encVault = await encryptVaultData([], np); nd = await seal(!priv && profile ? { ...rest, gmail, profile } : rest, np); }
      if (row) await run(sb.from('vaults').update({ data: nd, updated_at: new Date().toISOString() }).eq('user_id', uid));
      await sb.auth.signOut({ scope: 'local' }); FP.verified = false;
      fpReset(); switchAuthMode('login'); gE('login-user').value = email;
      showToast(row ? 'Đã đặt lại mật khẩu. Hãy đăng nhập.' : 'Đã đặt mật khẩu cho Gmail này. Hãy đăng nhập.', 'success');
    } catch (err) { console.warn('[Quên mật khẩu]', err); authErr('fp-err-2', mailErr(err)); }
    finally { authBusy(btn, false); }
  };

  // ---- Đổi mật khẩu ----
  window.changeMasterPassword = async function () {
    const op = gE('settings-old-pass').value, np = gE('settings-new-pass').value, S = sess;
    if (currentUser !== 'demo' && !S && getMeta(currentUser)) return showToast('Cần có mạng để đổi mật khẩu tài khoản đồng bộ.', 'warn');
    if (!S || op !== currentMasterPassword || weakPw(np) || np === op) return orig.changePw();
    if (await pwLeaked(np)) return showToast('Mật khẩu này từng xuất hiện trong các vụ lộ dữ liệu. Hãy chọn mật khẩu khác.', 'error');
    try {
      await lock(async () => {
        if (!await doSync(S)) throw new Error('chưa đồng bộ được với máy chủ.');
        const pass = await cloudPass(S.email, np), { error } = await sb.auth.updateUser({ password: pass });
        if (error) throw error;
        S.pass = pass; S.pw = np; S.oldPw = op; gE('settings-old-pass').value = op; gE('settings-new-pass').value = np;
        await orig.changePw(); if (await doSync(S)) S.oldPw = null;
      });
    } catch (err) { showToast(S.oldPw ? 'Đã đổi mật khẩu, két sẽ đồng bộ khi có mạng lại. Hãy giữ ứng dụng mở.' : 'Chưa đổi được mật khẩu: ' + err.message, S.oldPw ? 'warn' : 'error'); }
  };

  // Đổi Gmail cần đổi cả khóa đăng nhập, bản này chưa hỗ trợ
  window.changeGmail = () => showToast('Chưa hỗ trợ đổi Gmail khi đã bật đồng bộ.', 'error');

  window.logoutUser = function () {
    const S = sess; if (S) sync(); // gửi nốt thay đổi cuối
    end(); next = null; orig.logout();
    lock(() => sb.auth.signOut({ scope: 'local' })).catch(() => { }).then(() => { if (!sess) clearKdfCache(); });
  };

  // ---- Xoá tài khoản ----
  window.deleteMyAccount = function () {
    const S = sess, inp = gE('settings-del-pass');
    if (currentUser === 'demo') return showToast('Tài khoản Demo không cần xóa.', 'info');
    if (!S) return showToast('Hãy đăng nhập lại khi có mạng để xóa tài khoản.', 'warn');
    if (inp.value !== currentMasterPassword) return showToast('Mật khẩu hiện tại không đúng.', 'error');
    inp.value = '';
    openCustomModal({
      title: 'Xóa vĩnh viễn tài khoản?', confirmText: 'Xóa vĩnh viễn',
      body: 'Toàn bộ dữ liệu của ' + S.email + ' trên máy chủ và trên thiết bị này sẽ bị xóa ngay. Không thể khôi phục.',
      onConfirm: () => lock(async () => {
        if (!await ensureAuth(S)) throw new Error('Hãy đăng nhập lại rồi thử lại.');
        await PXD.wipeAll();
        const { error } = await sb.rpc('delete_my_account');
        if (error) throw new Error(error.code === 'PGRST202' ? 'Máy chủ chưa bật chức năng xóa tài khoản.' : isNet(error) ? 'Không kết nối được máy chủ.' : error.message);
        end(); logoutUser();
        const db = getUsersDB(); delete db[S.key]; orig.save(db); setMeta(S.key, null);
        if (localStorage.getItem('pclip_last_user') === S.key) localStorage.removeItem('pclip_last_user');
        gE('login-user').value = ''; renderRecentAccounts(); showToast('Đã xóa tài khoản và dữ liệu trên máy chủ.', 'success');
      }).catch(e => showToast('Chưa xóa được: ' + e.message, 'error'))
    });
  };

  // Khôi phục từ tệp .pclip: đăng nhập lại để gộp với bản trên máy chủ
  const origImport = importEncryptedBackup;
  window.importEncryptedBackup = async function (e) {
    const f = e.target.files && e.target.files[0]; let u = null;
    try { u = JSON.parse(await f.text()).userRecord.username; } catch { }
    if (u && u === currentUser) logoutUser();
    await chain; await origImport(e); if (u) setMeta(u, null);
  };

  // ---- Tự cập nhật ----
  const wake = () => { if (sess && document.visibilityState === 'visible' && Date.now() - lastTry > 3000) sync(); };
  setInterval(() => { if (document.visibilityState === 'visible') sync(); }, 15000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') sync(); else wake(); });
  ['focus', 'online'].forEach(t => window.addEventListener(t, wake));

  // ---- Giao diện ----
  const LABEL = { local: 'Chỉ trên máy này', syncing: 'Đang đồng bộ', synced: 'Đã đồng bộ', offline: 'Chờ kết nối' };
  const pill = document.createElement('button');
  pill.type = 'button'; pill.id = 'cloud-pill'; pill.className = 'sync';
  pill.onclick = () => { if (sess) sync(true); else showToast(currentUser === 'demo' ? 'Đang dùng thử nên không đồng bộ. Tạo tài khoản để dùng trên nhiều máy.' : 'Hãy đăng xuất rồi đăng nhập lại bằng Gmail để đồng bộ.', 'info'); };
  gE('app-user-badge').after(pill);
  function renderPill() { pill.dataset.s = state; pill.innerHTML = `<i></i><span>${LABEL[state]}</span>`; pill.title = 'Bấm để đồng bộ ngay'; }
  renderPill();
  document.querySelector('label[for="login-user"]').textContent = 'Gmail';
  gE('login-user').placeholder = 'tenban@gmail.com';
  document.querySelector('label[for="fp-user"]').textContent = 'Gmail của bạn';
  gE('fp-user').placeholder = 'tenban@gmail.com';
  gE('fp-otp').maxLength = 10;
})();
