// Privacy Clip: đăng nhập, quên mật khẩu và đồng bộ qua Supabase
(function () {
  const sb = window.privacyClipSupabase;
  if (!sb) return console.error('cloud-sync: chưa khởi tạo Supabase');

  const orig = { register: handleRegister, login: handleLogin, save: saveUsersDB, logout: logoutUser, changePw: changeMasterPassword };
  let cloud = null; // { uid, key } của tài khoản đang đăng nhập
  let pending = null, timer = null;

  // Supabase chỉ nhận chuỗi dẫn xuất, không nhận mật khẩu chính (thứ dùng để giải mã két)
  async function cloudPass(email, password) {
    const enc = new TextEncoder();
    const k = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('privacyclip:' + email), iterations: 310000 }, k, 256);
    return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, '0')).join('');
  }

  async function push(uid, record) {
    const data = Object.assign({}, record);
    delete data.passHash; delete data.geminiKey;
    const { error } = await sb.from('vaults').upsert({ user_id: uid, data, updated_at: new Date().toISOString() });
    if (error) { console.error(error); showToast('Chưa đồng bộ được: ' + error.message, 'error'); }
  }
  async function flush() {
    clearTimeout(timer);
    const p = pending; pending = null;
    if (p) await push(p.uid, p.record);
  }
  window.saveUsersDB = function (db) {
    orig.save(db);
    if (!cloud || !db[cloud.key]) return;
    pending = { uid: cloud.uid, record: db[cloud.key] };
    clearTimeout(timer); timer = setTimeout(flush, 1500);
  };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });

  window.handleRegister = async function (e) {
    e.preventDefault();
    if (REG.step < 3 || ![1, 2, 3].every(s => regValidate(s))) return orig.register(e);
    const username = gE('reg-user').value.trim().toLowerCase(), email = normGmail(gE('reg-gmail').value), password = gE('reg-pass').value;
    const { data, error } = await sb.auth.signUp({ email, password: await cloudPass(email, password) });
    if (error || !data.session) return authErr('reg-err-3', error ? error.message : 'Hãy tắt "Confirm email" trong Supabase rồi thử lại.');
    await orig.register(e);
    const record = getUsersDB()[username];
    if (record) { cloud = { uid: data.user.id, key: username }; await push(cloud.uid, record); }
  };

  window.handleLogin = async function (e) {
    e.preventDefault();
    const input = gE('login-user').value.trim().toLowerCase(), password = gE('login-pass').value, btn = gE('login-btn');
    if (input === 'demo') return orig.login(e);
    authErr('login-err', '');
    let db = getUsersDB();
    const email = input.includes('@') ? normGmail(input) : normGmail((db[input] || {}).gmail);
    if (!email || !password) return authErr('login-err', 'Hãy nhập Gmail và mật khẩu.');
    try {
      authBusy(btn, true, 'Đang kiểm tra…');
      const pass = await cloudPass(email, password);
      let res = await sb.auth.signInWithPassword({ email, password: pass });
      let key = Object.keys(db).find(k => normGmail(db[k].gmail) === email);
      // Tài khoản cũ chỉ có trên máy này: đưa lên đám mây ở lần đăng nhập đầu
      if (res.error && key && db[key].passHash === await sha256Hex(password + ':' + key)) {
        res = await sb.auth.signUp({ email, password: pass });
      }
      if (res.error || !res.data.session) return authErr('login-err', 'Sai Gmail hoặc mật khẩu, hoặc không kết nối được.');
      const uid = res.data.user.id;
      const { data: row, error } = await sb.from('vaults').select('data').eq('user_id', uid).maybeSingle();
      if (error) throw error;
      db = getUsersDB();
      let record;
      if (row) {
        await decryptVaultData(row.data.encVault, password); // lỗi thì dừng, tránh ghi đè két
        if (!key) key = db[row.data.username] ? row.data.username + '_' + uid.slice(0, 4) : row.data.username;
        record = Object.assign({}, db[key], row.data);
      } else if (key) {
        record = db[key];
      } else {
        key = email.split('@')[0].replace(/[^a-z0-9_]/g, '') + '_' + uid.slice(0, 4);
        record = { gmail: email, encVault: await encryptVaultData([], password), stats: { streak: 1, scans: 0, masked: 0 } };
      }
      record.username = key;
      record.passHash = await sha256Hex(password + ':' + key);
      record.profile = Object.assign(defaultProfile(key), record.profile || {}, { lastLogin: Date.now() });
      db[key] = record;
      cloud = { uid, key };
      saveUsersDB(db);
      if (gE('login-remember').checked) localStorage.setItem('pclip_last_user', key);
      await enterWorkspace(key, password);
    } catch (err) {
      console.error(err); authErr('login-err', 'Không thể đăng nhập: ' + (err.message || err));
    } finally { authBusy(btn, false); }
  };

  window.fpSend = async function (e) {
    if (e) e.preventDefault();
    const errId = FP.user ? 'fp-err-2' : 'fp-err-1', email = normGmail(FP.user || gE('fp-user').value);
    authErr(errId, '');
    if (!isGmail(email)) return authErr(errId, 'Hãy nhập Gmail đã đăng ký.');
    const { error } = await sb.auth.resetPasswordForEmail(email);
    if (error) return authErr(errId, error.message);
    Object.assign(FP, { user: email, lastSent: Date.now(), verified: false });
    gE('fp-mail-mask').textContent = maskGmail(email);
    gE('fp-step1').classList.add('hidden'); gE('fp-step2').classList.remove('hidden');
    fpCooldown();
  };

  window.fpVerify = async function (e) {
    e.preventDefault();
    const token = gE('fp-otp').value.trim(), np = gE('fp-new-pass').value, email = FP.user, btn = gE('fp-verify-btn');
    authErr('fp-err-2', '');
    if (np.length < 8) return authErr('fp-err-2', 'Mật khẩu mới cần tối thiểu 8 ký tự.');
    try {
      authBusy(btn, true, 'Đang xác minh…');
      if (!FP.verified) {
        const { error } = await sb.auth.verifyOtp({ email, token, type: 'recovery' });
        if (error) throw error;
        FP.verified = true;
      }
      const upd = await sb.auth.updateUser({ password: await cloudPass(email, np) });
      if (upd.error) throw upd.error;
      const uid = upd.data.user.id;
      const { data: row, error } = await sb.from('vaults').select('data').eq('user_id', uid).maybeSingle();
      if (error) throw error;
      if (row) await push(uid, Object.assign(row.data, { encVault: await encryptVaultData([], np) }));
      await sb.auth.signOut({ scope: 'local' });
      fpReset(); switchAuthMode('login'); gE('login-user').value = email;
      showToast('Đã đặt lại mật khẩu. Hãy đăng nhập.', 'success');
    } catch (err) { authErr('fp-err-2', err.message || String(err)); }
    finally { authBusy(btn, false); }
  };

  window.changeMasterPassword = async function () {
    const np = gE('settings-new-pass').value, key = currentUser;
    await orig.changePw();
    if (!cloud || (getUsersDB()[key] || {}).passHash !== await sha256Hex(np + ':' + key)) return;
    const email = normGmail(getUsersDB()[key].gmail);
    const { error } = await sb.auth.updateUser({ password: await cloudPass(email, np) });
    if (error) showToast('Chưa đổi được mật khẩu trên đám mây: ' + error.message, 'error');
    else await flush();
  };

  // Đổi Gmail cần đổi cả khóa đăng nhập, bản này chưa hỗ trợ
  window.changeGmail = () => showToast('Chưa hỗ trợ đổi Gmail khi đã bật đồng bộ.', 'error');

  window.logoutUser = async function () {
    await flush(); cloud = null;
    orig.logout();
    await sb.auth.signOut({ scope: 'local' });
  };

  // Giao diện
  document.querySelector('label[for="login-user"]').textContent = 'Gmail';
  gE('login-user').placeholder = 'tenban@gmail.com';
  document.querySelector('label[for="fp-user"]').textContent = 'Gmail đã đăng ký';
  gE('fp-user').placeholder = 'tenban@gmail.com';
  gE('rec-tab-code').classList.add('hidden'); // mã khôi phục cũ không đổi được mật khẩu đám mây
  gE('fp-otp').maxLength = 10;
})();
