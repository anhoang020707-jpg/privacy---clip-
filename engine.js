// Privex: bộ máy chính (quét, che, két, lịch sử, xử lý hàng loạt)
(function () {
  if (!window.supabase || !window.PRIVACY_CLIP_SUPABASE) { console.error('Privex: Không tải được cấu hình Supabase.'); return; }
  window.privacyClipSupabase = window.supabase.createClient(window.PRIVACY_CLIP_SUPABASE.url, window.PRIVACY_CLIP_SUPABASE.publishableKey);
})();
    // ===== Trình xử lý nút bấm: thay cho onclick trong trang, nhờ vậy CSP cấm được mọi mã chèn từ ngoài =====
    const hA = a => JSON.stringify(a).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    const H = {
      call(event, a) { if (!CALLABLE.has(a[0])) return; window[a[0]](...a.slice(1)); },
      h0(event, a) { pfPreview(a[0]); },
      h1(event, a) { pfSet(a[0],'intensity',+this.value); },
      h2(event, a) { pfSet(a[0],'autoRec',this.checked); },
      h3(event, a) { pfPick(a[0],'level',a[1]); },
      h4(event, a) { pfSet(a[0],'style',a[1]); },
      h5(event, a) { pfSet(a[0],'accent',a[1]); },
      h6(event, a) { pfAvatar(a[0],'emoji',a[1]); },
      h7(event, a) { pfAvatar(a[0],'color',a[1]); },
      h8(event, a) { pfAvatar(a[0],'initials',''); },
      h9(event, a) { pfAvatarFile(a[0],event); },
      h10(event, a) { gE('login-user').value=a[0];gE('login-pass').focus(); },
      h11(event, a) { switchAppTab('settings');gE('settings-profile').scrollIntoView({behavior:'smooth'}); },
      h12(event, a) { openPackFor(a[0]); },
      h13(event, a) { resetProfileForm(); },
      h14(event, a) { saveSettingsProfile(); },
      h15(event, a) { renderGallery(a[0]); },
      h16(event, a) { loadSample(a[0],a[1]); },
      h17(event, a) { applyMaskSetting({style:a[0]}); },
      h18(event, a) { setTypeRule(a[0],{style:this.value}); },
      h19(event, a) { setTypeRule(a[0],{intensity:+this.value},true);this.nextElementSibling.textContent=this.value+'%'; },
      h20(event, a) { strengthenWeak(); },
      h21(event, a) { studioState.selectedId=a[0];renderRegionsList(); },
      h22(event, a) { event.stopPropagation();deleteRegion(a[0]); },
      h23(event, a) { event.stopPropagation(); },
      h24(event, a) { setRegionCat(a[0],this.value); },
      h25(event, a) { PII_RULES[a[0]].enabled = this.checked; analyzeTextRealtime(); },
      h26(event, a) { loadTextSample(a[0]); },
      h27(event, a) { nerAddToVault(a[0]); },
      h28(event, a) { removeVaultItem(a[0]); },
      h29(event, a) { setHistFilter(a[0]); },
      h30(event, a) { openHistoryDetail(a[0]); },
      h31(event, a) { event.stopPropagation();deleteHistoryItem(a[0]); },
      h32(event, a) { histOpenFile(a[0]); },
      h33(event, a) { histDownloadFile(a[0]); },
      h34(event, a) { closeHistoryDetail(); },
      h35(event, a) { histOpenFile(0); },
      h36(event, a) { toggleGSound(); },
      h37(event, a) { setGDiff(a[0]); },
      h44(event, a) { doCheckin(); },
      h45(event, a) { switchAppTab(a[0]); },
      h46(event, a) { togglePw(a[0],this); },
      h47(event, a) { saveAiKey(a[0]); },
      h48(event, a) { removeAiKey(a[0]); },
      h49(event, a) { batchRemove(a[0]); },
      h50(event, a) { batchLoadPreset(a[0]); },
      h51(event, a) { navigateTo('auth', 'login'); },
      h52(event, a) { navigateTo('auth', 'register'); },
      h53(event, a) { loginDemoAccount(); },
      h54(event, a) { renderHeroPreview(); },
      h55(event, a) { navigateTo('landing'); },
      h56(event, a) { switchAuthMode('login'); },
      h57(event, a) { switchAuthMode('register'); },
      h58(event, a) { switchAuthMode('recover'); },
      h59(event, a) { handleLogin(event); },
      h60(event, a) { authCaps(event,'login-caps'); },
      h61(event, a) { togglePw('login-pass',this); },
      h62(event, a) { handleRegister(event); },
      h63(event, a) { regUserCheck(this); },
      h64(event, a) { updatePasswordStrength(this.value); },
      h65(event, a) { togglePw('reg-pass',this); },
      h66(event, a) { genPassword(); },
      h67(event, a) { regGo(-1); },
      h68(event, a) { regGo(1); },
      h69(event, a) { recoverTab('mail'); },
      h70(event, a) { recoverTab('code'); },
      h71(event, a) { fpSend(event); },
      h72(event, a) { fpVerify(event); },
      h73(event, a) { togglePw('fp-new-pass',this); },
      h74(event, a) { fpSend(); },
      h75(event, a) { fpReset(); },
      h76(event, a) { handleRecover(event); },
      h77(event, a) { togglePw('rec-new-pass',this); },
      h78(event, a) { switchAppTab('overview'); },
      h79(event, a) { lockScreenNow(); },
      h80(event, a) { triggerEmergencyWipe(); },
      h81(event, a) { logoutUser(); },
      h82(event, a) { switchAppTab('studio'); },
      h83(event, a) { switchAppTab('text'); },
      h84(event, a) { switchAppTab('batch'); },
      h85(event, a) { switchAppTab('vault'); },
      h86(event, a) { switchAppTab('history'); },
      h87(event, a) { switchAppTab('game'); },
      h88(event, a) { switchAppTab('settings'); },
      h89(event, a) { if(event.key==='Enter') saveGateGmail(); },
      h90(event, a) { saveGateGmail(); },
      h91(event, a) { document.getElementById('gmail-gate').classList.add('hidden');logoutUser(); },
      h92(event, a) { if(event.key==='Enter') unlockScreen(); },
      h93(event, a) { unlockScreen(); },
      h94(event, a) { applyContextRecommendation(); },
      h95(event, a) { applyPreset('fb_flex'); },
      h96(event, a) { applyPreset('kyc_id'); },
      h97(event, a) { applyPreset('travel_checkin'); },
      h98(event, a) { applyPreset('chat_screenshot'); },
      h99(event, a) { applyPreset('bank_receipt'); },
      h100(event, a) { applyPreset('kids_family'); },
      h101(event, a) { handleStudioImageUpload(event); },
      h102(event, a) { toggleSampleGallery(); },
      h103(event, a) { toggleManualDrawMode(); },
      h104(event, a) { toggleCropMode(); },
      h105(event, a) { studioUndo(); },
      h106(event, a) { studioRedo(); },
      h107(event, a) { clearAllMasks(); },
      h108(event, a) { regenGallery(); },
      h109(event, a) { runAutoScan('all'); },
      h110(event, a) { runAutoScan('qr'); },
      h111(event, a) { runAutoScan('face'); },
      h112(event, a) { runAutoScan('ocr'); },
      h113(event, a) { runAutoScan('gemini'); },
      h114(event, a) { updateStudioZoom(this.value); },
      h115(event, a) { studioState.comparePct = Number(this.value); },
      h116(event, a) { cancelCropMode(); },
      h117(event, a) { applyCropSelection(); },
      h118(event, a) { setMaskScope('all'); },
      h119(event, a) { setMaskScope('type'); },
      h120(event, a) { setMaskScope('selected'); },
      h121(event, a) { applyMaskSetting({intensity:+this.value}); },
      h122(event, a) { applyMaskSetting({pad:+this.value}); },
      h123(event, a) { applyMaskSetting({shape:this.value}); },
      h124(event, a) { applyMaskSetting({emoji:this.value}); },
      h125(event, a) { smartRecommend(); },
      h126(event, a) { resetMaskSettings(); },
      h127(event, a) { studioState.showLabels=this.checked; },
      h128(event, a) { studioState.watermark.enabled = this.checked; },
      h129(event, a) { studioState.watermark.text = this.value; studioState.ver++; },
      h130(event, a) { studioState.watermark.font=this.value;studioState.ver++; },
      h131(event, a) { studioState.watermark.size=+this.value;document.getElementById('wm-size-val').textContent=this.value+' px';studioState.ver++; },
      h132(event, a) { studioState.watermark.color=this.value;studioState.ver++; },
      h133(event, a) { studioState.watermark.opacity=+this.value;document.getElementById('wm-opacity-val').textContent=this.value+'%';studioState.ver++; },
      h134(event, a) { handleStudioOverlayUpload(event); },
      h135(event, a) { resizeSelectedOverlay(+this.value); },
      h136(event, a) { deleteSelectedOverlay(); },
      h137(event, a) { clearStudioOverlays(); },
      h138(event, a) { exportCleanJPG(); },
      h139(event, a) { exportBundleZIP(); },
      h140(event, a) { exportAuditReportHTML(); },
      h141(event, a) { handleDocumentFileUpload(event); },
      h142(event, a) { loadTextSample('random'); },
      h143(event, a) { analyzeTextRealtime(); },
      h144(event, a) { nerToggle(); },
      h145(event, a) { generateSafeRewrite(); },
      h146(event, a) { copyForAiSafeRelay(); },
      h147(event, a) { copySanitizedText(); },
      h148(event, a) { onRelayTemplateChange(); },
      h149(event, a) { saveAiRelayPrefs(); },
      h150(event, a) { openAiWithRelay('chatgpt'); },
      h151(event, a) { openAiWithRelay('gemini'); },
      h152(event, a) { openAiWithRelay('claude'); },
      h153(event, a) { openAiWithRelay('copilot'); },
      h154(event, a) { restoreFromAiRelay(true); },
      h155(event, a) { restoreFromAiRelay(); },
      h156(event, a) { clearAiRelayMap(); },
      h157(event, a) { toggleRelayRaw(); },
      h158(event, a) { copyRelayResult(); },
      h159(event, a) { cleanTrackingUrl(); },
      h160(event, a) { copyCleanedUrl(); },
      h161(event, a) { batchSaveInputZip(); },
      h162(event, a) { batchDragOver(event); },
      h163(event, a) { batchDragLeave(); },
      h164(event, a) { batchDrop(event); },
      h165(event, a) { batchPick(event); },
      h166(event, a) { batchStart(); },
      h167(event, a) { batchCancel(); },
      h168(event, a) { batchReset(); },
      h169(event, a) { batchDownload(); },
      h170(event, a) { batchStyleChanged(event); },
      h171(event, a) { addVaultItem(event); },
      h172(event, a) { toggleAllPiiRules(true); },
      h173(event, a) { exportHistoryJSON(); },
      h174(event, a) { clearHistoryDB(); },
      h175(event, a) { _hist.q=this.value;renderHistoryRows(); },
      h176(event, a) { if(event.target===this)closeHistoryDetail(); },
      h177(event, a) { changeMasterPassword(); },
      h178(event, a) { changeGmail(); },
      h179(event, a) { deleteMyAccount(); },
      h180(event, a) { exportEncryptedBackup(); },
      h181(event, a) { importEncryptedBackup(event); },
      h182(event, a) { updateAutoPurgePolicy(this.value); },
      h183(event, a) { toggleWipeOnClose(this.checked); },
      h184(event, a) { purgeStudioMemoryNow(); },
      h185(event, a) { auditLocalPrivacyStorage(); },
    };
    const CALLABLE = new Set(['pfPick', 'pfToggle']);
    ['click', 'change', 'input', 'submit', 'keydown', 'keyup', 'dragover', 'dragleave', 'drop'].forEach(type => document.addEventListener(type, event => {
      let stop = false; const orig = event.stopPropagation; event.stopPropagation = function () { stop = true; orig.call(event); };
      if (type === 'submit') event.preventDefault();
      for (let el = event.target; el && el !== document && !stop; el = el.parentElement) {
        const k = el.getAttribute && el.getAttribute('data-h-' + type); if (!k || !Object.prototype.hasOwnProperty.call(H, k)) continue;
        H[k].call(el, event, el.dataset.a ? JSON.parse(el.dataset.a) : []);
      }
    }));
    // Cấu hình PDF.js worker
    if (window.pdfjsLib) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; // URL này được Service Worker cache khi online.
    }

    // =========================================================================
    // 1. TIỆN ÍCH UI: TOAST, MODAL, BENTO SPOTLIGHT & ĐIỀU HƯỚNG
    // =========================================================================
    const LEAD_EMOJI = /^[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F\u200D\s]+/u;
    function showToast(message, type = 'info') {
      const box = document.getElementById('toast-container'), el = document.createElement('div');
      el.className = 'toast toast-' + type; el.textContent = String(message).replace(LEAD_EMOJI, ''); if (type === 'error') el.setAttribute('role', 'alert');
      while (box.children.length > 2) box.firstChild.remove();
      box.appendChild(el); setTimeout(() => { el.classList.add('gone'); setTimeout(() => el.remove(), 250); }, type === 'error' ? 7000 : 3800);
    }

    function openCustomModal({ title, body, extraHtml = '', confirmText = 'Đồng ý', cancelText = 'Hủy', onConfirm, onCancel }) {
      const modal = document.getElementById('custom-modal');
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').textContent = body;
      document.getElementById('modal-extra').innerHTML = extraHtml;
      const btnConfirm = document.getElementById('modal-confirm');
      const btnCancel = document.getElementById('modal-cancel');
      btnConfirm.textContent = confirmText; btnCancel.textContent = cancelText;
      modal.classList.remove('hidden');

      const close = () => modal.classList.add('hidden');
      btnCancel.onclick = () => { close(); if (onCancel) onCancel(); };
      btnConfirm.onclick = () => {
        close();
        if (onConfirm) onConfirm();
      };
    }

    function navigateTo(view, authMode = 'login') {
      document.getElementById('view-landing').classList.toggle('hidden', view !== 'landing');
      document.getElementById('view-auth').classList.toggle('hidden', view !== 'auth');
      document.getElementById('view-app').classList.toggle('hidden', view !== 'app');
      if (view === 'auth') switchAuthMode(authMode);
      window.__landingActive = (view === 'landing');
      window.scrollTo(0, 0); document.dispatchEvent(new CustomEvent('pc:view', { detail: view }));
    }

    // =========================================================================
    // 2. MÃ HÓA WEB CRYPTO AES-256-GCM & XÁC THỰC NGƯỜI DÙNG
    // =========================================================================
    const STORAGE_USERS_KEY = 'pclip_pro_users_v2';
    const STORAGE_SESSION_KEY = 'pclip_pro_session_v2';
    let currentUser = null;
    let currentMasterPassword = '';
    let vaultItems = []; // Đã giải mã trong RAM (chỉ chứa PII)
    let aiKeyStore = {}; // BYOK: { openai, gemini, claude } — giải mã trong RAM, lưu cùng blob AES-256-GCM của Vault
    let loginFailCount = 0;
    let lockoutTimer = null;

const _sha = (() => {
      const P = []; for (let n = 2; P.length < 64; n++) if (P.every(p => n % p)) P.push(n);
      const fr = x => Math.floor((x % 1) * 4294967296), K = P.map(p => fr(Math.cbrt(p))), H0 = P.slice(0, 8).map(p => fr(Math.sqrt(p))), rr = (x, k) => (x >>> k) | (x << (32 - k));
      return bytes => {
        const l = bytes.length, n = ((l + 9 + 63) >> 6) << 6, m = new Uint8Array(n); m.set(bytes); m[l] = 128;
        const dv = new DataView(m.buffer); dv.setUint32(n - 4, (l * 8) >>> 0); dv.setUint32(n - 8, Math.floor(l * 8 / 4294967296));
        const h = H0.slice(), w = new Uint32Array(64);
        for (let o = 0; o < n; o += 64) {
          for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
          for (let i = 16; i < 64; i++) { const a = w[i - 15], b = w[i - 2]; w[i] = (w[i - 16] + (rr(a, 7) ^ rr(a, 18) ^ (a >>> 3)) + w[i - 7] + (rr(b, 17) ^ rr(b, 19) ^ (b >>> 10))) >>> 0; }
          let [a, b, c, d, e, f, g, hh] = h;
          for (let i = 0; i < 64; i++) { const t1 = (hh + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) >>> 0, t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0; hh = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0; }
          [a, b, c, d, e, f, g, hh].forEach((v, i) => h[i] = (h[i] + v) >>> 0);
        }
        const out = new Uint8Array(32), ov = new DataView(out.buffer); h.forEach((x, i) => ov.setUint32(i * 4, x)); return out;
      };
    })();
    const _hasSubtle = () => !!(window.crypto && crypto.subtle);
    const _te = new TextEncoder(), _b64 = u => { let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(t); }, _unb64 = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
    const _cat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; a.forEach(x => { o.set(x, i); i += x.length; }); return o; };
    const _hex = u => Array.from(u).map(b => b.toString(16).padStart(2, '0')).join('');
    async function sha256Hex(str) {
      if (_hasSubtle()) { try { return _hex(new Uint8Array(await crypto.subtle.digest('SHA-256', _te.encode(str)))); } catch { } }
      return _hex(_sha(_te.encode(str)));
    }
    // Chế độ tương thích (khi trình duyệt chặn Web Crypto): luồng khoá SHA-256 + MAC
    function fbKey(pw, salt) { let k = _sha(_cat(_te.encode(pw), salt)); for (let i = 0; i < 20000; i++) k = _sha(k); return k; }
    function fbStream(key, iv, len) { const out = new Uint8Array(len); for (let j = 0; j * 32 < len; j++) { out.set(_sha(_cat(key, iv, new Uint8Array([j & 255, (j >> 8) & 255, (j >> 16) & 255]))).subarray(0, Math.min(32, len - j * 32)), j * 32); } return out; }
    function fbEnc(obj, pw) {
      const salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12)), key = fbKey(pw, salt), pt = _te.encode(JSON.stringify(obj)), ks = fbStream(key, iv, pt.length), ct = pt.map((b, i) => b ^ ks[i]);
      return { alg: 'sc1', salt: _b64(salt), iv: _b64(iv), data: _b64(ct), mac: _b64(_sha(_cat(key, _te.encode('mac'), ct)).subarray(0, 16)) };
    }
    function fbDec(enc, pw) {
      const salt = _unb64(enc.salt), iv = _unb64(enc.iv), ct = _unb64(enc.data), key = fbKey(pw, salt);
      if (_b64(_sha(_cat(key, _te.encode('mac'), ct)).subarray(0, 16)) !== enc.mac) throw new Error('Sai mật khẩu');
      const ks = fbStream(key, iv, ct.length); return JSON.parse(new TextDecoder().decode(ct.map((b, i) => b ^ ks[i])));
    }

    // Két mới dùng 600.000 vòng PBKDF2; két cũ (không ghi iter) vẫn mở được bằng 100.000 vòng.
    const KDF_ITER = 600000, _kdfCache = new Map(); let _kdfSalt = null;
    function clearKdfCache() { _kdfCache.clear(); _kdfSalt = null; }
    async function passHashOf(pw, username) {
      if (!_hasSubtle()) return sha256Hex(pw + ':' + username);
      const k = await crypto.subtle.importKey('raw', _te.encode(pw), 'PBKDF2', false, ['deriveBits']);
      return 'p2$' + _hex(new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: KDF_ITER, salt: _te.encode('pclip-local-v2:' + username) }, k, 256)));
    }
    async function passMatches(pw, username, stored) {
      if (!stored) return false;
      return stored === (stored.startsWith('p2$') ? await passHashOf(pw, username) : await sha256Hex(pw + ':' + username));
    }
    async function deriveAesKey(password, saltBytes, iterations = 100000) {
      const id = iterations + ':' + _b64(saltBytes) + ':' + password; if (_kdfCache.has(id)) return _kdfCache.get(id);
      const baseKey = await crypto.subtle.importKey(
        'raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']
      );
      const key = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: saltBytes, iterations, hash: 'SHA-256' },
        baseKey,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      );
      if (_kdfCache.size > 20) _kdfCache.clear();
      _kdfCache.set(id, key); return key;
    }

async function encryptVaultData(plainObj, password) {
      if (!_hasSubtle()) return fbEnc(plainObj, password);
      if (!_kdfSalt || _kdfSalt.pw !== password) _kdfSalt = { pw: password, salt: crypto.getRandomValues(new Uint8Array(16)) };
      const salt = _kdfSalt.salt, iv = crypto.getRandomValues(new Uint8Array(12)), key = await deriveAesKey(password, salt, KDF_ITER);
      const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, _te.encode(JSON.stringify(plainObj)));
      return { iter: KDF_ITER, salt: _b64(salt), iv: _b64(iv), data: _b64(new Uint8Array(cipher)) };
    }

    async function decryptVaultData(encObj, password) {
      if (!encObj || !encObj.data) return [];
      if (encObj.alg === 'sc1') return fbDec(encObj, password);
      if (!_hasSubtle()) throw new Error('Két này mã hoá AES-GCM, cần mở bằng https hoặc localhost để giải mã.');
      const key = await deriveAesKey(password, _unb64(encObj.salt), Math.min(Number(encObj.iter) || 100000, 5000000));
      return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: _unb64(encObj.iv) }, key, _unb64(encObj.data))));
    }

        function getUsersDB() {
      try { return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '{}'); }
      catch { return {}; }
    }

    function saveUsersDB(db) {
      localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(db));
    }

const ROLES = [['student', '🎓', 'Học sinh / Sinh viên'], ['office', '💼', 'Nhân viên văn phòng'], ['seller', '🛍️', 'Bán hàng online'], ['parent', '👨‍👩‍👧', 'Phụ huynh'], ['creator', '🎬', 'Nhà sáng tạo / KOL'], ['freelancer', '💻', 'Freelancer / IT'], ['health', '🩺', 'Y tế / Giáo dục'], ['hr', '⚖️', 'Pháp lý / Nhân sự / Kế toán'], ['other', '✨', 'Khác']];
    const ROLE_TIPS = { student: 'Khi nộp hồ sơ hoặc đăng ký học, chỉ gửi bản sao CCCD đã che số và ghi rõ mục đích sử dụng.', office: 'Ảnh chụp màn hình công việc thường lộ email, lương, mã hợp đồng. Hãy che trước khi gửi vào nhóm chat.', seller: 'Che SĐT, địa chỉ và mã vận đơn của khách trước khi khoe đơn hàng hay đăng feedback.', parent: 'Che mặt và tên trường của trẻ trước khi đăng ảnh lên mạng xã hội.', creator: 'Kiểm tra nền ảnh/video: biển số xe, địa chỉ, thẻ tên rất dễ vô tình lọt vào khung hình.', freelancer: 'Che API key, token và địa chỉ IP trong ảnh chụp màn hình khi nhờ người khác hỗ trợ.', health: 'Hồ sơ bệnh nhân, học sinh cần che toàn bộ danh tính trước khi chia sẻ.', hr: 'Hợp đồng, bảng lương, CCCD ứng viên: dùng bôi đen tuyệt đối kèm watermark chống lạm dụng.', other: 'Luôn che CCCD, OTP, số tài khoản trước khi gửi cho bất kỳ ai.' };
    const PURPOSES = [['kyc', '🪪', 'Che CCCD / giấy tờ (KYC)', 'kyc_id'], ['order', '📦', 'Khoe đơn hàng, bán hàng', 'fb_flex'], ['chat', '💬', 'Chụp màn hình chat', 'chat_screenshot'], ['bank', '🧾', 'Biên lai, chuyển khoản, thẻ', 'bank_receipt'], ['family', '👨‍👩‍👧', 'Ảnh gia đình, trẻ em', 'kids_family'], ['travel', '✈️', 'Du lịch, vé, check-in', 'travel_checkin'], ['ads', '📣', 'Bài quảng cáo, rao vặt', 'ad'], ['docs', '📄', 'Tài liệu, hợp đồng, hồ sơ', 'statement'], ['social', '📱', 'Đăng mạng xã hội', 'social'], ['work', '💼', 'Công việc, bảng lương', 'work']];
    const PLATFORMS = ['Facebook', 'Zalo', 'TikTok', 'Instagram', 'Shopee / sàn TMĐT', 'Telegram', 'Email / công việc'];
    const AGES = ['Dưới 18', '18–24', '25–34', '35–49', '50+'];
    const LEVELS = { balanced: { n: 'Cân bằng', ic: '⚖️', d: 'Bôi đen thông tin nhạy cảm, phần còn lại của ảnh vẫn dễ nhìn.', style: 'black', intensity: 100, autoRec: false }, strict: { n: 'Nghiêm ngặt', ic: '🛡️', d: 'Che kỹ mọi thông tin định danh, ưu tiên kiểu không thể khôi phục.', style: 'black', intensity: 90, autoRec: false }, max: { n: 'Tối đa', ic: '🔒', d: 'Bôi đen tuyệt đối kèm watermark chống lạm dụng.', style: 'black', intensity: 100, autoRec: false, wm: true } };
    const ACCENTS = { indigo: ['Tím chàm', '#6366F1', '#A5B4FC'], noel: ['Đỏ Noel', '#EF4444', '#FCA5A5'], emerald: ['Lục bảo', '#10B981', '#6EE7B7'], cyan: ['Xanh băng', '#06B6D4', '#67E8F9'], amber: ['Hổ phách', '#F59E0B', '#FCD34D'], pink: ['Hồng sen', '#EC4899', '#F9A8D4'] };
    const AVATARS = ['🦊', '🐼', '🐯', '🦉', '🐧', '🦄', '🐱', '🐶', '🐻‍❄️', '🦋', '🌸', '🚀', '🎧', '🛡️', '🎅', '☃️', '🦌', '⭐'];
    const AV_COLORS = ['#6366F1', '#EF4444', '#10B981', '#06B6D4', '#F59E0B', '#EC4899', '#8B5CF6', '#475569'];
    const DEF_WM = 'CHỈ DÙNG ĐỂ XÁC MINH TÀI KHOẢN • 2026';
    function defaultProfile(u) { return { display: u, email: '', role: 'other', age: '', purposes: [], platforms: [], level: 'balanced', style: 'black', intensity: 100, accent: 'indigo', watermark: DEF_WM, autoRec: false, avatar: { type: 'emoji', value: '🦊', color: '#6366F1' }, created: Date.now() }; }
    function getProfile(u) {
      const d = Object.assign(defaultProfile(u), (getUsersDB()[u] || {}).profile || {});
      // Hồ sơ cũ còn giữ nguyên mặc định trước đây (Kính mờ 80%) thì chuyển sang Bôi đen; người đã tự chọn lại có mv = 2 thì tôn trọng
      if (!d.mv && d.level === 'balanced' && d.style === 'frost' && d.intensity === 80) { d.style = 'black'; d.intensity = 100; }
      return d;
    }
    function avatarHTML(av, name, sz = 36) {
      av = av || {}; const col = /^#[0-9a-f]{3,8}$/i.test(av.color || '') ? av.color : '#6366F1', st = `width:${sz}px;height:${sz}px;font-size:${Math.round(sz * .5)}px`;
      if (av.type === 'img' && /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(av.value || '')) return `<img src="${av.value}" style="${st};object-fit:cover" class="rounded-full flex-none" alt="">`;
      const t = av.type === 'initials' ? ((name || '?').trim().split(/\s+/).slice(-2).map(x => x[0]).join('').toUpperCase() || '?') : (av.value || '🦊');
      return `<span style="${st};background:${col}" class="avatar">${escapeHtml(String(t).slice(0, 12))}</span>`;
    }
    function applyAccent(k) {
      return; // giao diện mới dùng một màu thương hiệu
      const a = ACCENTS[k] || ACCENTS.indigo; let st = document.getElementById('accent-style'); if (!st) { st = document.createElement('style'); st.id = 'accent-style'; document.head.appendChild(st); }
      st.textContent = k === 'indigo' ? '' : `.text-indigo-200,.text-indigo-300,.text-indigo-400{color:${a[2]} !important}
        .bg-indigo-500\\/10,.bg-indigo-500\\/15,.bg-indigo-500\\/20,.bg-indigo-500\\/25{background-color:${a[1]}33 !important}
        .border-indigo-400\\/20,.border-indigo-400\\/25,.border-indigo-400\\/30,.border-indigo-400\\/50{border-color:${a[1]}80 !important}
        .linear-btn-primary{background:linear-gradient(180deg,${a[2]},${a[1]}) !important;color:#fff !important}
        .pf-chip.on,.pf-card.on,.mask-style-btn.active,#mask-scope button.active{background:${a[1]}33 !important;border-color:${a[1]} !important}
        .pro-range::-webkit-slider-thumb{border-color:${a[1]}} .accent-indigo-500{accent-color:${a[1]}} .pf-in:focus{border-color:${a[1]}}`;
    }
    // ---- bộ dựng form hồ sơ dùng chung cho Đăng ký & Cài đặt ----
    const PF = {};
    function pfA(p) {
      return `<div class="form"><div><label class="pf-lbl" for="${p}-display">Tên hiển thị</label><input id="${p}-display" maxlength="30" data-h-input="pfPrev" data-a="${hA([p])}" class="pf-in" /></div><input type="hidden" id="${p}-email"><input type="hidden" id="${p}-age"><div><div class="pf-lbl">Ảnh đại diện</div><div id="${p}-avatar"></div></div></div>`;
    }
    function pfB(p) {
      return `<div class="form"><div><div class="pf-lbl">Kiểu che mặc định</div><div id="${p}-styles" class="style-grid"></div><div id="${p}-intnote" class="safety-note s3"></div></div>
        <label class="rng">Cường độ <b><span id="${p}-intval">100</span>%</b><input id="${p}-intensity" type="range" min="5" max="100" value="100" data-h-input="pfInt" data-a="${hA([p])}" class="pro-range" /></label>
        <div><label class="pf-lbl" for="${p}-wm">Chữ chìm mặc định</label><input id="${p}-wm" maxlength="80" class="pf-in" /></div></div>`;
    }
    function pfInit(p, prof) {
      PF[p] = { role: prof.role, purposes: new Set(prof.purposes), platforms: new Set(prof.platforms), level: prof.level, style: prof.style, intensity: prof.intensity, accent: prof.accent, autoRec: !!prof.autoRec, avatar: { ...prof.avatar } };
      const set = (id, v) => { const el = gE(`${p}-${id}`); if (el) el.value = v; };
      set('display', prof.display === undefined ? '' : prof.display); set('email', prof.email || ''); set('age', prof.age || ''); set('wm', prof.watermark || DEF_WM);
      const ar = gE(`${p}-autorec`); if (ar) ar.checked = !!prof.autoRec; pfRender(p);
    }
    function pfRender(p) {
      const S = PF[p], g = id => gE(`${p}-${id}`), chip = (on, click, t) => `<button type="button" class="pf-chip ${on ? 'on' : ''}" data-h-click="call" data-a="${hA(click)}">${t}</button>`, name = (g('display') || {}).value || '';
      if (g('roles')) g('roles').innerHTML = ROLES.map(r => chip(S.role === r[0], ['pfPick', p, 'role', r[0]], `${r[1]} ${r[2]}`)).join('');
      if (g('purposes')) g('purposes').innerHTML = PURPOSES.map(r => chip(S.purposes.has(r[0]), ['pfToggle', p, 'purposes', r[0]], `${r[1]} ${r[2]}`)).join('');
      if (g('platforms')) g('platforms').innerHTML = PLATFORMS.map(r => chip(S.platforms.has(r), ['pfToggle', p, 'platforms', r], r)).join('');
      if (g('levels')) g('levels').innerHTML = Object.entries(LEVELS).map(([k, v]) => `<button type="button" class="pf-card ${S.level === k ? 'on' : ''}" data-h-click="h3" data-a="${hA([p, k])}"><div class="text-sm font-semibold">${v.ic} ${v.n}</div><div class="text-[11px] opacity-80 mt-0.5 leading-snug">${v.d}</div></button>`).join('');
      if (g('styles')) g('styles').innerHTML = Object.entries(MASK_STYLES).map(([k, v]) => `<button type="button" class="mask-style-btn ${S.style === k ? 'active' : ''}" data-h-click="h4" data-a="${hA([p, k])}"><i style="background:${v[2]}">${k === 'emoji' ? v[1] : ''}</i>${v[0]}</button>`).join('');
      if (g('accents')) g('accents').innerHTML = Object.entries(ACCENTS).map(([k, v]) => `<button type="button" class="pf-sw ${S.accent === k ? 'on' : ''}" style="background:${v[1]}" title="${v[0]}" data-h-click="h5" data-a="${hA([p, k])}"></button>`).join('');
      if (g('avatar')) g('avatar').innerHTML = `<div class="flex flex-wrap items-center gap-3"><div id="${p}-avprev">${avatarHTML(S.avatar, name, 56)}</div><div class="flex-1 min-w-[200px] space-y-2"><div class="flex flex-wrap gap-1.5">${AVATARS.map(a => `<button type="button" class="pf-av ${S.avatar.type === 'emoji' && S.avatar.value === a ? 'on' : ''}" data-h-click="h6" data-a="${hA([p, a])}">${a}</button>`).join('')}</div><div class="flex flex-wrap items-center gap-2">${AV_COLORS.map(c => `<button type="button" class="pf-sw ${S.avatar.color === c ? 'on' : ''}" aria-label="Màu nền ${c}" style="background:${c};width:22px;height:22px" data-h-click="h7" data-a="${hA([p, c])}"></button>`).join('')}<button type="button" class="pf-chip" data-h-click="h8" data-a="${hA([p])}">Aa Chữ cái đầu</button><label class="pf-chip cursor-pointer">Tải ảnh<input type="file" accept="image/*" class="hidden" data-h-change="h9" data-a="${hA([p])}" /></label></div></div></div>`;
      if (g('intval')) { g('intval').textContent = S.intensity; g('intensity').value = S.intensity; setRangeFill(g('intensity')); const lv = safetyLevel(S.style, S.intensity), n = g('intnote'); n.className = 'safety-note s' + lv + ' mt-1'; n.textContent = ['', 'Yếu: có thể bị khôi phục, nên tăng cường độ.', 'Trung bình: có thể bị đoán lại một phần. Nên dùng Bôi đen.', 'Rất an toàn: không thể khôi phục nội dung gốc.'][lv]; }
      if (g('autorec')) g('autorec').checked = S.autoRec; pfPreview(p);
    }
    function pfPick(p, k, v) {
      const S = PF[p]; S[k] = v;
      if (k === 'level') { const L = LEVELS[v]; S.style = L.style; S.intensity = L.intensity; S.autoRec = L.autoRec; const w = gE(`${p}-wm`); if (w && w.value === DEF_WM && L.wm) { } }
      pfRender(p);
    }
    function pfToggle(p, k, v) { const S = PF[p][k]; S.has(v) ? S.delete(v) : S.add(v); pfRender(p); }
    function pfSet(p, k, v) { PF[p][k] = v; if (k === 'accent' && p === 'set') applyAccent(v); pfRender(p); }
    function pfAvatar(p, k, v) { const a = PF[p].avatar; if (k === 'color') a.color = v; else { a.type = k; a.value = v; if (k === 'emoji' && !a.color) a.color = '#6366F1'; } pfRender(p); }
    function pfAvatarFile(p, e) {
      const f = e.target.files && e.target.files[0]; if (!f) return; const rd = new FileReader();
      rd.onload = ev => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 96; const m = Math.min(im.width, im.height); c.getContext('2d').drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 96, 96); PF[p].avatar = { type: 'img', value: c.toDataURL('image/jpeg', .85), color: PF[p].avatar.color }; pfRender(p); }; im.src = ev.target.result; };
      rd.readAsDataURL(f);
    }
    function pfRead(p) {
      const S = PF[p], v = id => (gE(`${p}-${id}`) || {}).value || '';
      return { mv: 2, display: v('display').trim(), email: v('email').trim(), role: S.role, age: v('age'), purposes: [...S.purposes], platforms: [...S.platforms], level: S.level, style: S.style, intensity: S.intensity, accent: S.accent, watermark: v('wm').trim() || DEF_WM, autoRec: S.autoRec, avatar: { ...S.avatar } };
    }
    function pfPreview(p) {
      if (p !== 'reg') return; const box = gE('reg-preview'), S = PF.reg; if (!box || !S) return; const name = (gE('reg-display') || {}).value.trim() || 'Tên của bạn', role = ROLES.find(r => r[0] === S.role), lv = LEVELS[S.level], ac = ACCENTS[S.accent][1], u = (gE('reg-user') || {}).value || 'ten_dang_nhap';
      box.innerHTML = `<div class="flex items-center gap-3 p-3 rounded-2xl border hairline bg-white/[0.03]" style="border-left:4px solid ${ac}">${avatarHTML(S.avatar, name, 44)}<div class="min-w-0 flex-1"><div class="text-sm font-semibold text-white truncate">${escapeHtml(name)} <span class="text-slate-500 font-normal">@${escapeHtml(u)}</span></div><div class="text-[11px] text-slate-400 truncate">${role ? role[1] + ' ' + role[2] : 'Chưa chọn vai trò'} • ${lv.ic} ${lv.n} • ${MASK_STYLES[S.style][1]} ${MASK_STYLES[S.style][0]} ${S.intensity}%</div></div><span class="text-[10px] text-slate-500">Xem trước hồ sơ</span></div>`;
    }
    // ---- tiện ích form ----
    function authErr(id, msg) { const el = gE(id); if (!el) return; el.textContent = msg || ''; el.classList.toggle('hidden', !msg); }
    function authBusy(btn, on, label) { if (!btn) return; if (on) { btn.dataset.l = btn.innerHTML; btn.disabled = true; btn.innerHTML = `<span class="auth-spin"></span> ${label || 'Đang xử lý…'}`; } else { btn.disabled = false; if (btn.dataset.l) btn.innerHTML = btn.dataset.l; } }
    function togglePw(id, b) { const el = gE(id), sh = el.type === 'password'; el.type = sh ? 'text' : 'password'; b.textContent = sh ? 'Ẩn' : 'Hiện'; }
    function authCaps(e, id) { const el = gE(id); if (el && e.getModifierState) el.classList.toggle('hidden', !e.getModifierState('CapsLock')); }
    const pwChecks = pw => [[pw.length >= 8, 'Tối thiểu 8 ký tự'], [/[A-Z]/.test(pw) && /[a-z]/.test(pw), 'Chữ hoa & chữ thường'], [/[0-9]/.test(pw), 'Có chữ số'], [/[^A-Za-z0-9]/.test(pw), 'Có ký tự đặc biệt']];
    function updatePasswordStrength(pw) {
      const ck = pwChecks(pw), score = ck.filter(c => c[0]).length, colors = ['bg-rose-500', 'bg-amber-500', 'bg-cyan-400', 'bg-emerald-400'], labels = ['Rất yếu', 'Trung bình', 'Khá mạnh', 'Rất mạnh'];
      for (let i = 1; i <= 4; i++) gE(`pw-bar-${i}`).className = `rounded-full transition-colors ${i <= score ? colors[score - 1] : 'bg-white/10'}`;
      gE('pw-strength-text').textContent = pw ? `Độ mạnh: ${labels[Math.max(0, score - 1)]}` : 'Dùng đủ 4 nhóm ký tự để két an toàn nhất.';
      gE('reg-pw-checks').innerHTML = ck.map(c => `<div class="${c[0] ? 'pw-ok' : 'pw-no'}">${c[0] ? '✓ ' : ''}${c[1]}</div>`).join('');
    }
    function genPassword() {
      const sets = ['ABCDEFGHJKLMNPQRSTUVWXYZ', 'abcdefghijkmnpqrstuvwxyz', '23456789', '!@#$%&*?-_'], all = sets.join(''), r = crypto.getRandomValues(new Uint32Array(18)); let o = sets.map((s, i) => s[r[i] % s.length]); for (let i = 4; i < 16; i++) o.push(all[r[i] % all.length]);
      const pw = o.sort(() => crypto.getRandomValues(new Uint8Array(1))[0] - 128).join(''); ['reg-pass', 'reg-pass2'].forEach(id => { const el = gE(id); el.value = pw; el.type = 'text'; }); updatePasswordStrength(pw); showToast('Đã tạo mật khẩu mạnh. Hãy lưu lại ở nơi an toàn!', 'success');
    }
    function generateRecoveryCode() { const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', raw = Array.from(crypto.getRandomValues(new Uint8Array(16))).map(n => ch[n % ch.length]).join(''); return `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}-${raw.slice(12, 16)}`; }
    function regUserCheck(el) {
      el.value = el.value.toLowerCase().replace(/\s/g, ''); const u = el.value, n = gE('reg-user-note'), ok = /^[a-z0-9_]{3,20}$/.test(u);
      if (!u) { n.textContent = ''; } else if (!ok) { n.className = 'text-[11px] mt-1 text-rose-300'; n.textContent = '3-20 ký tự, chỉ gồm chữ thường a-z, số 0-9 và dấu _'; } else if (getUsersDB()[u]) { n.className = 'text-[11px] mt-1 text-rose-300'; n.textContent = 'Tên này đã có người dùng trên thiết bị'; } else { n.className = 'text-[11px] mt-1 text-emerald-400'; n.textContent = '✓ Có thể sử dụng'; } pfPreview('reg');
    }
    // ---- chế độ & điều hướng form ----
    const REG = { step: 3 }; // đăng ký một bước, hồ sơ chỉnh sau trong Tài khoản
    // ===================== QUÊN MẬT KHẨU QUA GMAIL =====================
    // Gửi email qua EmailJS (https://www.emailjs.com) vì ứng dụng chạy hoàn toàn trên trình duyệt, không có máy chủ.
    // Điền 3 giá trị dưới đây (xem hướng dẫn cuối câu trả lời). Template EmailJS cần: To Email = {{to_email}}, nội dung dùng {{code}}.
    const MAIL_CFG = { serviceId: '', templateId: '', publicKey: '', devShowCode: false };
    const FP = { user: null, hash: null, salt: '', exp: 0, tries: 0, lastSent: 0, cd: null };
    const normGmail = v => String(v || '').trim().toLowerCase();
    const isGmail = v => /^[a-z0-9](?:[a-z0-9._+-]{0,62})@(gmail\.com|googlemail\.com)$/.test(normGmail(v));
    const maskGmail = g => { const [l, d] = g.split('@'); return (l.length <= 2 ? l[0] : l.slice(0, 2)) + '•••••@' + d; };
    function recoverTab(t) {
      gE('rec-mail-box').classList.toggle('hidden', t !== 'mail'); gE('rec-code-form').classList.toggle('hidden', t !== 'code');
      gE('rec-tab-mail').classList.toggle('on', t === 'mail');
      gE('rec-tab-code').classList.toggle('on', t === 'code');
      ['fp-err-1', 'fp-err-2', 'rec-err'].forEach(id => authErr(id, ''));
    }
    function fpReset() { clearInterval(FP.cd); Object.assign(FP, { user: null, hash: null, exp: 0, tries: 0 }); gE('fp-step1').classList.remove('hidden'); gE('fp-step2').classList.add('hidden'); gE('fp-otp').value = ''; gE('fp-new-pass').value = ''; ['fp-err-1', 'fp-err-2'].forEach(id => authErr(id, '')); }
    function fpCooldown() {
      const b = gE('fp-resend'); clearInterval(FP.cd); b.disabled = true;
      const tick = () => { const left = 60 - Math.floor((Date.now() - FP.lastSent) / 1000); if (left <= 0) { b.disabled = false; b.textContent = 'Gửi lại mã'; clearInterval(FP.cd); } else b.textContent = `Gửi lại mã (${left}s)`; };
      tick(); FP.cd = setInterval(tick, 1000);
    }
    async function fpSendMail(to, username, code) {
      if (!MAIL_CFG.serviceId || !MAIL_CFG.templateId || !MAIL_CFG.publicKey) {
        if (MAIL_CFG.devShowCode) { showToast('[DEV] Mã xác nhận: ' + code, 'info'); return; }
        throw new Error('Chưa cấu hình dịch vụ gửi email (MAIL_CFG). Hãy dùng "mã khôi phục" hoặc điền cấu hình EmailJS.');
      }
      const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ service_id: MAIL_CFG.serviceId, template_id: MAIL_CFG.templateId, user_id: MAIL_CFG.publicKey,
          template_params: { to_email: to, username, code, expire_min: 10, app_name: 'Privex' } }) });
      if (!r.ok) throw new Error('Không gửi được email (' + r.status + '): ' + (await r.text()).slice(0, 120));
    }
    async function fpSend(e) {
      if (e) e.preventDefault();
      const btn = gE('fp-send-btn'), errId = FP.user ? 'fp-err-2' : 'fp-err-1'; authErr(errId, '');
      const username = (FP.user || gE('fp-user').value).trim().toLowerCase();
      if (!username) { authErr('fp-err-1', 'Vui lòng nhập tên đăng nhập.'); return; }
      if (Date.now() - FP.lastSent < 60000 && FP.user === username) { authErr(errId, 'Vui lòng chờ hết thời gian đếm ngược rồi gửi lại.'); return; }
      try {
        authBusy(btn, true, 'Đang gửi…'); const user = getUsersDB()[username];
        if (!user) { authErr('fp-err-1', 'Không tìm thấy tài khoản này trên thiết bị.'); return; }
        if (!isGmail(user.gmail)) { authErr('fp-err-1', 'Tài khoản này chưa đăng ký Gmail (tạo từ bản cũ). Hãy dùng tab "Dùng mã khôi phục", sau đó đăng nhập và thêm Gmail.'); return; }
        const code = String(new Uint32Array(crypto.getRandomValues(new Uint32Array(1)))[0] % 1000000).padStart(6, '0'), salt = Array.from(crypto.getRandomValues(new Uint8Array(8))).map(b => b.toString(16).padStart(2, '0')).join('');
        await fpSendMail(user.gmail, username, code);
        Object.assign(FP, { user: username, salt, hash: await sha256Hex(code + ':' + username + ':' + salt), exp: Date.now() + 600000, tries: 0, lastSent: Date.now() });
        gE('fp-mail-mask').textContent = maskGmail(user.gmail); gE('fp-step1').classList.add('hidden'); gE('fp-step2').classList.remove('hidden'); gE('fp-otp').value = ''; gE('fp-otp').focus(); fpCooldown();
        showToast('Đã gửi mã xác nhận về Gmail của bạn.', 'success');
      } catch (err) { console.error(err); authErr(FP.user ? 'fp-err-2' : 'fp-err-1', err.message || String(err)); }
      finally { authBusy(btn, false); }
    }
    async function fpVerify(e) {
      e.preventDefault(); const btn = gE('fp-verify-btn'); authErr('fp-err-2', '');
      const otp = gE('fp-otp').value.trim(), np = gE('fp-new-pass').value;
      if (!FP.user || !FP.hash) { authErr('fp-err-2', 'Phiên xác nhận đã hết hạn, vui lòng gửi lại mã.'); return; }
      if (Date.now() > FP.exp) { authErr('fp-err-2', 'Mã đã hết hạn (10 phút). Hãy bấm "Gửi lại mã".'); return; }
      if (!/^\d{6}$/.test(otp)) { authErr('fp-err-2', 'Mã xác nhận gồm đúng 6 chữ số.'); return; }
      if (np.length < 8) { authErr('fp-err-2', 'Mật khẩu mới cần tối thiểu 8 ký tự.'); return; }
      try {
        authBusy(btn, true, 'Đang xác minh…');
        if (await sha256Hex(otp + ':' + FP.user + ':' + FP.salt) !== FP.hash) {
          FP.tries++; if (FP.tries >= 5) { fpReset(); authErr('fp-err-1', 'Nhập sai quá 5 lần, mã đã bị huỷ. Vui lòng gửi mã mới.'); } else authErr('fp-err-2', `Mã không đúng (${FP.tries}/5 lần).`); return;
        }
        const db = getUsersDB(), user = db[FP.user], username = FP.user; if (!user) { fpReset(); return; }
        user.passHash = await passHashOf(np, username); user.encVault = await encryptVaultData([], np); saveUsersDB(db); fpReset();
        showToast('Đặt lại mật khẩu thành công! Hãy đăng nhập bằng mật khẩu mới.', 'success'); gE('login-user').value = username; gE('login-pass').value = ''; switchAuthMode('login');
      } catch (err) { console.error(err); authErr('fp-err-2', 'Lỗi: ' + (err.message || err)); }
      finally { authBusy(btn, false); }
    }
    // Bắt buộc Gmail với tài khoản cũ + đổi Gmail trong Cài đặt
    function ensureGmail() {
      const u = currentUser && currentUser !== 'demo' ? getUsersDB()[currentUser] : null;
      if (u && !isGmail(u.gmail)) { gE('gate-gmail').value = ''; authErr('gate-err', ''); gE('gmail-gate').classList.remove('hidden'); }
      const cur = gE('settings-gmail-cur'); if (cur) cur.textContent = u && isGmail(u.gmail) ? u.gmail : (currentUser === 'demo' ? 'Tài khoản Demo' : 'Chưa có');
    }
    function saveGateGmail() {
      const g = normGmail(gE('gate-gmail').value); if (!isGmail(g)) { authErr('gate-err', 'Vui lòng nhập Gmail hợp lệ (đuôi @gmail.com).'); return; }
      const db = getUsersDB(); if (!db[currentUser]) return; db[currentUser].gmail = g; saveUsersDB(db); gE('gmail-gate').classList.add('hidden'); ensureGmail(); showToast('Đã lưu Gmail khôi phục.', 'success');
    }
    async function changeGmail() {
      const g = normGmail(gE('settings-gmail-new').value), pw = gE('settings-gmail-pass').value, db = getUsersDB(), u = db[currentUser];
      if (!u) { showToast('Tài khoản Demo không hỗ trợ đổi Gmail.', 'error'); return; }
      if (!isGmail(g)) { showToast('Gmail không hợp lệ (cần đuôi @gmail.com).', 'error'); return; }
      if (!await passMatches(pw, currentUser, u.passHash)) { showToast('Mật khẩu hiện tại không đúng.', 'error'); return; }
      u.gmail = g; saveUsersDB(db); gE('settings-gmail-new').value = ''; gE('settings-gmail-pass').value = ''; ensureGmail(); showToast('Đã cập nhật Gmail khôi phục.', 'success');
    }

    function switchAuthMode(mode) {
      ['login', 'register', 'recover'].forEach(m => { gE(`form-${m}`).classList.toggle('hidden', m !== mode); gE(`auth-tab-${m}`).classList.toggle('on', m === mode); gE(`auth-tab-${m}`).setAttribute('aria-selected', m === mode); });
      ['login-err', 'rec-err', 'fp-err-1', 'fp-err-2', 'reg-err-1', 'reg-err-2', 'reg-err-3'].forEach(id => authErr(id, ''));
      gE('auth-compat').classList.toggle('hidden', _hasSubtle());
      if (mode === 'recover') { recoverTab('mail'); const lu = gE('login-user').value.trim(); if (lu && !FP.user) gE('fp-user').value = lu; }
      if (mode === 'login') renderRecentAccounts(); if (mode === 'register') { if (!PF.reg) initRegisterForm(); regShow(); }
    }
    function renderRecentAccounts() {
      const db = getUsersDB(), names = Object.keys(db).filter(k => k !== 'demo').sort((a, b) => ((db[b].profile || {}).lastLogin || 0) - ((db[a].profile || {}).lastLogin || 0)).slice(0, 4), box = gE('login-recent');
      box.classList.toggle('hidden', !names.length);
      gE('login-recent-list').innerHTML = names.map(n => { const pr = Object.assign(defaultProfile(n), db[n].profile || {}); return `<button type="button" data-h-click="h10" data-a="${hA([n])}" class="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border hairline bg-white/[0.03] hover:bg-white/[0.07] text-xs text-slate-200">${avatarHTML(pr.avatar, pr.display, 24)}${escapeHtml(pr.display)}</button>`; }).join('');
      const last = localStorage.getItem('pclip_last_user'); if (last && !gE('login-user').value) gE('login-user').value = last;
    }
    function initAuthUI() { gE('auth-compat').classList.toggle('hidden', _hasSubtle()); updatePasswordStrength(''); }
    function initRegisterForm() { gE('reg-pfA').innerHTML = pfA('reg'); gE('reg-pfB').innerHTML = pfB('reg'); pfInit('reg', Object.assign(defaultProfile(''), { display: '', purposes: [], role: '' })); }
    function regShow() { REG.step = 3; }
    function regValidate(step) {
      const bad = (id, m, inp) => { authErr(id, m); if (inp && gE(inp)) { gE(inp).classList.add('bad'); gE(inp).focus(); } return false; };
      document.querySelectorAll('#form-register .pf-in.bad').forEach(el => el.classList.remove('bad'));
      if (step === 1) {
        authErr('reg-err-1', ''); const u = gE('reg-user').value.trim().toLowerCase(), pw = gE('reg-pass').value;
        if (!/^[a-z0-9_]{3,20}$/.test(u)) return bad('reg-err-1', 'Tên đăng nhập cần 3-20 ký tự gồm chữ thường, số hoặc dấu _.', 'reg-user');
        if (getUsersDB()[u]) return bad('reg-err-1', 'Tên đăng nhập đã tồn tại, vui lòng chọn tên khác.', 'reg-user');
        if (!isGmail(gE('reg-gmail').value)) return bad('reg-err-1', 'Vui lòng nhập một địa chỉ Gmail hợp lệ (đuôi @gmail.com).', 'reg-gmail');
        if (pw.length < 8 || pwChecks(pw).filter(c => c[0]).length < 3) return bad('reg-err-1', 'Mật khẩu cần tối thiểu 8 ký tự và có ít nhất 3 trong 4 nhóm (hoa/thường, số, ký tự đặc biệt).', 'reg-pass');
        if (pw !== gE('reg-pass2').value) return bad('reg-err-1', 'Hai lần nhập mật khẩu chưa khớp.', 'reg-pass2');
      }
      if (step === 2) { // hồ sơ mặc định, người dùng chỉnh sau
        const d = gE('reg-display'); if (d && d.value.trim().length < 2) d.value = gE('reg-user').value.trim().toLowerCase();
        if (!PF.reg.role) PF.reg.role = 'other'; if (!PF.reg.purposes.size) PF.reg.purposes.add('order');
      }
      if (step === 3) { authErr('reg-err-3', ''); if (!gE('reg-terms').checked) return bad('reg-err-3', 'Hãy đánh dấu đồng ý với chính sách riêng tư để tiếp tục.'); }
      return true;
    }
    async function handleRegister(e) {
      e.preventDefault(); if (REG.step < 3) { regGo(1); return; }
      const btn = gE('reg-submit');
      try {
        for (const st of [1, 2, 3]) if (!regValidate(st)) { REG.step = st; regShow(); return; }
        authBusy(btn, true, 'Đang mã hoá két…');
        const username = gE('reg-user').value.trim().toLowerCase(), password = gE('reg-pass').value, db = getUsersDB();
        if (db[username]) { REG.step = 1; regShow(); authErr('reg-err-1', 'Tên đăng nhập đã tồn tại.'); return; }
        const profile = Object.assign(pfRead('reg'), { created: Date.now(), lastLogin: Date.now() }); if (!profile.email) profile.email = normGmail(gE('reg-gmail').value); const v = id => gE(id).value.trim(), t0 = Date.now();
        const vault = [['Họ tên', v('reg-v-name')], ['Số ĐT', v('reg-v-phone')], ['Email', v('reg-v-email') || profile.email], ['Số CCCD', v('reg-v-cccd')], ['Địa chỉ', v('reg-v-addr')]].filter(x => x[1]).map((x, i) => ({ id: t0 + i, label: x[0], value: x[1] }));
        const recoveryCode = generateRecoveryCode();
        db[username] = { username, gmail: normGmail(gE('reg-gmail').value), passHash: await passHashOf(password, username), recHash: await sha256Hex(recoveryCode), encVault: await encryptVaultData(vault, password), stats: { streak: 1, scans: 0, masked: 0 }, geminiKey: '', profile };
        saveUsersDB(db); localStorage.setItem('pclip_last_user', username);
        const txt = `PRIVACY CLIP - MÃ KHÔI PHỤC\nTài khoản: ${username}\nMã khôi phục: ${recoveryCode}\nLưu ở nơi an toàn, không chia sẻ cho ai.`;
        openCustomModal({
          title: 'Đã tạo tài khoản', body: `Chào ${profile.display}! Hồ sơ cá nhân hoá của bạn đã sẵn sàng. Hãy lưu Mã khôi phục 16 ký tự dưới đây, đây là chìa khóa duy nhất khi quên mật khẩu (hệ thống không lưu mật khẩu gốc):`,
          extraHtml: `<div class="p-3 rounded-xl bg-indigo-500/15 border border-indigo-400/30 font-mono text-center text-base font-bold text-indigo-200 select-all">${recoveryCode}</div><a download="privacy-clip-recovery-${username}.txt" href="data:text/plain;charset=utf-8,${encodeURIComponent(txt)}" class="block text-center text-xs text-indigo-300 hover:underline mt-2">Tải mã khôi phục về máy (.txt)</a>`,
          confirmText: 'Tôi đã lưu, vào ứng dụng', onConfirm: async () => { await enterWorkspace(username, password); showToast(`Chào mừng ${profile.display}! Tài khoản đã sẵn sàng.`, 'success'); }
        });
      } catch (err) { console.error(err); showToast('Không thể tạo tài khoản: ' + (err.message || err), 'error'); authErr('reg-err-3', 'Lỗi: ' + (err.message || err)); }
      finally { authBusy(btn, false); }
    }
    async function handleLogin(e) {
      e.preventDefault(); if (lockoutTimer) return; const btn = gE('login-btn'); authErr('login-err', '');
      const username = gE('login-user').value.trim().toLowerCase(), password = gE('login-pass').value;
      if (!username || !password) { authErr('login-err', 'Vui lòng nhập tên đăng nhập và mật khẩu.'); return; }
      try {
        authBusy(btn, true, 'Đang kiểm tra…');
        if (username === 'demo') { authErr('login-err', 'Dùng thử không cần mật khẩu. Về trang chủ rồi bấm Che ảnh ngay.'); return; }
        const db = getUsersDB(), user = db[username];
        if (!user || !await passMatches(password, username, user.passHash)) { loginFailCount++; if (loginFailCount >= 5) startAuthLockout(); else authErr('login-err', `Sai tên đăng nhập hoặc mật khẩu (${loginFailCount}/5 lần).`); return; }
        loginFailCount = 0; if (gE('login-remember').checked) localStorage.setItem('pclip_last_user', username); else localStorage.removeItem('pclip_last_user');
        user.profile = Object.assign(defaultProfile(username), user.profile || {}, { lastLogin: Date.now() }); saveUsersDB(db); await enterWorkspace(username, password);
      } catch (err) { console.error(err); authErr('login-err', 'Không thể đăng nhập: ' + (err.message || err)); }
      finally { authBusy(btn, false); }
    }

        function startAuthLockout() {
      let sec = 30;
      const banner = document.getElementById('auth-lockout-banner');
      const secEl = document.getElementById('auth-lockout-sec');
      banner.classList.remove('hidden');
      secEl.textContent = sec;
      lockoutTimer = setInterval(() => {
        sec--;
        secEl.textContent = sec;
        if (sec <= 0) {
          clearInterval(lockoutTimer);
          lockoutTimer = null;
          loginFailCount = 0;
          banner.classList.add('hidden');
        }
      }, 1000);
    }

async function handleRecover(e) {
      e.preventDefault(); const btn = gE('rec-btn'); authErr('rec-err', '');
      const username = gE('rec-user').value.trim().toLowerCase(), code = gE('rec-code').value.trim().toUpperCase(), np = gE('rec-new-pass').value;
      if (!username || !code || !np) { authErr('rec-err', 'Vui lòng điền đủ tên đăng nhập, mã khôi phục và mật khẩu mới.'); return; }
      if (np.length < 8) { authErr('rec-err', 'Mật khẩu mới cần tối thiểu 8 ký tự.'); return; }
      try {
        authBusy(btn, true, 'Đang xác minh…'); const db = getUsersDB(), user = db[username];
        if (!user) { authErr('rec-err', 'Không tìm thấy tài khoản này trên thiết bị.'); return; }
        if (await sha256Hex(code) !== user.recHash) { authErr('rec-err', 'Mã khôi phục không chính xác.'); return; }
        user.passHash = await passHashOf(np, username); user.encVault = await encryptVaultData([], np); saveUsersDB(db);
        showToast('Đặt lại mật khẩu thành công! Hãy đăng nhập bằng mật khẩu mới.', 'success'); gE('login-user').value = username; gE('login-pass').value = ''; switchAuthMode('login');
      } catch (err) { console.error(err); authErr('rec-err', 'Lỗi: ' + (err.message || err)); }
      finally { authBusy(btn, false); }
    }

        const DEMO_PROFILE = () => Object.assign(defaultProfile('demo'), { display: 'Khách', role: 'office', age: '', purposes: ['kyc', 'order', 'chat', 'bank'], platforms: ['Facebook', 'Zalo'], level: 'strict', style: 'black', intensity: 100, autoRec: false, accent: 'indigo', avatar: { type: 'emoji', value: '🛡️', color: '#6366F1' } });
    async function loginDemoAccount() {
      const db = getUsersDB();
      if (!db['demo']) {
        const encVault = await encryptVaultData([
          { id: 101, label: 'Họ tên', value: 'Trần Minh Anh' },
          { id: 102, label: 'Số CCCD', value: '001204008899' },
          { id: 103, label: 'Số ĐT', value: '0987654321' },
          { id: 104, label: 'Địa chỉ', value: 'Số 18 Ngõ 42 Phố Duy Tân, Cầu Giấy, Hà Nội' }
        ], 'demo123');
        db['demo'] = {
          profile: DEMO_PROFILE(),
          username: 'demo',
          passHash: await sha256Hex('demo123:demo'),
          recHash: await sha256Hex('DEMO-2026-SAFE-CLIP'),
          encVault,
          stats: { streak: 7, scans: 14, masked: 42 },
          geminiKey: ''
        };
        saveUsersDB(db);
      }
      if (!db['demo'].profile || db['demo'].profile.display === 'Trần Minh Anh') { db['demo'].profile = DEMO_PROFILE(); saveUsersDB(db); }
      await enterWorkspace('demo', 'demo123');
      showToast('Đang dùng thử. Không cần tài khoản, dữ liệu chỉ nằm trên máy này.', 'success');
    }

    async function enterWorkspace(username, password) {
      const db = getUsersDB();
      const user = db[username];
      currentUser = username;
      currentMasterPassword = password;
      try {
        splitVaultPayload(await decryptVaultData(user.encVault, password));
      } catch {
        vaultItems = []; aiKeyStore = {};
      }
      await migrateLegacyGeminiKey(username);
      renderAiKeyManager();
      initAiRelayPanel();
      initStreakForUser();
      refreshOverviewStats();
      renderVaultList();
      renderPiiRulesGrid();
      applyProfile();
      loadHistoryTable();
      navigateTo('app');
      switchAppTab('studio');
      ensureGmail(); setTimeout(histAskOld, 1200);
    }

function profileCompleteness(p) { const c = [p.display && p.display !== currentUser, !!p.email, p.role !== 'other', !!p.age, p.purposes.length > 0, p.platforms.length > 0, p.avatar && p.avatar.type !== 'emoji' || (p.avatar && p.avatar.value !== '🦊')]; return Math.round(c.filter(Boolean).length / c.length * 100); }
    function applyProfile() {
      if (!currentUser) return; const p = getProfile(currentUser), S = studioState; applyAccent(p.accent);
      S.defaults.style = p.style; S.defaults.intensity = p.intensity; S.watermark.text = p.watermark; S.watermark.enabled = !!(LEVELS[p.level] && LEVELS[p.level].wm);
      const wt = gE('wm-text'), we = gE('wm-enabled'); if (wt) wt.value = p.watermark; if (we) we.checked = S.watermark.enabled;
      const wf = gE('wm-font'), ws = gE('wm-size'), wc = gE('wm-color'), wo = gE('wm-opacity');
      if (wf) wf.value = S.watermark.font || 'Inter'; if (ws) ws.value = S.watermark.size || 32;
      if (wc) wc.value = S.watermark.color || '#ffffff'; if (wo) wo.value = S.watermark.opacity || 24;
      const b = gE('app-user-badge'); document.body.dataset.guest = currentUser === 'demo' ? 1 : 0; if (b) b.innerHTML = currentUser === 'demo' ? `<button type="button" class="who-b${p.display === 'Khách' ? ' g-0' : ''}" data-h-click="guestName" aria-label="${escapeHtml(p.display)}, đang dùng thử. Bấm để đổi tên">${avatarHTML(p.avatar, p.display, 18)}<span class="g-n">${escapeHtml(p.display)} <small>dùng thử</small></span><span class="g-s">${escapeHtml(p.display.split(' ').pop())}</span></button>` : `${avatarHTML(p.avatar, p.display, 18)}<span>${escapeHtml(p.display)}</span>`;
      renderPersonalCard(); renderSettingsProfile(); try { renderRegionsList(); } catch { }
    }
    function openPackFor(packId) {
      switchAppTab('studio'); const g = gE('sample-gallery'); g.classList.remove('hidden'); if (!Object.keys(_gal).length) _gal = {}; renderGallery(packId); setTimeout(() => g.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
    function renderPersonalCard() {
      const box = gE('personal-card'); if (!box || !currentUser) return; const p = getProfile(currentUser), role = ROLES.find(r => r[0] === p.role) || ROLES[8], lv = LEVELS[p.level] || LEVELS.balanced, h = new Date().getHours();
      const greet = h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối', comp = profileCompleteness(p), rk = gRank(gdb().st.score), ac = (ACCENTS[p.accent] || ACCENTS.indigo)[1];
      const recs = (p.purposes.length ? p.purposes : ['kyc', 'order', 'chat']).slice(0, 3).map(k => PURPOSES.find(x => x[0] === k)).filter(Boolean), e = escapeHtml;
      box.innerHTML = `<div class="rounded-2xl border hairline bg-[#0B0D14] p-5 md:p-6 relative overflow-hidden"><div class="absolute inset-0 pointer-events-none" style="background:radial-gradient(60% 120% at 0% 0%,${ac}26,transparent 60%)"></div>
        <div class="relative flex flex-wrap items-center gap-4">${avatarHTML(p.avatar, p.display, 64)}
          <div class="flex-1 min-w-[220px]"><div class="text-xs text-slate-400">${greet} 👋</div><h3 class="text-xl font-bold text-white">${e(p.display)}</h3>
            <div class="flex flex-wrap gap-1.5 mt-1.5 text-[11px]"><span class="style-chip">@${e(currentUser)}</span><span class="style-chip">${role[1]} ${role[2]}</span><span class="style-chip">${lv.ic} Mức ${lv.n}</span><span class="style-chip">${MASK_STYLES[p.style][1]} ${MASK_STYLES[p.style][0]} ${p.intensity}%</span><span class="style-chip">${rk.cur[2]} ${rk.cur[1]}</span></div></div>
          <div class="min-w-[200px]"><div class="flex justify-between text-[11px] text-slate-400 mb-1"><span>Hoàn thiện hồ sơ</span><b class="text-white">${comp}%</b></div><div class="h-1.5 rounded-full bg-white/10 overflow-hidden"><div style="width:${comp}%;background:${ac}" class="h-full rounded-full"></div></div>
            <button data-h-click="h11" class="mt-2 text-xs text-indigo-300 hover:underline">${comp < 100 ? 'Hoàn thiện hồ sơ →' : 'Chỉnh sửa hồ sơ →'}</button></div></div>
        <div class="relative mt-4 grid lg:grid-cols-[1fr_2fr] gap-4"><div class="rounded-xl bg-white/[0.03] border hairline p-3 text-xs text-slate-300 leading-relaxed"><b class="text-white">Lời khuyên cho ${role[2].toLowerCase()}</b><p class="mt-1">${ROLE_TIPS[p.role] || ROLE_TIPS.other}</p></div>
          <div class="grid sm:grid-cols-3 gap-2">${recs.map(r => `<button data-h-click="h12" data-a="${hA([r[3]])}" class="text-left p-3 rounded-xl bg-white/[0.03] border hairline hover:border-indigo-400/50 transition"><div class="text-xl">${r[1]}</div><div class="text-xs font-semibold text-white mt-1">${r[2]}</div><div class="text-[11px] text-slate-400">Thử ngay với ảnh mẫu →</div></button>`).join('')}</div></div></div>`;
    }
    function renderSettingsProfile() {
      const box = gE('settings-profile'); if (!box || !currentUser) return; const p = getProfile(currentUser), fd = t => t ? new Date(t).toLocaleString('vi-VN') : '—';
      box.innerHTML = `<div class="between"><h2>Hồ sơ</h2><div class="row"><button data-h-click="pfReset" class="btn btn-sm">Hoàn tác</button><button data-h-click="pfSave" class="btn btn-sm btn-main">Lưu</button></div></div><p class="hint">${currentUser === 'demo' ? 'Bạn đang dùng thử. Tên này chỉ lưu trên máy này.' : `Tên đăng nhập: ${escapeHtml(currentUser)}. Tạo ngày ${new Date(p.created || Date.now()).toLocaleDateString('vi-VN')}.`}</p><div class="two">${pfA('set')}${pfB('set')}</div>`;
      pfInit('set', p);
    }
    function resetProfileForm() { pfInit('set', getProfile(currentUser)); applyAccent(getProfile(currentUser).accent); showToast('Đã hoàn tác các thay đổi chưa lưu.', 'info'); }
    function saveSettingsProfile() {
      const np = pfRead('set'); if (np.display.length < 2) { showToast('Tên hiển thị cần 2-30 ký tự.', 'warn'); return; }
      if (np.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(np.email)) { showToast('Email chưa đúng định dạng.', 'warn'); return; }
      const db = getUsersDB(); if (!db[currentUser]) return; db[currentUser].profile = Object.assign(getProfile(currentUser), np); saveUsersDB(db); applyProfile(); showToast('Đã lưu hồ sơ. Giao diện và kiểu che mặc định đã được cập nhật!', 'success');
    }

        function logoutUser() {
      document.getElementById('quick-lock-overlay').classList.add('hidden');
      applyAccent('indigo');
      currentUser = null;
      currentMasterPassword = '';
      vaultItems = []; vaultHidden = [];
      aiKeyStore = {};
      if (typeof _relayAbort !== 'undefined' && _relayAbort) { try { _relayAbort.abort(); } catch { } }
      if (typeof clearAiRelayMap === 'function') clearAiRelayMap(true);
      if (typeof batchReset === 'function') batchReset(true);
      // Người dùng tiếp theo trên cùng máy không được thấy ảnh, văn bản, lịch sử của người trước
      closeHistoryDetail(); purgeStudioMemoryNow(true); if (_hm.mem) histStore.ramClear(); _hist.rows = []; renderHistoryRows();
      navigateTo('landing');
      showToast('Đã đăng xuất an toàn.', 'info');
    }

    function lockScreenNow() {
      if (!currentUser || currentUser === 'demo') return; // chưa đăng nhập hoặc đang dùng thử: không có mật khẩu để mở nên không khóa
      document.getElementById('unlock-pass-input').value = '';
      document.getElementById('quick-lock-overlay').classList.remove('hidden');
    }

    function unlockScreen() {
      const val = document.getElementById('unlock-pass-input').value;
      if (!currentUser || currentUser === 'demo' || val === currentMasterPassword) {
        document.getElementById('quick-lock-overlay').classList.add('hidden');
        showToast('Đã mở khóa màn hình.', 'success');
      } else {
        showToast('Mật khẩu mở khóa không đúng.', 'error');
      }
    }

    function triggerEmergencyWipe() {
      openCustomModal({
        title: 'XÓA KHẨN CẤP TOÀN BỘ DỮ LIỆU PHIÊN',
        body: 'Hành động này sẽ xóa ngay lập tức ảnh đang xử lý trong RAM, văn bản đang quét, toàn bộ lịch sử quét và khóa phiên làm việc. Tiếp tục?',
        confirmText: 'Xóa ngay lập tức',
        onConfirm: async () => {
          studioState.regions = [];
          studioState.img = null;
          document.getElementById('text-scanner-input').value = '';
          document.getElementById('text-sanitized-output').value = '';
          document.getElementById('text-highlight-preview').innerHTML = '';
          await clearHistoryDB(true);
          logoutUser();
          showToast('Đã hủy toàn bộ dấu vết dữ liệu trên trình duyệt!', 'warn');
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.altKey && (e.key === 'x' || e.key === 'X')) {
        e.preventDefault();
        if (!document.getElementById('view-app').classList.contains('hidden')) {
          triggerEmergencyWipe();
        }
      }
    });

    function switchAppTab(tabName) {
      const box = document.getElementById('tab-' + tabName); if (!box) return;
      document.querySelectorAll('main.stage > section').forEach(x => x.classList.toggle('hidden', x !== box));
      if (tabName === 'history') loadHistoryTable();
      document.dispatchEvent(new CustomEvent('pc:tab', { detail: tabName }));
    }

    function incrementUserStats(scansDelta = 0, maskedDelta = 0) {
      if (!currentUser) return;
      const db = getUsersDB();
      if (!db[currentUser]) return;
      db[currentUser].stats.scans += scansDelta;
      db[currentUser].stats.masked += maskedDelta;
      saveUsersDB(db);
      refreshOverviewStats();
    }

    function refreshOverviewStats() {
      if (!currentUser) return;
      const db = getUsersDB();
      const s = db[currentUser]?.stats || { streak: 1, scans: 0, masked: 0 };
    }

    // =========================================================================
    // 3. ENGINE CHE ẢNH ĐỘC LẬP PHẦN CỨNG (5 KIỂU CHE HOẠT ĐỘNG 100%)
    // =========================================================================
    const SEV = { 3: { n: 'Rất cao', c: 'sev3', col: '#FB7185' }, 2: { n: 'Cao', c: 'sev2', col: '#FBBF24' }, 1: { n: 'Vừa', c: 'sev1', col: '#38BDF8' } };
    const _C = (name, icon, sev, short, risk, rs, ri) => ({ name, icon, sev, short, risk, rs, ri });
    const PII_CATALOG = {
      face: _C('Khuôn mặt', '👤', 3, 'KHUÔN MẶT', 'Dữ liệu sinh trắc học không thể “đổi” như mật khẩu. Có thể bị dùng để làm deepfake, vượt eKYC ngân hàng/ví điện tử và truy vết danh tính.', 'emoji', 100),
      qr: _C('Mã QR, mã vạch', '🔳', 2, 'MÃ QR', 'QR có thể chứa tài khoản ngân hàng, link thanh toán, mã đăng nhập (Zalo/Telegram Web) hoặc vé. Người lạ chỉ cần quét lại là dùng được.', 'black', 100),
      cccd: _C('Số CCCD', '🪪', 3, 'CCCD', 'Khóa định danh duy nhất của công dân: bị dùng để mở tài khoản/vay tiêu dùng giả mạo, vượt eKYC, đăng ký SIM rác.', 'black', 100),
      phone: _C('Số điện thoại', '📞', 2, 'SĐT', 'Dùng để spam, gọi lừa đảo giả danh, SIM swap (chiếm SIM lấy OTP), tra ngược ra Zalo/Facebook và quấy rối.', 'black', 100),
      bank: _C('Số thẻ, số tài khoản', '💳', 3, 'SỐ THẺ/STK', 'Số thẻ kèm hạn dùng/CVV đủ để thanh toán online. Số tài khoản bị dùng để lừa đảo, tra tên chủ tài khoản hoặc làm tài khoản trung gian rửa tiền.', 'dots', 100),
      cardsec: _C('CVV, hạn thẻ', '🔐', 3, 'CVV', 'Phần còn thiếu để thanh toán thẻ online ở nhiều cổng. Lộ là có thể bị trừ tiền ngay.', 'black', 100),
      address: _C('Địa chỉ', '🏠', 2, 'ĐỊA CHỈ', 'Cho phép tìm đến tận nhà, theo dõi lịch sinh hoạt, quấy rối, đột nhập hoặc lừa đảo giao hàng COD đúng địa chỉ thật.', 'black', 100),
      name: _C('Họ tên', '🙍', 1, 'HỌ TÊN', 'Họ tên ghép với SĐT/địa chỉ giúp kẻ xấu giả danh chính xác (giả shipper, CSKH, cơ quan) và tra hồ sơ mạng xã hội của bạn.', 'black', 100),
      email: _C('Email', '✉️', 1, 'EMAIL', 'Email là tên đăng nhập của hầu hết tài khoản: dễ bị phishing, dò mật khẩu bằng dữ liệu rò rỉ và spam.', 'black', 100),
      order: _C('Mã đơn hàng', '📦', 1, 'MÃ ĐƠN', 'Tra mã vận đơn có thể lộ tên, SĐT, địa chỉ; hoặc bị lợi dụng để đổi địa chỉ/hủy đơn, giả mạo hãng vận chuyển.', 'label', 85),
      otp: _C('Mã OTP, PIN', '🔑', 3, 'OTP', 'Mã dùng một lần có thể bị dùng ngay để chiếm tài khoản hoặc xác nhận giao dịch trong vài phút.', 'black', 100),
      dob: _C('Ngày sinh', '🎂', 1, 'NGÀY SINH', 'Thường là câu hỏi bảo mật, gợi ý mật khẩu và thông tin xác minh KYC; ghép với họ tên để giả mạo danh tính.', 'label', 80),
      plate: _C('Biển số xe', '🚗', 1, 'BIỂN SỐ', 'Tra ra chủ xe, địa chỉ, lịch sử phạt nguội; có thể dùng để theo dõi hoặc làm giả giấy tờ xe.', 'black', 100),
      vault: _C('Thông tin trong két', '🗄️', 2, 'VAULT', 'Trùng với thông tin bạn đã cất trong két.', 'black', 95),
      other: _C('Chữ nghi nhạy cảm', '📝', 1, 'ĐÃ CHE', 'Văn bản có dấu hiệu chứa thông tin cá nhân (nhãn SĐT, CCCD, địa chỉ…). Nên kiểm tra lại thủ công.', 'black', 100),
      salary: _C('Số tiền', '💰', 2, 'THU NHẬP', 'Lộ khả năng tài chính khiến bạn thành mục tiêu lừa đảo, đòi nợ hoặc tống tiền; giúp kẻ xấu đoán hạn mức vay và chuyển tiền của bạn.', 'black', 100),
      mst: _C('Mã số thuế', '🧾', 2, 'MST', 'Liên kết với thu nhập, doanh nghiệp và CCCD; dùng để tra cứu, giả mạo hồ sơ thuế hoặc lừa đảo hoàn thuế.', 'black', 95),
      passport: _C('Số hộ chiếu', '🛂', 3, 'HỘ CHIẾU', 'Dùng để đặt vé, xin visa, làm giả giấy tờ và xác minh danh tính quốc tế.', 'black', 100),
      bhxh: _C('Mã BHXH / BHYT', '🏥', 2, 'BHXH', 'Gắn với hồ sơ y tế và lao động; bị lợi dụng để mạo danh nhận trợ cấp hoặc lừa đảo.', 'black', 95),
      ip: _C('Địa chỉ IP', '🌐', 1, 'IP', 'Cho biết vị trí gần đúng, nhà mạng và có thể bị dò quét tấn công vào thiết bị của bạn.', 'label', 80),
      pnr: _C('Mã đặt chỗ (PNR)', '✈️', 2, 'PNR', 'Chỉ cần mã + họ là xem, đổi hoặc huỷ chuyến bay và lấy thông tin hành trình.', 'black', 95),
      gps: _C('Toạ độ GPS', '📍', 2, 'GPS', 'Lộ chính xác nơi ở, nơi làm việc và thói quen di chuyển.', 'black', 95),
      apikey: _C('Khoá API / Token', '🗝️', 3, 'API KEY', 'Ai có khoá đều dùng được dịch vụ thay bạn: tốn tiền, đọc/ghi dữ liệu. Phải thu hồi ngay nếu đã lộ.', 'black', 100),
      iban: _C('Mã SWIFT, IBAN', '🏦', 2, 'IBAN', 'Thông tin ngân hàng thụ hưởng, dùng cho chuyển tiền gian lận.', 'black', 90),
      social: _C('Link mạng xã hội', '🔗', 1, 'MXH', 'Dẫn thẳng tới hồ sơ cá nhân, ảnh, bạn bè: dễ bị săn thông tin và quấy rối.', 'black', 100),
      vin: _C('Số khung xe (VIN)', '🔧', 1, 'VIN', 'Tra ra lịch sử/chủ xe và có thể dùng làm giấy tờ xe giả.', 'label', 85),
      manual: _C('Vùng khoanh tay', '✋', 1, 'ĐÃ CHE', 'Do bạn tự khoanh. Hãy gán đúng loại thông tin (trong danh sách vùng) để xem rủi ro và áp dụng kiểu che phù hợp.', 'black', 100)
    };
    const CAT_ICON = { face: 'face', qr: 'qr', cccd: 'card', phone: 'phone', bank: 'bank', cardsec: 'key', address: 'home', name: 'user', email: 'mail', order: 'box', otp: 'key', dob: 'cal', plate: 'car', vault: 'safe', other: 'doc', salary: 'money', mst: 'doc', passport: 'card', bhxh: 'doc', ip: 'pin', pnr: 'doc', gps: 'pin', apikey: 'key', iban: 'bank', social: 'link', vin: 'car', manual: 'pen' };
    const svgIcon = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
    Object.entries(PII_CATALOG).forEach(([k, c]) => { c.icon = svgIcon(CAT_ICON[k] || 'doc'); });
    const MASK_STYLES = {
      pixelate: ['Pixelate', '🟦', 'repeating-conic-gradient(#6366F1 0 25%,#A5B4FC 0 50%) 0 0/9px 9px'],
      blur: ['Mờ mịn', '🌫️', 'radial-gradient(circle,#A5B4FC,#312E81)'],
      frost: ['Kính mờ', '🧊', 'linear-gradient(135deg,rgba(255,255,255,.75),rgba(148,163,184,.35))'],
      scramble: ['Xáo trộn', '🧩', 'repeating-conic-gradient(#F472B6 0 25%,#38BDF8 0 50%,#FBBF24 0 75%,#34D399 0) 0 0/10px 10px'],
      noise: ['Nhiễu tĩnh', '📺', 'repeating-linear-gradient(45deg,#111 0 2px,#999 2px 3px,#333 3px 5px)'],
      black: ['Bôi đen', '⬛', '#07080C'],
      stripe: ['Sọc', '🚧', 'repeating-linear-gradient(135deg,#F59E0B 0 4px,#111522 4px 8px)'],
      label: ['Nhãn loại', '🏷️', 'linear-gradient(90deg,#FB7185 0 14%,#0F172A 14%)'],
      dots: ['Chấm •••', '⚫', '#0F172A'],
      emoji: ['Sticker', '😎', '#1E1B4B']
    };
    const SOLID = new Set(['black', 'stripe', 'label', 'dots', 'emoji']);
    // 3 = xóa hẳn nội dung gốc; khảm/mờ/kính/nhiễu/xáo trộn vẫn giữ lại dấu vết nên cao nhất chỉ được mức 2
    function safetyLevel(s, i) { return SOLID.has(s) ? 3 : i >= 70 ? 2 : 1; }
    function maskPreview(s) { s = String(s || '').trim(); return s.length <= 4 ? '••••' : s.slice(0, 2) + '•'.repeat(Math.min(8, s.length - 4)) + s.slice(-2); }
    function hashSeed(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
    function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function classifyText(t) {
      const rules = [['otp', /otp|mã xác thực|\bpin\b/i], ['cardsec', /\bcvv|\bcvc|\bexp\b|hết hạn/i], ['cccd', /cccd|cmnd|căn cước|(?<!\d)0\d{2}(?:[ .\u00A0-]?\d{3}){3}(?!\d)/i], ['phone', /\bs[đðd]t|điện thoại|hotline|(?:\+84|(?<!\d)0)[ .\u00A0-]?[35789](?:[ .\u00A0-]?\d){8}(?!\d)/i], ['email', /@/], ['bank', /stk|số tài khoản|ngân hàng|số thẻ|\b(?:\d{4}[\s-]?){3,4}\d{1,4}\b/i], ['order', /mã đơn|vận đơn|spxvn|ghtk|ghn|vnpost/i], ['address', /địa chỉ|đ\/c|phường|quận|huyện|số \d+/i], ['name', /người nhận|họ (?:và )?tên|khách hàng/i], ['dob', /ngày sinh|\b\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}\b/i], ['plate', /biển số/i]];
      t = t.normalize('NFC').replace(/(?<=\d)[oO](?=[\doO ])/g, '0'); // OCR hay đọc số 0 thành chữ O
      for (const [c, re] of rules) if (re.test(t)) return c;
      return /(?:\d[ .\u00A0-]?){8,}\d/.test(t) ? 'other' : null; // dãy từ 9 chữ số trở lên: thà che nhầm còn hơn bỏ sót
    }
    let _noiseTile = null;
    function noisePat(c) {
      if (!_noiseTile) { _noiseTile = document.createElement('canvas'); _noiseTile.width = _noiseTile.height = 128; const x = _noiseTile.getContext('2d'), id = x.createImageData(128, 128), r = rng(20260); for (let i = 0; i < id.data.length; i += 4) { const v = Math.floor(r() * 255), g = v < 110 ? v * .5 : v; id.data[i] = g; id.data[i + 1] = g; id.data[i + 2] = Math.min(255, g + 12); id.data[i + 3] = 255; } x.putImageData(id, 0, 0); }
      return c.createPattern(_noiseTile, 'repeat');
    }
    function shrink(src, sx, sy, sw, sh, tw, th) {
      let cw = sw, ch = sh, cur = document.createElement('canvas'); cur.width = cw; cur.height = ch; cur.getContext('2d').drawImage(src, sx, sy, sw, sh, 0, 0, cw, ch);
      while (cw > tw * 2 || ch > th * 2) { const nw = Math.max(tw, Math.ceil(cw / 2)), nh = Math.max(th, Math.ceil(ch / 2)), n = document.createElement('canvas'); n.width = nw; n.height = nh; const nc = n.getContext('2d'); nc.imageSmoothingQuality = 'high'; nc.drawImage(cur, 0, 0, cw, ch, 0, 0, nw, nh); cur = n; cw = nw; ch = nh; }
      if (cw !== tw || ch !== th) { const f = document.createElement('canvas'); f.width = tw; f.height = th; f.getContext('2d').drawImage(cur, 0, 0, cw, ch, 0, 0, tw, th); cur = f; }
      return cur;
    }
    // region: {x,y,w,h,style,intensity(5-100),emoji,shape,pad,cat,id}
    function applyMaskToContext(c, src, r) {
      const pad = +r.pad || 0; let x = Math.round(r.x - pad), y = Math.round(r.y - pad), w = Math.round(r.w + pad * 2), h = Math.round(r.h + pad * 2);
      const x2 = Math.min(src.width, x + w), y2 = Math.min(src.height, y + h); x = Math.max(0, x); y = Math.max(0, y); w = x2 - x; h = y2 - y;
      if (w <= 2 || h <= 2) return;
      const style = r.style || 'black', t = Math.min(1, Math.max(.05, (+r.intensity || 75) / 100)), md = Math.min(w, h);
      const cat = PII_CATALOG[r.cat] || PII_CATALOG.other, al = 1 /* kiểu đặc luôn che kín */, rnd = rng(hashSeed(String(r.id || 'x')));
      c.save(); c.beginPath();
      if (r.shape === 'ellipse') c.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); else if (r.shape === 'round' && c.roundRect) c.roundRect(x, y, w, h, md * .22); else c.rect(x, y, w, h);
      c.clip();
      const txt = (s, col) => { let fs = Math.max(9, Math.floor(md * .5)); c.font = `700 ${fs}px Inter,sans-serif`; while (c.measureText(s).width > w - 10 && fs > 7) { fs--; c.font = `700 ${fs}px Inter,sans-serif`; } c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x + w / 2, y + h / 2); };
      if (style === 'pixelate') {
        const b = Math.max(4, md * (.08 + .5 * t)), sw = Math.max(1, Math.round(w / b)), sh = Math.max(1, Math.round(h / b));
        c.imageSmoothingEnabled = false; c.drawImage(shrink(src, x, y, w, h, sw, sh), 0, 0, sw, sh, x, y, w, h); c.imageSmoothingEnabled = true;
      } else if (style === 'blur' || style === 'frost' || style === 'noise') {
        const k = style === 'frost' ? Math.min(1, t * .8 + .2) : style === 'noise' ? .8 : t, p = Math.max(3, md * (.05 + .4 * k)), bw = Math.max(2, Math.round(w / p)), bh = Math.max(2, Math.round(h / p));
        c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(shrink(src, x, y, w, h, bw, bh), 0, 0, bw, bh, x, y, w, h);
        if (style === 'frost') { c.fillStyle = `rgba(226,232,255,${.18 + .32 * t})`; c.fillRect(x, y, w, h); c.globalAlpha = .08 + .14 * t; c.fillStyle = noisePat(c); c.fillRect(x, y, w, h); c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,.45)'; c.strokeRect(x + .5, y + .5, w - 1, h - 1); }
        if (style === 'noise') { c.globalAlpha = Math.min(1, .35 + .65 * t); c.fillStyle = noisePat(c); c.fillRect(x, y, w, h); c.globalAlpha = 1; }
      } else if (style === 'scramble') {
        const s = Math.max(4, Math.round(md * (.3 - .22 * t))), cols = Math.ceil(w / s), rows = Math.ceil(h / s), idx = [...Array(cols * rows).keys()];
        for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
        let ax = null; if (t >= .6) { const a = document.createElement('canvas'); a.width = a.height = 1; ax = a.getContext('2d', { willReadFrequently: true }); }
        idx.forEach((si, di) => {
          const dx = x + (di % cols) * s, dy = y + Math.floor(di / cols) * s, sx = x + (si % cols) * s, sy = y + Math.floor(si / cols) * s;
          const tw = Math.min(s, x + w - dx), th = Math.min(s, y + h - dy), sw = Math.min(s, x + w - sx), sh = Math.min(s, y + h - sy);
          if (ax) { ax.drawImage(src, sx, sy, sw, sh, 0, 0, 1, 1); const d = ax.getImageData(0, 0, 1, 1).data; c.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; c.fillRect(dx, dy, tw, th); } else c.drawImage(src, sx, sy, sw, sh, dx, dy, tw, th);
        });
      } else {
        const bg = (rgb) => { c.fillStyle = `rgba(${rgb},${al})`; c.fillRect(x, y, w, h); };
        if (style === 'black') bg('7,8,12');
        else if (style === 'stripe') { bg('17,21,34'); c.globalAlpha = al; c.strokeStyle = '#F59E0B'; c.lineWidth = Math.max(4, md * .14); const st = c.lineWidth * 2.2; for (let d = -h; d < w + h; d += st) { c.beginPath(); c.moveTo(x + d, y); c.lineTo(x + d - h, y + h); c.stroke(); } c.globalAlpha = 1; }
        else if (style === 'label') { bg('12,16,30'); c.fillStyle = SEV[cat.sev].col; c.fillRect(x, y, Math.max(4, md * .12), h); txt(cat.short, '#F8FAFC'); }
        else if (style === 'dots') { bg('10,12,20'); txt('•'.repeat(Math.min(40, Math.max(4, Math.round(w / (md * .35))))), '#94A3B8'); }
        else { bg('15,18,28'); const fs = Math.max(16, Math.floor(md * .76)); c.font = `${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(r.emoji || '😎', x + w / 2, y + h / 2 + fs * .05); }
        c.strokeStyle = 'rgba(255,255,255,.12)'; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
      }
      c.restore();
    }


    // =========================================================================
    // 4. HERO INTERACTIVE MOCKUP TRÊN LANDING PAGE (CÓ MÃ QR THẬT)
    // =========================================================================
    let heroSourceCanvas = null;

    function buildRealisticSampleCanvas(width = 880, height = 500) {
      const c = document.createElement('canvas');
      c.width = width;
      c.height = height;
      const ctx = c.getContext('2d');

      // Nền bàn làm việc tối sang trọng
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#121624');
      bgGrad.addColorStop(1, '#090B12');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Thẻ Phiếu Giao Hàng bên trái
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.roundRect(36, 36, 480, 428, 16);
      ctx.fill();

      // Header phiếu
      ctx.fillStyle = '#1E1B4B';
      ctx.beginPath();
      ctx.roundRect(36, 36, 480, 56, [16, 16, 0, 0]);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText('PHIẾU VẬN CHUYỂN HỎA TỐC • VN-2026', 56, 70);

      // Thông tin văn bản tiếng Việt rõ nét để OCR và người dùng thấy rõ
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.fillText('Người nhận: TRẦN MINH ANH', 56, 122);
      ctx.font = '14px Inter, sans-serif';
      ctx.fillText('SĐT: 0987 654 321', 56, 150);
      ctx.fillText('CCCD: 001204008899', 56, 178);
      ctx.fillText('Địa chỉ: Số 18 Duy Tân, Cầu Giấy, Hà Nội', 56, 206);
      ctx.fillText('Mã đơn: SPXVN069928412', 56, 234);

      // Vẽ mã QR thật hợp lệ (Version 1/2 Finder + Timing + Data pattern quét được bởi jsQR)
      drawScannableQR(ctx, 355, 112, 136, 'https://pclip.vn/order/SPXVN069928412');

      // Đường kẻ ngang
      ctx.strokeStyle = '#CBD5E1';
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(56, 266);
      ctx.lineTo(496, 266);
      ctx.stroke();
      ctx.setLineDash([]);

      // Thẻ ngân hàng mô phỏng ở dưới
      const cardGrad = ctx.createLinearGradient(56, 286, 496, 440);
      cardGrad.addColorStop(0, '#312E81');
      cardGrad.addColorStop(1, '#4C1D95');
      ctx.fillStyle = cardGrad;
      ctx.beginPath();
      ctx.roundRect(56, 286, 440, 156, 14);
      ctx.fill();

      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.roundRect(80, 316, 44, 32, 6);
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 18px JetBrains Mono, monospace';
      ctx.fillText('4532  8910  2341  7788', 80, 382);
      ctx.font = '12px Inter, sans-serif';
      ctx.fillStyle = '#CBD5E1';
      ctx.fillText('TRAN MINH ANH   •   EXP 09/29   •   CVV 842', 80, 414);

      // Khung ảnh chân dung bên phải (Sắc độ da YCbCr thật để Face Scanner nhận diện)
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.roundRect(544, 36, 300, 428, 16);
      ctx.fill();

      // Nền ảnh chân dung
      const skyGrad = ctx.createLinearGradient(544, 36, 544, 464);
      skyGrad.addColorStop(0, '#38BDF8');
      skyGrad.addColorStop(1, '#0284C7');
      ctx.fillStyle = skyGrad;
      ctx.beginPath();
      ctx.roundRect(558, 50, 272, 330, 12);
      ctx.fill();

      // Áo & Vai
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.ellipse(694, 385, 92, 68, 0, Math.PI, 0);
      ctx.fill();

      // Cổ & Khuôn mặt (màu da tự nhiên RGB(224, 172, 138) -> YCbCr chuẩn)
      ctx.fillStyle = '#D99B78';
      ctx.fillRect(674, 265, 40, 48);

      ctx.fillStyle = '#E6AD8A';
      ctx.beginPath();
      ctx.ellipse(694, 210, 56, 72, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tóc
      ctx.fillStyle = '#18181B';
      ctx.beginPath();
      ctx.ellipse(694, 168, 60, 42, 0, Math.PI, 0);
      ctx.fill();

      // Mắt, mũi, miệng
      ctx.fillStyle = '#18181B';
      ctx.beginPath();
      ctx.arc(674, 204, 5, 0, Math.PI * 2);
      ctx.arc(714, 204, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#9A5B40';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(694, 232, 16, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();

      // Chú thích ảnh
      ctx.fillStyle = '#F8FAFC';
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.fillText('Ảnh Check-in Văn phòng', 562, 412);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px Inter, sans-serif';
      ctx.fillText('Chứa khuôn mặt & thẻ nhân viên', 562, 434);

      return c;
    }

    // Tạo ma trận QR Version 1 (21x21) chuẩn ISO để jsQR đọc được 100%
    function drawScannableQR(ctx, x, y, size, text) {
      // Mã QR thật, quét được, trỏ tới địa chỉ minh hoạ https://example.vn/don-hang-mau
      const grid = '1fca97f 1058e41 174c15d 1757b5d 174e95d 105ce41 1fd557f c500 1f7bcaa 13030a2 11e472b d92361 1ecded7 199292a 11c5e7b 16967f1 1a6bdf4 1ab18 1fd0d57 104911a 1751bf6 175aadf 175960d 10555b9 1fdfcff'.split(' ').map(h => [...parseInt(h, 16).toString(2).padStart(25, '0')].map(Number));
      const modules = grid.length, cell = size / modules;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x - 6, y - 6, size + 12, size + 12);

      ctx.fillStyle = '#090B10';
      for (let r = 0; r < modules; r++) {
        for (let c = 0; c < modules; c++) {
          if (grid[r][c] === 1) {
            const px = Math.round(x + c * cell), py = Math.round(y + r * cell); ctx.fillRect(px, py, Math.round(x + (c + 1) * cell) - px, Math.round(y + (r + 1) * cell) - py);
          }
        }
      }
    }

    // =========================================================================
    // 5. STUDIO CHE ẢNH 60FPS (VẼ, KÉO, RESIZE, CROP, QUÉT QR/MẶT/OCR/GEMINI)
    // =========================================================================
const studioState = {
      img: null, sourceCanvas: document.createElement('canvas'), ver: 0,
      regions: [], // { id, cat, source, label, sample, x, y, w, h, custom:{style,intensity,emoji,shape,pad} }
      selectedId: null,
      defaults: { style: 'black', intensity: 100, emoji: '😎', shape: 'rect', pad: 0 },
      typeRules: {}, scope: 'all', showLabels: true,
      zoom: 1, comparePct: 100, manualDraw: true, cropMode: false, cropRect: null,
      watermark: { enabled: false, text: 'CHỈ DÙNG ĐỂ XÁC MINH TÀI KHOẢN • 2026', font: 'Inter', size: 32, color: '#ffffff', opacity: 24 },
      overlays: [], selectedOverlayId: null, scanned: new Set(), scanFail: new Set(),
      history: [], redoStack: [], dragAction: null
    };
    const snap = () => JSON.stringify({ r: studioState.regions, d: studioState.defaults, t: studioState.typeRules });
    function pushStudioHistory() { studioState.history.push(snap()); if (studioState.history.length > 40) studioState.history.shift(); studioState.redoStack = []; }
    function burstHistory() { if (!studioState._b) { pushStudioHistory(); studioState._b = true; } clearTimeout(studioState._bt); studioState._bt = setTimeout(() => studioState._b = false, 700); }
    function restoreSnap(s) { const o = JSON.parse(s); studioState.regions = o.r; studioState.defaults = o.d; studioState.typeRules = o.t; if (!studioState.regions.some(r => r.id === studioState.selectedId)) studioState.selectedId = studioState.regions[0]?.id || null; }
    function studioUndo() { if (!studioState.history.length) return; studioState.redoStack.push(snap()); restoreSnap(studioState.history.pop()); renderRegionsList(); }
    function studioRedo() { if (!studioState.redoStack.length) return; studioState.history.push(snap()); restoreSnap(studioState.redoStack.pop()); renderRegionsList(); }

    function loadCanvasIntoStudio(srcCanvas) {
      studioState.sourceCanvas.width = srcCanvas.width;
      studioState.sourceCanvas.height = srcCanvas.height;
      studioState.sourceCanvas.getContext('2d').drawImage(srcCanvas, 0, 0);
      studioState.img = srcCanvas;
      studioState.ver++;
      studioState.meta = studioState.nextMeta || { origin: 'upload', name: 'Ảnh tải lên' }; studioState.nextMeta = null;
      studioState.typeRules = {};
      studioState.regions = [];
      studioState.scanned = new Set(); studioState.scanFail = new Set();
      studioState.overlays = [];
      studioState.selectedOverlayId = null;
      studioState.selectedId = null;
      studioState.history = [];
      studioState.redoStack = [];
      updateStudioZoom(100);
      renderRegionsList();
    }

    const R = {
      pick: a => a[Math.floor(Math.random() * a.length)], n: m => 1 + Math.floor(Math.random() * m),
      d: n => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join(''),
      name: () => R.pick(['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ']) + ' ' + R.pick(['Văn', 'Thị', 'Minh', 'Ngọc', 'Quốc']) + ' ' + R.pick(['An', 'Anh', 'Bình', 'Hà', 'Khoa', 'Linh', 'Phúc']),
      phone: () => '0' + R.pick(['9', '3', '7', '8']) + R.d(8), cccd: () => '0' + R.d(11), card: () => [1, 2, 3, 4].map(() => R.d(4)).join(' '), stk: () => R.d(12), otp: () => R.d(6),
      dob: () => String(R.n(28)).padStart(2, '0') + '/' + String(R.n(12)).padStart(2, '0') + '/' + (1975 + R.n(30)),
      addr: () => 'Số ' + R.n(120) + ' ' + R.pick(['Duy Tân', 'Láng Hạ', 'Nguyễn Trãi', 'Lê Lợi']) + ', ' + R.pick(['Cầu Giấy', 'Quận 1', 'Hải Châu', 'Thanh Xuân']) + ', ' + R.pick(['Hà Nội', 'TP.HCM', 'Đà Nẵng']),
      email: () => R.pick(['minh', 'anh.tran', 'linh.le', 'khoa99']) + R.d(2) + '@gmail.com', order: () => R.pick(['SPXVN', 'GHTK', 'GHN']) + R.d(9)
    };
    function drawFace(c, cx, cy, s, tone) {
      c.fillStyle = '#2B1B14'; c.beginPath(); c.ellipse(cx, cy - s * .12, s * .46, s * .5, 0, 0, 7); c.fill();
      c.fillStyle = tone; c.beginPath(); c.ellipse(cx, cy + s * .04, s * .4, s * .48, 0, 0, 7); c.fill();
      c.fillStyle = '#18181B'; [-1, 1].forEach(k => { c.beginPath(); c.arc(cx + k * s * .15, cy - s * .02, s * .04, 0, 7); c.fill(); });
      c.strokeStyle = '#9A5B40'; c.lineWidth = Math.max(2, s * .02); c.beginPath(); c.arc(cx, cy + s * .14, s * .12, .15 * Math.PI, .85 * Math.PI); c.stroke();
      return { x: cx - s * .42, y: cy - s * .5, w: s * .84, h: s };
    }
    // o: {title,theme,paper,rows:[[nhãn,giá trị,loại]],qr,face,faces:[[cx,cy,s]],chat,foot}
    function drawSample(o) {
      const W = 920, H = 520, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), regs = [];
      const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#121624'); g.addColorStop(1, '#090B12'); c.fillStyle = g; c.fillRect(0, 0, W, H);
      c.fillStyle = o.paper || '#F8FAFC'; c.beginPath(); c.roundRect(50, 40, 820, 440, 18); c.fill();
      c.textBaseline = 'alphabetic';
      if (o.title) { c.fillStyle = o.theme; c.beginPath(); c.roundRect(50, 40, 820, 58, [18, 18, 0, 0]); c.fill(); c.fillStyle = '#fff'; c.font = '700 20px Inter,sans-serif'; c.fillText(o.title, 80, 77); }
      const tx = 90;
      if (o.doc) { // văn bản tự do: mỗi dòng gồm các đoạn chữ, đoạn [chữ, loại] là thông tin nhạy cảm
        const D = o.doc; let y = o.title ? 150 : 105;
        D.lines.forEach(l => {
          const sz = l.size || D.size || 18; c.font = `${l.b ? '700' : '400'} ${sz}px Inter,sans-serif`; y += l.mt || 0;
          const segs = l.t.map(t => Array.isArray(t) ? t : [t, null]), ws = segs.map(([t]) => c.measureText(t).width), tw = ws.reduce((a, b) => a + b, 0);
          let x = l.c ? (W - tw) / 2 : 90; c.fillStyle = l.col || o.ink || '#111827';
          segs.forEach(([t, k], i) => { c.fillText(t, x, y); if (k) regs.push({ cat: k, x, y: y - sz, w: ws[i], h: sz + 8, sample: maskPreview(t) }); x += ws[i]; });
          y += l.h || D.lh || Math.round(sz * 1.75);
        });
      } else if (o.chat) {
        let y = 140; c.font = '17px Inter,sans-serif';
        o.rows.forEach(([l, v, cat], i) => {
          const lw = c.measureText(l).width; c.font = '700 17px Inter,sans-serif'; const vw = c.measureText(v).width, bw = lw + vw + 32, right = i % 2, bx = right ? 830 - bw : 80;
          c.fillStyle = right ? '#0068FF' : '#E2E8F0'; c.beginPath(); c.roundRect(bx, y - 24, bw, 42, 16); c.fill();
          c.font = '17px Inter,sans-serif'; c.fillStyle = right ? '#fff' : '#0F172A'; c.fillText(l, bx + 16, y + 4);
          c.font = '700 17px Inter,sans-serif'; c.fillText(v, bx + 16 + lw, y + 4); if (cat) regs.push({ cat, x: bx + 16 + lw, y: y - 14, w: vw, h: 24, sample: maskPreview(v) });
          y += 62;
        });
      } else {
        let y = o.faces ? 385 : 142; const st = o.faces ? 44 : (o.step || 58);
        o.rows.forEach(([l, v, cat]) => {
          c.fillStyle = '#64748B'; c.font = '13px Inter,sans-serif'; c.fillText(l, tx, y - 16);
          c.fillStyle = '#0F172A'; c.font = '600 20px Inter,sans-serif'; const w = c.measureText(v).width; c.fillText(v, tx, y + 8);
          if (cat) regs.push({ cat, x: tx, y: y - 10, w, h: 26, sample: maskPreview(v) }); y += st;
        });
      }
      if (o.qr) { const z = 150, qx = 690, qy = 150; drawScannableQR(c, qx, qy, z, o.qr); regs.push({ cat: 'qr', x: qx, y: qy, w: z, h: z, sample: '' }); }
      if (o.face) { const f = drawFace(c, 740, 250, 150, '#E3A981'); regs.push({ cat: 'face', ...f, sample: '' }); }
      if (o.faces) { c.fillStyle = '#BAE6FD'; c.fillRect(90, 115, 740, 240); o.faces.forEach(([cx, cy, z], i) => { const f = drawFace(c, cx, cy, z, ['#E3A981', '#D99A74', '#EDBB94'][i % 3]); regs.push({ cat: 'face', ...f, sample: '' }); }); }
      if (o.foot) { c.fillStyle = '#94A3B8'; c.font = '12px Inter,sans-serif'; c.fillText(o.foot, 80, 465); }
      return { canvas: cv, regs };
    }
    const SAMPLE_PACKS = {
      kyc_id: { name: 'CCCD / KYC', icon: '🪪', cfg: { style: 'black', intensity: 100, wm: true }, note: 'Bôi đen 100% + watermark chéo chống lạm dụng', v: [
        ['Căn cước công dân', () => ({ title: 'CĂN CƯỚC CÔNG DÂN', theme: '#B91C1C', face: 1, rows: [['Họ và tên', R.name(), 'name'], ['Số', R.cccd(), 'cccd'], ['Ngày sinh', R.dob(), 'dob'], ['Nơi thường trú', R.addr(), 'address']] })],
        ['Hộ chiếu', () => ({ title: 'HỘ CHIẾU / PASSPORT', theme: '#1E3A8A', face: 1, rows: [['Họ tên', R.name(), 'name'], ['Số hộ chiếu', 'B' + R.d(7), 'cccd'], ['Ngày sinh', R.dob(), 'dob']] })],
        ['Thẻ sinh viên', () => ({ title: 'THẺ SINH VIÊN', theme: '#047857', face: 1, qr: null, rows: [['Họ tên', R.name(), 'name'], ['Mã sinh viên', R.d(8), 'other'], ['Điện thoại', R.phone(), 'phone'], ['Email', R.email(), 'email']] })]] },
      fb_flex: { name: 'Khoe đơn hàng', icon: '📦', cfg: { style: 'black', intensity: 100, wm: false }, note: 'Bôi đen QR/SĐT/địa chỉ, giữ lại tên sản phẩm', v: [
        ['Phiếu giao hàng', () => ({ title: 'PHIẾU GIAO HÀNG', theme: '#EA580C', qr: 'https://track.example.vn/' + R.d(8), rows: [['Người nhận', R.name(), 'name'], ['Điện thoại', R.phone(), 'phone'], ['Địa chỉ', R.addr(), 'address'], ['Mã vận đơn', R.order(), 'order']] })],
        ['Đơn hàng online', () => ({ title: 'CHI TIẾT ĐƠN HÀNG', theme: '#F97316', rows: [['Người nhận', R.name(), 'name'], ['Điện thoại', R.phone(), 'phone'], ['Email', R.email(), 'email'], ['Mã đơn', R.order(), 'order']], foot: 'Sản phẩm: Tai nghe không dây x1' })],
        ['Vé sự kiện', () => ({ title: 'VÉ SỰ KIỆN', theme: '#7C3AED', qr: 'https://ticket.example.vn/' + R.d(8), rows: [['Tên người mua', R.name(), 'name'], ['Email nhận vé', R.email(), 'email'], ['Mã vé', R.order(), 'order']] })]] },
      travel_checkin: { name: 'Check-in du lịch', icon: '✈️', cfg: { style: 'emoji', intensity: 100, wm: false }, note: 'Sticker emoji, che mã đặt chỗ và QR', v: [
        ['Thẻ lên máy bay', () => ({ title: 'BOARDING PASS', theme: '#0369A1', qr: 'PNR' + R.d(6), rows: [['Hành khách', R.name().toUpperCase(), 'name'], ['Mã đặt chỗ (PNR)', 'PNR: ' + R.pick(['QX7', 'LM4', 'ZK9']) + R.d(3), 'order'], ['Hộ chiếu', 'B' + R.d(7), 'cccd']], foot: 'HAN → SGN • Gate 12 • Seat 14A' })],
        ['Đặt phòng khách sạn', () => ({ title: 'XÁC NHẬN ĐẶT PHÒNG', theme: '#0F766E', rows: [['Khách', R.name(), 'name'], ['Điện thoại', R.phone(), 'phone'], ['Email', R.email(), 'email'], ['Mã đặt phòng', R.order(), 'order']] })],
        ['Ảnh check-in', () => ({ title: 'ẢNH CHECK-IN CHUYẾN ĐI', theme: '#0EA5E9', faces: [[300, 235, 130], [460, 245, 150], [620, 235, 120]], rows: [['Tên', R.name(), 'name'], ['Điện thoại liên hệ', R.phone(), 'phone']] })]] },
      chat_screenshot: { name: 'Chụp màn hình chat', icon: '💬', cfg: { style: 'black', intensity: 100, wm: false }, note: 'Bôi đen, chỉ che phần giá trị nhạy cảm', v: [
        ['Chat Zalo', () => ({ title: 'Zalo • Nhóm bạn thân', theme: '#0068FF', chat: 1, rows: [['Số mình là ', R.phone(), 'phone'], ['STK: ', R.stk(), 'bank'], ['Nhà mình ở ', R.addr(), 'address'], ['Mã OTP: ', R.otp(), 'otp']] })],
        ['Chat chăm sóc khách hàng', () => ({ title: 'Hỗ trợ khách hàng', theme: '#475569', chat: 1, rows: [['Mã đơn: ', R.order(), 'order'], ['Email: ', R.email(), 'email'], ['SĐT: ', R.phone(), 'phone'], ['Tên: ', R.name(), 'name']] })],
        ['Chat ngân hàng', () => ({ title: 'Ngân hàng số • Hỗ trợ', theme: '#15803D', chat: 1, rows: [['Số thẻ: ', R.card(), 'bank'], ['CCCD: ', R.cccd(), 'cccd'], ['OTP: ', R.otp(), 'otp'], ['CVV: ', R.d(3), 'cardsec']] })]] },
      bank_receipt: { name: 'Biên lai ngân hàng', icon: '🧾', cfg: { style: 'stripe', intensity: 100, wm: false }, note: 'Sọc bảo mật 100% cho STK, thẻ và mã giao dịch', v: [
        ['Biên lai chuyển khoản', () => ({ title: 'CHUYỂN KHOẢN THÀNH CÔNG', theme: '#166534', qr: 'https://bank.example.vn/' + R.d(8), rows: [['Người nhận', R.name(), 'name'], ['Số tài khoản', R.stk(), 'bank'], ['Số tiền', '1.250.000 VND', null], ['Mã giao dịch', R.order(), 'order']] })],
        ['Sao kê thẻ tín dụng', () => ({ title: 'THẺ TÍN DỤNG', theme: '#1E293B', rows: [['Chủ thẻ', R.name().toUpperCase(), 'name'], ['Số thẻ', R.card(), 'bank'], ['Hạn dùng', 'EXP ' + String(R.n(12)).padStart(2, '0') + '/' + (27 + R.n(4)), 'cardsec'], ['CVV', 'CVV ' + R.d(3), 'cardsec']] })],
        ['Ví điện tử', () => ({ title: 'VÍ ĐIỆN TỬ', theme: '#BE185D', rows: [['Số điện thoại ví', R.phone(), 'phone'], ['Mã OTP', 'OTP: ' + R.otp(), 'otp'], ['Email', R.email(), 'email']] })]] },
      kids_family: { name: 'Gia đình & trẻ em', icon: '👨‍👩‍👧', cfg: { style: 'emoji', intensity: 100, wm: false }, note: 'Sticker emoji che khuôn mặt, làm mờ thông tin liên hệ', v: [
        ['Ảnh gia đình', () => ({ title: 'ẢNH GIA ĐÌNH', theme: '#D97706', faces: [[260, 235, 130], [400, 215, 150], [560, 245, 100], [680, 235, 125]], rows: [['Tên bé', R.name(), 'name'], ['Địa chỉ nhà', R.addr(), 'address']] })],
        ['Thẻ học sinh', () => ({ title: 'THẺ HỌC SINH', theme: '#2563EB', face: 1, rows: [['Họ tên', R.name(), 'name'], ['Ngày sinh', R.dob(), 'dob'], ['SĐT phụ huynh', R.phone(), 'phone'], ['Địa chỉ', R.addr(), 'address']] })],
        ['Sổ tiêm chủng', () => ({ title: 'SỔ TIÊM CHỦNG', theme: '#0D9488', face: 1, rows: [['Họ tên bé', R.name(), 'name'], ['Ngày sinh', R.dob(), 'dob'], ['Mã BHYT', 'GD' + R.d(13), 'other'], ['Điện thoại mẹ', R.phone(), 'phone']] })]] }
    };
    R.plate = () => R.pick(['29', '30', '51', '43']) + R.pick(['A', 'B', 'F']) + '-' + R.d(5); R.mst = () => R.d(10); R.money = () => R.n(40) + '.' + R.d(3) + '.000 VND';
    const V = (t, f) => [t, f];
    Object.assign(SAMPLE_PACKS.kyc_id, {}); SAMPLE_PACKS.kyc_id.v.push(
      V('Giấy phép lái xe', () => ({ title: 'GIẤY PHÉP LÁI XE', theme: '#0F766E', face: 1, rows: [['Họ tên', R.name(), 'name'], ['Số GPLX', R.d(12), 'cccd'], ['Ngày sinh', R.dob(), 'dob'], ['Nơi cư trú', R.addr(), 'address']] })),
      V('Đăng ký xe (cà vẹt)', () => ({ title: 'GIẤY ĐĂNG KÝ XE', theme: '#9A3412', rows: [['Chủ xe', R.name(), 'name'], ['Biển số', R.plate(), 'plate'], ['Địa chỉ', R.addr(), 'address'], ['Số khung', 'RLH' + R.d(10), 'other']] })));
    SAMPLE_PACKS.fb_flex.v.push(V('Hoá đơn điện tử', () => ({ title: 'HOÁ ĐƠN GIÁ TRỊ GIA TĂNG', theme: '#334155', rows: [['Người mua', R.name(), 'name'], ['Mã số thuế', R.mst(), 'mst'], ['Địa chỉ', R.addr(), 'address'], ['Email nhận hoá đơn', R.email(), 'email']] })));
    SAMPLE_PACKS.travel_checkin.v.push(
      V('Check-in online', () => ({ title: 'CHECK-IN TRỰC TUYẾN', theme: '#1D4ED8', qr: 'CKIN' + R.d(8), rows: [['Hành khách', R.name().toUpperCase(), 'name'], ['Mã đặt chỗ', R.pick(['QX7', 'LM4']) + R.d(3), 'order'], ['Điện thoại', R.phone(), 'phone'], ['Email', R.email(), 'email']] })),
      V('Vé tàu / xe khách', () => ({ title: 'VÉ TÀU HOẢ ĐIỆN TỬ', theme: '#B45309', qr: 'VE' + R.d(10), rows: [['Hành khách', R.name(), 'name'], ['CCCD', R.cccd(), 'cccd'], ['Mã vé', R.order(), 'order']] })));
    SAMPLE_PACKS.chat_screenshot.v.push(
      V('SMS mã xác thực', () => ({ title: 'Tin nhắn • Ngân hàng', theme: '#334155', chat: 1, rows: [['Mã xác thực của bạn là ', R.otp(), 'otp'], ['Không chia sẻ mã cho ai. SĐT ', R.phone(), 'phone']] })),
      V('Messenger gia đình', () => ({ title: 'Messenger • Gia đình', theme: '#7C3AED', chat: 1, rows: [['Về nhà ', R.addr(), 'address'], ['Mẹ gửi tiền vào ', R.stk(), 'bank'], ['Gọi con số ', R.phone(), 'phone']] })));
    SAMPLE_PACKS.bank_receipt.v.push(V('Bill app ngân hàng', () => ({ theme: '#16A34A', paper: '#F0FDF4', doc: { size: 20, lines: [
      { t: ['✔ Chuyển tiền thành công'], b: 1, c: 1, size: 24, col: '#15803D' }, { t: [R.money()], b: 1, c: 1, size: 40, col: '#15803D', mt: 6, h: 62 },
      { t: ['Người nhận: ', [R.name(), 'name']] }, { t: ['Số tài khoản: ', [R.stk(), 'bank']] }, { t: ['Nội dung: ', [R.name(), 'name'], ' chuyen tien'] }, { t: ['Mã giao dịch: ', [R.order(), 'order']] }] } })));
    SAMPLE_PACKS.kids_family.v.push(
      V('Ảnh sinh nhật bé', () => ({ title: 'SINH NHẬT CỦA BÉ 🎂', theme: '#DB2777', faces: [[330, 240, 150], [500, 250, 110], [640, 240, 140]], rows: [['Bé', R.name() + ' • 5 tuổi', 'name'], ['Tiệc tại', R.addr(), 'address']] })),
      V('Ảnh cưới', () => ({ title: 'ẢNH CƯỚI', theme: '#BE185D', faces: [[400, 240, 160], [540, 240, 160]], rows: [['Cô dâu chú rể', R.name() + ' & ' + R.name(), 'name'], ['SĐT liên hệ', R.phone(), 'phone']] })),
      V('Họp lớp / team building', () => ({ title: 'HỌP LỚP 12A • 10 NĂM', theme: '#4338CA', faces: [[200, 245, 90], [310, 235, 100], [430, 245, 95], [550, 235, 105], [670, 245, 90]], rows: [['Nhóm trưởng', R.name(), 'name'], ['Zalo nhóm', R.phone(), 'phone']] })));
    Object.assign(SAMPLE_PACKS, {
      ad: { name: 'Bài quảng cáo', icon: '📣', cfg: { style: 'frost', intensity: 90, wm: false }, note: 'Kính mờ 90%: che hotline, địa chỉ, STK nhưng giữ nội dung bán hàng', v: [
        V('Poster bán hàng', () => ({ title: 'SIÊU SALE CUỐI NĂM — GIẢM 50% 🔥', theme: '#DC2626', paper: '#FEF2F2', qr: 'https://zalo.me/' + R.d(9), doc: { size: 20, lines: [
          { t: ['Giày thể thao chính hãng, bảo hành 12 tháng'], b: 1, size: 22 }, { t: ['Hotline/Zalo: ', [R.phone(), 'phone']], b: 1, size: 24 }, { t: ['Địa chỉ: ', [R.addr(), 'address']] },
          { t: ['Liên hệ: ', [R.name(), 'name'], ' — ', [R.email(), 'email']] }, { t: ['Chuyển khoản: ', [R.stk(), 'bank'], ' (Vietcombank)'] }, { t: ['Freeship nội thành • Nhận hàng mới thanh toán'], col: '#B91C1C' }] } })),
        V('Bài đăng Facebook bán xe', () => ({ title: 'Facebook • Chợ xe cũ Hà Nội', theme: '#1877F2', paper: '#fff', face: 1, doc: { size: 19, lines: [
          { t: [[R.name(), 'name']], b: 1, size: 21 }, { t: ['Cần bán Wave Alpha 2019, biển số ', [R.plate(), 'plate']] }, { t: ['Xe chính chủ, giấy tờ đầy đủ, giá 12 triệu.'] },
          { t: ['Liên hệ: ', [R.phone(), 'phone']], b: 1 }, { t: ['Xem xe tại: ', [R.addr(), 'address']] }, { t: ['👍 128   💬 45 bình luận   ↗ 12 chia sẻ'], col: '#64748B', mt: 10, size: 15 }] } })),
        V('Tờ rơi tuyển dụng', () => ({ title: 'TUYỂN DỤNG NHÂN VIÊN KINH DOANH', theme: '#0891B2', paper: '#ECFEFF', doc: { size: 19, lines: [
          { t: ['Lương 10–15 triệu + thưởng • Làm việc giờ hành chính'], b: 1 }, { t: ['Gửi CV về email: ', [R.email(), 'email']] }, { t: ['Gọi anh/chị ', [R.name(), 'name'], ': ', [R.phone(), 'phone']] },
          { t: ['Văn phòng: ', [R.addr(), 'address']] }, { t: ['Mã số thuế công ty: ', [R.mst(), 'mst']] }] } })),
        V('Quảng cáo bán nhà', () => ({ title: 'BÁN NHÀ MẶT PHỐ — GIÁ TỐT', theme: '#15803D', paper: '#F0FDF4', qr: 'https://zalo.me/' + R.d(9), doc: { size: 20, lines: [
          { t: ['Nhà 4 tầng, sổ đỏ chính chủ, ô tô đỗ cửa'], b: 1, size: 22 }, { t: ['Vị trí: ', [R.addr(), 'address']] }, { t: ['Chủ nhà: ', [R.name(), 'name']] }, { t: ['Điện thoại: ', [R.phone(), 'phone']], b: 1 }, { t: ['Cọc vào: ', [R.stk(), 'bank']] }] } }))] },
      statement: { name: 'Bản tường trình & giấy tờ', icon: '📄', cfg: { style: 'black', intensity: 100, wm: true }, note: 'Bôi đen 100% + watermark chéo cho văn bản hành chính', v: [
        V('Bản tường trình', () => ({ paper: '#FFFBEB', doc: { size: 17, lh: 31, lines: [
          { t: ['CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM'], b: 1, c: 1, size: 16, h: 22 }, { t: ['Độc lập - Tự do - Hạnh phúc'], b: 1, c: 1, size: 15 }, { t: ['BẢN TƯỜNG TRÌNH'], b: 1, c: 1, size: 26, mt: 8, h: 44 },
          { t: ['Kính gửi: Ban Giám hiệu nhà trường'] }, { t: ['Tôi tên là: ', [R.name(), 'name'], ', sinh ngày ', [R.dob(), 'dob']] }, { t: ['CCCD số: ', [R.cccd(), 'cccd'], '   Điện thoại: ', [R.phone(), 'phone']] },
          { t: ['Hộ khẩu thường trú: ', [R.addr(), 'address']] }, { t: ['Nay tôi viết bản tường trình này để trình bày sự việc xảy ra ngày 12/11 như sau:'] }, { t: ['Tôi cam đoan những nội dung trên là đúng sự thật.   Người viết: ', [R.name(), 'name']] }] } })),
        V('Hợp đồng thuê nhà', () => ({ title: 'HỢP ĐỒNG THUÊ NHÀ', theme: '#475569', doc: { size: 17, lh: 34, lines: [
          { t: ['Bên A (cho thuê): ', [R.name(), 'name'], ' — CCCD ', [R.cccd(), 'cccd']] }, { t: ['Bên B (thuê): ', [R.name(), 'name'], ' — CCCD ', [R.cccd(), 'cccd']] }, { t: ['Địa chỉ nhà thuê: ', [R.addr(), 'address']] },
          { t: ['Giá thuê 6.500.000 đ/tháng, đặt cọc 2 tháng.'] }, { t: ['Tài khoản nhận tiền: ', [R.stk(), 'bank']] }, { t: ['Điện thoại liên hệ: ', [R.phone(), 'phone']] }] } })),
        V('Sơ yếu lý lịch / CV', () => ({ title: 'SƠ YẾU LÝ LỊCH', theme: '#6D28D9', face: 1, doc: { size: 19, lh: 40, lines: [
          { t: ['Họ tên: ', [R.name(), 'name']], b: 1 }, { t: ['Ngày sinh: ', [R.dob(), 'dob']] }, { t: ['Điện thoại: ', [R.phone(), 'phone']] }, { t: ['Email: ', [R.email(), 'email']] }, { t: ['Địa chỉ: ', [R.addr(), 'address']] }] } })),
        V('Biên bản giao nhận', () => ({ title: 'BIÊN BẢN GIAO NHẬN HÀNG', theme: '#0369A1', doc: { size: 18, lh: 36, lines: [
          { t: ['Người giao: ', [R.name(), 'name'], ' — ', [R.phone(), 'phone']] }, { t: ['Người nhận: ', [R.name(), 'name'], ' — CCCD ', [R.cccd(), 'cccd']] }, { t: ['Địa điểm giao: ', [R.addr(), 'address']] }, { t: ['Mã vận đơn: ', [R.order(), 'order'], '   Xe: ', [R.plate(), 'plate']] }, { t: ['Hai bên đã kiểm tra hàng đủ số lượng, đúng quy cách.'] }] } }))] },
      social: { name: 'Mạng xã hội', icon: '📱', cfg: { style: 'noise', intensity: 90, wm: false }, note: 'Nhiễu tĩnh 90%, che thông tin lộ trong bài đăng và bình luận', v: [
        V('Bài khoe vé máy bay', () => ({ title: 'Facebook • Bài viết', theme: '#1877F2', paper: '#fff', qr: 'BP' + R.d(10), doc: { size: 19, lines: [
          { t: [[R.name(), 'name']], b: 1, size: 21 }, { t: ['Sắp được đi Đà Nẵng rồi mọi người ơi ✈️'] }, { t: ['Mã đặt chỗ: ', [R.pick(['QX7', 'LM4']) + R.d(3), 'order']] }, { t: ['Hộ chiếu: ', ['B' + R.d(7), 'cccd']] }, { t: ['❤️ 342   💬 58'], col: '#64748B', size: 15 }] } })),
        V('Story khoe con', () => ({ title: 'Instagram • Story', theme: '#C026D3', faces: [[380, 240, 150], [540, 250, 110]], rows: [['Bé ', R.name() + ' tròn 3 tuổi', 'name'], ['Đón mọi người tại', R.addr(), 'address']] })),
        V('Bình luận chốt đơn', () => ({ title: 'Bình luận • Bài bán hàng', theme: '#475569', chat: 1, rows: [['Cho mình xin giá, SĐT ', R.phone(), 'phone'], ['Ship về ', R.addr(), 'address'], ['Gửi báo giá qua ', R.email(), 'email'], ['Mình ck vào ', R.stk(), 'bank']] }))] },
      work: { name: 'Công việc & tài chính', icon: '💼', cfg: { style: 'dots', intensity: 100, wm: false }, note: 'Dấu chấm •••, che lương, MST, STK trong tài liệu công việc', v: [
        V('Phiếu lương', () => ({ title: 'PHIẾU LƯƠNG THÁNG 11', theme: '#0F766E', rows: [['Họ tên', R.name(), 'name'], ['Mã số thuế cá nhân', R.mst(), 'mst'], ['Số tài khoản nhận lương', R.stk(), 'bank'], ['Lương thực nhận', R.money(), 'salary']] })),
        V('Email công việc', () => ({ title: 'Hộp thư • Phòng Nhân sự', theme: '#2563EB', paper: '#fff', doc: { size: 18, lh: 36, lines: [
          { t: ['Từ: ', [R.email(), 'email']] }, { t: ['Gửi anh/chị ', [R.name(), 'name'], ','] }, { t: ['Vui lòng xác nhận thông tin để làm hợp đồng:'] }, { t: ['• CCCD: ', [R.cccd(), 'cccd'], '   • MST: ', [R.mst(), 'mst']] }, { t: ['• Lương thoả thuận: ', [R.money(), 'salary']] }, { t: ['• STK: ', [R.stk(), 'bank'], '   • SĐT: ', [R.phone(), 'phone']] }] } })),
        V('Hợp đồng lao động', () => ({ title: 'HỢP ĐỒNG LAO ĐỘNG', theme: '#374151', doc: { size: 17, lh: 36, lines: [
          { t: ['Người lao động: ', [R.name(), 'name'], ', sinh ngày ', [R.dob(), 'dob']] }, { t: ['CCCD: ', [R.cccd(), 'cccd'], '   Địa chỉ: ', [R.addr(), 'address']] }, { t: ['Mức lương: ', [R.money(), 'salary'], '/tháng'] }, { t: ['Trả vào tài khoản: ', [R.stk(), 'bank']] }] } }))] }
    });
    let _gal = {}, _galPack = 'kyc_id';
    function toggleSampleGallery() { const g = document.getElementById('sample-gallery'); g.classList.toggle('hidden'); if (!g.classList.contains('hidden') && !Object.keys(_gal).length) regenGallery(); }
    function regenGallery() { _gal = {}; renderGallery(_galPack); }
    function renderGallery(pid) {
      _galPack = pid; const P = SAMPLE_PACKS[pid];
      document.getElementById('gallery-tabs').innerHTML = Object.entries(SAMPLE_PACKS).map(([k, v]) => `<button data-h-click="h15" data-a="${hA([k])}" class="shrink-0 px-3 py-1.5 rounded-lg text-xs border ${k === pid ? 'bg-indigo-500/25 border-indigo-400/50 text-white' : 'border-white/10 text-slate-300 hover:bg-white/5'}">${v.name}</button>`).join('');
      document.getElementById('gallery-cfg').textContent = P.note;
      if (!_gal[pid]) _gal[pid] = P.v.map(([, f]) => drawSample(f()));
      const grid = document.getElementById('gallery-grid');
      grid.innerHTML = P.v.map(([t], i) => { const cats = [...new Set(_gal[pid][i].regs.map(r => PII_CATALOG[r.cat].short))].join(' • '); return `<button data-h-click="h16" data-a="${hA([pid, i])}" class="text-left rounded-xl p-2 bg-white/[0.03] border hairline hover:border-indigo-400/50 transition"><canvas width="260" height="147" class="w-full rounded-lg mb-2"></canvas><div class="text-xs font-medium text-white">${t}</div><div class="text-[10px] text-slate-400 mt-0.5">${_gal[pid][i].regs.length} vùng: ${cats}</div></button>`; }).join('');
      grid.querySelectorAll('canvas').forEach((cv, i) => cv.getContext('2d').drawImage(_gal[pid][i].canvas, 0, 0, 260, 147));
    }
    function loadSample(pid, i) {
      const P = SAMPLE_PACKS[pid], smp = _gal[pid][i], S = studioState; S.nextMeta = { origin: 'sample', pack: P.name, variant: P.v[i][0], name: P.v[i][0] }; loadCanvasIntoStudio(smp.canvas);
      if (document.getElementById('gal-opt-preset').checked) {
        applyMaskSetting({ style: P.cfg.style, intensity: P.cfg.intensity }, 'all'); S.watermark.enabled = P.cfg.wm; document.getElementById('wm-enabled').checked = P.cfg.wm;
      }
      if (document.getElementById('gal-opt-mark').checked) { smp.regs.forEach(r => addDetectedRegion(r.cat, 'sample', r.x, r.y, r.w, r.h, r.sample)); S.selectedId = S.regions[0]?.id || null; }
      S.history = []; renderRegionsList();
      showToast(`Đã nạp mẫu “${P.v[i][0]}”${S.regions.length ? ` với ${S.regions.length} vùng nhạy cảm đã phân loại` : ''}. Bạn có thể quét lại, đổi kiểu che, khoanh thêm hoặc xoá vùng.`, 'success');
    }

    function generateSampleTestImage(silent = false) {
      const sample = buildRealisticSampleCanvas(920, 520);
      studioState.nextMeta = { origin: 'sample', pack: 'Ảnh mẫu cơ bản', variant: 'Ảnh test tổng hợp', name: 'Ảnh test tổng hợp' };
      loadCanvasIntoStudio(sample);
      if (!silent) {
        showToast('Đã tạo ảnh mẫu (có QR, khuôn mặt & chữ tiếng Việt). Bấm "Quét tự động toàn diện" để thử!', 'success');
      }
    }

    function handleStudioImageUpload(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 2200;
          let w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            const ratio = Math.min(maxDim / w, maxDim / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const c = document.createElement('canvas');
          c.width = w;
          c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          studioState.nextMeta = { origin: 'upload', name: file.name };
          loadCanvasIntoStudio(c);
          showToast(`Đã nạp ảnh (${w}×${h}px) và tự động loại bỏ EXIF gốc.`, 'success');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    }

    function updateStudioZoom(val) {
      studioState.zoom = Number(val) / 100;
      document.getElementById('zoom-val').textContent = `${val}%`;
      document.getElementById('studio-zoom').value = val;
    }

    function toggleManualDrawMode(on) {
      studioState.manualDraw = typeof on === 'boolean' ? on : !studioState.manualDraw;
      const b = document.getElementById('btn-manual-draw'); b.classList.toggle('on', studioState.manualDraw); b.setAttribute('aria-pressed', studioState.manualDraw); b.querySelector('span').textContent = 'Khoanh tay: ' + (studioState.manualDraw ? 'BẬT' : 'TẮT');
      document.getElementById('studio-canvas').style.touchAction = studioState.manualDraw ? 'none' : 'auto';
    }

    function toggleCropMode() {
      studioState.cropMode = !studioState.cropMode;
      studioState.cropRect = null;
      document.getElementById('crop-action-bar').classList.toggle('hidden', !studioState.cropMode);
      document.getElementById('btn-crop-mode').classList.toggle('on', studioState.cropMode); document.getElementById('studio-canvas').style.touchAction = studioState.cropMode || studioState.manualDraw ? 'none' : 'auto';
    }

    function cancelCropMode() {
      studioState.cropMode = false;
      studioState.cropRect = null;
      document.getElementById('crop-action-bar').classList.add('hidden');
      document.getElementById('btn-crop-mode').classList.remove('on');
    }

    function applyCropSelection() {
      const r = studioState.cropRect;
      if (!r || r.w < 20 || r.h < 20) {
        showToast('Vui lòng kéo chọn vùng cắt hợp lệ trên ảnh trước.', 'warn');
        return;
      }
      const cropped = document.createElement('canvas');
      cropped.width = Math.round(r.w);
      cropped.height = Math.round(r.h);
      cropped.getContext('2d').drawImage(
        studioState.sourceCanvas,
        Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h),
        0, 0, cropped.width, cropped.height
      );
      studioState.nextMeta = { ...(studioState.meta || {}), name: ((studioState.meta || {}).name || 'Ảnh') + ' (đã cắt)' };
      const S = studioState, cx = Math.round(r.x), cy = Math.round(r.y), ws = (S.words || []).map(o => ({ ...o, x: o.x - cx, y: o.y - cy })), keep = { typeRules: S.typeRules, scanned: S.scanned, scanFail: S.scanFail, words: Object.assign(ws, { lines: (S.words || {}).lines }) };
      const move = o => ({ ...o, x: o.x - cx, y: o.y - cy }), inside = o => o.x + o.w > 0 && o.y + o.h > 0 && o.x < cropped.width && o.y < cropped.height;
      const regs = S.regions.map(move).filter(inside), ovs = S.overlays.map(move).filter(inside);
      loadCanvasIntoStudio(cropped);
      Object.assign(S, keep, { regions: regs, overlays: ovs, selectedId: regs[0]?.id || null }); renderRegionsList();
      cancelCropMode();
      showToast('Đã cắt ảnh thành công!', 'success');
    }

function resolveMask(r) { const d = studioState.defaults, t = studioState.typeRules[r.cat] || {}, o = r.custom || {}, g = k => o[k] ?? t[k] ?? d[k]; return { style: g('style'), intensity: g('intensity'), emoji: g('emoji'), shape: g('shape'), pad: g('pad') }; }
    function selReg() { return studioState.regions.find(r => r.id === studioState.selectedId); }
    function setRangeFill(el) { el.style.setProperty('--pct', ((el.value - el.min) / (el.max - el.min) * 100) + '%'); }
    function setMaskScope(s) { studioState.scope = s; renderRegionsList(); }
    function setTypeRuleRaw(cat, patch) { const S = studioState; S.typeRules[cat] = Object.assign(S.typeRules[cat] || {}, patch); S.regions.filter(r => r.cat === cat).forEach(r => Object.keys(patch).forEach(k => r.custom && delete r.custom[k])); }
    function setTypeRule(cat, patch, quiet) { burstHistory(); setTypeRuleRaw(cat, patch); renderRegionsList(quiet); }
    // Áp dụng thiết lập theo phạm vi: all = mọi vùng (sửa lỗi cũ), type = cùng loại thông tin, selected = một vùng
    function applyMaskSetting(patch, scope) {
      const S = studioState; scope = scope || S.scope; const sel = selReg();
      if (scope !== 'all' && !sel) { showToast('Hãy chọn một vùng trong danh sách hoặc trên ảnh trước.', 'warn'); return; }
      burstHistory(); const ks = Object.keys(patch);
      if (scope === 'all') { Object.assign(S.defaults, patch); Object.values(S.typeRules).forEach(t => ks.forEach(k => delete t[k])); S.regions.forEach(r => r.custom && ks.forEach(k => delete r.custom[k])); }
      else if (scope === 'type') setTypeRuleRaw(sel.cat, patch);
      else sel.custom = Object.assign(sel.custom || {}, patch);
      renderRegionsList(true);
      if (patch.style) renderTypeRules();
    }
    function smartRecommend(quiet) {
      const S = studioState; if (!S.regions.length) { showToast('Chưa có vùng nào để đề xuất.', 'info'); return; }
      burstHistory(); new Set(S.regions.map(r => r.cat)).forEach(k => setTypeRuleRaw(k, { style: PII_CATALOG[k].rs, intensity: PII_CATALOG[k].ri }));
      renderRegionsList(); if (!quiet) showToast('Đã chọn kiểu che theo mức rủi ro của từng loại thông tin.', 'success');
    }
    function resetMaskSettings() { pushStudioHistory(); const S = studioState; S.defaults = { style: 'black', intensity: 100, emoji: '😎', shape: 'rect', pad: 0 }; S.typeRules = {}; S.regions.forEach(r => r.custom = {}); renderRegionsList(); }
    function strengthenWeak() {
      burstHistory(); studioState.regions.forEach(r => { const c = PII_CATALOG[r.cat], m = resolveMask(r); if (c.sev >= 2 && safetyLevel(m.style, m.intensity) < 3) r.custom = Object.assign(r.custom || {}, { style: SOLID.has(m.style) ? m.style : c.rs, intensity: Math.max(90, c.ri) }); });
      renderRegionsList(); showToast('Đã gia cố các vùng che yếu.', 'success');
    }
    function setRegionCat(id, cat) { const r = studioState.regions.find(x => x.id === id); if (!r) return; pushStudioHistory(); r.cat = cat; r.label = PII_CATALOG[cat].name; renderRegionsList(); }
    function clearAllMasks() { if (!studioState.regions.length) return; pushStudioHistory(); studioState.regions = []; studioState.selectedId = null; renderRegionsList(); }
    function deleteRegion(id) { pushStudioHistory(); studioState.regions = studioState.regions.filter(r => r.id !== id); if (studioState.selectedId === id) studioState.selectedId = studioState.regions[0]?.id || null; renderRegionsList(); }
    function auditCells(r) { const c = PII_CATALOG[r.cat] || PII_CATALOG.other, m = resolveMask(r); return `<td>${c.name}</td><td>${SEV[c.sev].n}</td><td>${c.risk}</td><td>${MASK_STYLES[m.style][0]} (${m.intensity}%)</td>`; }

    function initStudioPanel() {
      document.getElementById('mask-style-grid').innerHTML = Object.entries(MASK_STYLES).map(([id, s]) => `<button type="button" data-style="${id}" data-h-click="h17" data-a="${hA([id])}" class="mask-style-btn" title="${s[0]}"><i style="background:${s[2]}">${id === 'emoji' ? s[1] : ''}</i>${s[0]}</button>`).join('');
      document.addEventListener('input', e => { if (e.target.matches && e.target.matches('input.pro-range')) setRangeFill(e.target); });
      const bar = document.getElementById('scroll-progress');
      window.addEventListener('scroll', () => { const h = document.documentElement; bar.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + '%'; }, { passive: true });
      renderRegionsList();
    }
    function syncStylePanel() {
      const S = studioState, sel = selReg(), m = (S.scope === 'all' || !sel) ? S.defaults : resolveMask(sel), g = id => document.getElementById(id);
      document.querySelectorAll('#mask-style-grid .mask-style-btn').forEach(b => b.classList.toggle('active', b.dataset.style === m.style));
      document.querySelectorAll('#mask-scope button').forEach(b => b.classList.toggle('active', b.dataset.scope === S.scope));
      g('studio-intensity').value = m.intensity; g('intensity-val').textContent = m.intensity; g('studio-pad').value = m.pad; g('pad-val').textContent = m.pad;
      g('studio-shape').value = m.shape; g('studio-emoji-picker').value = m.emoji; g('emoji-row').classList.toggle('hidden', m.style !== 'emoji');
      document.querySelectorAll('#tab-studio .pro-range').forEach(setRangeFill);
      const lv = safetyLevel(m.style, m.intensity), sn = g('safety-note'); sn.className = 'safety-note s' + lv;
      sn.textContent = ['', 'Yếu: nội dung có thể bị khôi phục/đọc lại — hãy tăng cường độ hoặc dùng kiểu đặc.', 'Trung bình: chữ và số có thể bị đoán lại một phần. Với CCCD, số thẻ, SĐT hãy dùng Bôi đen.', 'Rất an toàn: không thể khôi phục nội dung gốc.'][lv];
      const c = sel && PII_CATALOG[sel.cat];
      g('mask-scope-note').textContent = S.scope === 'all' ? `Áp dụng: toàn bộ ${S.regions.length} vùng` : !sel ? 'Chưa chọn vùng' : S.scope === 'type' ? `Cùng loại: ${c.name} (${S.regions.filter(r => r.cat === sel.cat).length})` : `Vùng: ${c.name}`;
    }
    function renderTypeRules() {
      const S = studioState, box = document.getElementById('type-rules'), cats = [...new Set(S.regions.map(r => r.cat))].sort((a, b) => PII_CATALOG[b].sev - PII_CATALOG[a].sev);
      if (!cats.length) { box.innerHTML = '<p class="text-slate-500 italic text-xs py-2 text-center">Chạy quét tự động để thấy các loại thông tin được phát hiện.</p>'; return; }
      box.innerHTML = cats.map(k => {
        const c = PII_CATALOG[k], sv = SEV[c.sev], rs = S.regions.filter(r => r.cat === k), ms = rs.map(resolveMask), same = ms.every(m => m.style === ms[0].style), iv = Math.round(ms.reduce((a, m) => a + m.intensity, 0) / ms.length);
        return `<div class="type-row"><div class="flex items-start gap-2"><span class="cat-ico ${sv.c}">${c.icon}</span><div class="flex-1 min-w-0"><div class="text-xs font-medium text-white">${c.name} <span class="text-slate-500">×${rs.length}</span> <span class="sev-badge ${sv.c}">${sv.n}</span></div><div class="text-[11px] text-slate-400 leading-snug mt-0.5">${c.risk}</div></div></div>
        <div class="flex items-center gap-2 mt-2"><select data-h-change="h18" data-a="${hA([k])}" class="bg-[#07080D] border hairline rounded-lg px-2 py-1 text-xs text-white">${same ? '' : '<option selected disabled>Nhiều kiểu</option>'}${Object.entries(MASK_STYLES).map(([id, s]) => `<option value="${id}" ${same && id === ms[0].style ? 'selected' : ''}>${s[1]} ${s[0]}</option>`).join('')}</select>
        <input type="range" min="5" max="100" value="${iv}" class="pro-range flex-1" data-h-input="h19" data-a="${hA([k])}" /><span class="text-[11px] font-mono text-slate-300 w-9 text-right">${iv}%</span></div></div>`;
      }).join('');
      box.querySelectorAll('.pro-range').forEach(setRangeFill);
    }
    function renderRisk() {
      const S = studioState, el = document.getElementById('risk-summary'), act = activeRegs(), weak = act.filter(r => { const m = resolveMask(r); return safetyLevel(m.style, m.intensity) < 3; }).length, off = S.regions.length - act.length;
      el.innerHTML = !S.regions.length ? '' : `<p>${act.length ? `Đã che <b>${act.length}</b> chỗ` : 'Chưa che chỗ nào'}${off ? `, để hở <b>${off}</b> chỗ` : ''}.</p>${weak ? `<button data-h-click="strengthen" class="btn btn-sm btn-mark">Che kín ${weak} chỗ đang che yếu</button>` : ''}`;
    }
    function renderRegionsList(quiet) {
      const S = studioState, list = document.getElementById('regions-list');
      document.getElementById('region-count').textContent = activeRegs().length;
      syncStylePanel(); if (!quiet) renderTypeRules(); renderRisk();
      list.innerHTML = !S.regions.length ? '<p class="hint empty">Chưa có chỗ nào được che. Bấm Quét lại, hoặc bật Khoanh tay rồi kéo trên ảnh.</p>' : S.regions.map(r => {
        const c = PII_CATALOG[r.cat] || PII_CATALOG.other, m = resolveMask(r), lv = safetyLevel(m.style, m.intensity), sel = r.id === S.selectedId;
        return `<div data-h-click="pickRegion" data-a="${hA([r.id])}" class="reg ${sel ? 'sel' : ''} ${r.off ? 'off' : ''}"><span class="reg-ic sev${c.sev}">${c.icon}</span>
          <div class="reg-t"><b>${c.name}</b><small>${r.off ? 'Để hở' : MASK_STYLES[m.style][0] + (lv < 3 ? ', che yếu' : '')}${r.sample ? ' <code>' + escapeHtml(r.sample) + '</code>' : ''}</small></div>
          <button data-h-click="toggleRegion" data-a="${hA([r.id])}" class="icon-b" title="${r.off ? 'Che lại' : 'Để hở'}" aria-label="${r.off ? 'Che lại' : 'Để hở'} ${c.name}">${svgIcon(r.off ? 'eye' : 'eyeoff')}</button>
          <button data-h-click="delRegion" data-a="${hA([r.id])}" class="icon-b" title="Bỏ vùng này" aria-label="Bỏ vùng ${c.name}">${svgIcon('x')}</button>
          ${sel ? `<div class="reg-more"><p>${c.risk}</p><label>Đây là <select data-h-click="noop" data-h-change="h24" data-a="${hA([r.id])}" class="pf-in sm">${Object.entries(PII_CATALOG).map(([k, v]) => `<option value="${k}" ${k === r.cat ? 'selected' : ''}>${v.name}</option>`).join('')}</select></label></div>` : ''}</div>`;
      }).join('');
      document.dispatchEvent(new CustomEvent('pc:regions'));
    }

    // Vòng lặp Render 60FPS cho Studio Canvas
    function renderStudioFrame() {
      if (document.getElementById('view-app').classList.contains('hidden') || document.getElementById('tab-studio').classList.contains('hidden')) { requestAnimationFrame(renderStudioFrame); return; }
      const canvas = document.getElementById('studio-canvas');
      if (canvas && studioState.sourceCanvas.width > 0) {
        const sw = studioState.sourceCanvas.width;
        const sh = studioState.sourceCanvas.height;
        const zw = Math.round(sw * studioState.zoom);
        const zh = Math.round(sh * studioState.zoom);
        if (canvas.width !== zw || canvas.height !== zh) {
          canvas.width = zw;
          canvas.height = zh;
        }

        const cmp = document.getElementById('studio-compare-slider')?.value, sig = JSON.stringify([studioState.ver, studioState.regions, studioState.defaults, studioState.typeRules, studioState.watermark, studioState.selectedId, studioState.showLabels, studioState.zoom, cmp, studioState.cropMode && studioState.cropRect, studioState.overlays.map(o => [o.x, o.y, o.w, o.h, o.id])]);
        if (sig === canvas._sig) { requestAnimationFrame(renderStudioFrame); return; } canvas._sig = sig;
        canvas.style.width = studioState.zoom <= 1 ? (studioState.zoom * 100) + '%' : 'auto'; canvas.style.maxWidth = studioState.zoom <= 1 ? zw + 'px' : 'none'; if (studioState.zoom > 1) canvas.style.width = (studioState.zoom * 100) + '%';
        // Tạo ảnh đã che ở độ phân giải gốc
        const composed = buildFinalComposedCanvas();

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, zw, zh);
        // Vẽ ảnh gốc
        ctx.drawImage(studioState.sourceCanvas, 0, 0, zw, zh);

        // Vẽ phần đã che theo thanh trượt so sánh Trước/Sau
        const comparePct = Number(document.getElementById('studio-compare-slider')?.value ?? 100);
        document.getElementById('compare-pct-val').textContent = `${comparePct}%`;
        const splitX = Math.round((zw * comparePct) / 100);
        if (splitX > 0) {
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, 0, splitX, zh);
          ctx.clip();
          ctx.drawImage(composed, 0, 0, zw, zh);
          ctx.restore();
        }

        if (comparePct > 0 && comparePct < 100) {
          ctx.strokeStyle = '#0A6858';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(splitX, 0);
          ctx.lineTo(splitX, zh);
          ctx.stroke();
        }

        // Vẽ khung điều khiển (Selection Handles) trên Studio
        studioState.regions.forEach((r) => {
          const rx = r.x * studioState.zoom;
          const ry = r.y * studioState.zoom;
          const rw = r.w * studioState.zoom;
          const rh = r.h * studioState.zoom;
          const isSel = r.id === studioState.selectedId;
          const u = zw / Math.max(1, canvas.clientWidth || zw); // 1 px trên màn hình
          if (r.off) { ctx.fillStyle = 'rgba(255,221,87,.34)'; ctx.fillRect(rx, ry, rw, rh); ctx.setLineDash([6 * u, 4 * u]); }
          ctx.strokeStyle = isSel ? '#0A6858' : r.off ? '#D69600' : 'rgba(255,255,255,0.5)';
          ctx.lineWidth = (isSel ? 2.5 : 1.5) * u;
          ctx.strokeRect(rx, ry, rw, rh); ctx.setLineDash([]);
          if (studioState.showLabels) {
            const pc = PII_CATALOG[r.cat] || PII_CATALOG.other, lt = pc.short;
            if (isSel || r.off) { ctx.font = `600 ${11 * u}px "Be Vietnam Pro", sans-serif`; const lb = r.off ? pc.name + ': để hở' : pc.name, lw = ctx.measureText(lb).width + 12 * u, lh = 18 * u, ly = ry >= lh ? ry - lh : ry + rh;
            ctx.fillStyle = r.off ? '#FFDD57' : '#0A6858'; ctx.fillRect(rx, ly, lw, lh); ctx.fillStyle = r.off ? '#13221F' : '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(lb, rx + 6 * u, ly + lh / 2); ctx.textBaseline = 'alphabetic'; }
          }

          if (isSel) {
            // Tay nắm góc dưới phải để resize
            ctx.fillStyle = '#0A6858'; ctx.fillRect(rx + rw - 8 * u, ry + rh - 8 * u, 16 * u, 16 * u);
          }
        });

        // Vẽ khung Crop nếu đang bật
        if (studioState.cropMode && studioState.cropRect) {
          const cr = studioState.cropRect;
          ctx.strokeStyle = '#FBBF24';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          ctx.strokeRect(cr.x * studioState.zoom, cr.y * studioState.zoom, cr.w * studioState.zoom, cr.h * studioState.zoom);
          ctx.setLineDash([]);
        }
      }
      requestAnimationFrame(renderStudioFrame);
    }

    const activeRegs = () => studioState.regions.filter(r => !r.off);
    let _cc = { k: '', c: null };
    function buildFinalComposedCanvas() {
      const k = studioState.ver + JSON.stringify([studioState.regions, studioState.defaults, studioState.typeRules, studioState.watermark]);
      if (_cc.k !== k || !_cc.c) _cc = { k, c: buildComposed() };
      return _cc.c;
    }
    function buildComposed() {
      const sw = studioState.sourceCanvas.width;
      const sh = studioState.sourceCanvas.height;
      const out = document.createElement('canvas');
      out.width = sw;
      out.height = sh;
      const ctx = out.getContext('2d');
      ctx.drawImage(studioState.sourceCanvas, 0, 0);

      activeRegs().forEach(r => applyMaskToContext(ctx, studioState.sourceCanvas, { ...r, ...resolveMask(r) }));

      // Sticker / ảnh phủ tải từ thiết bị
      studioState.overlays.forEach(item => {
        if (!item.img || !item.img.complete) return;
        ctx.save();
        if (item.kind === 'cover') {
          // Ảnh phủ che: giữ nguyên tỉ lệ, vẽ đè hoàn toàn lên vùng được đặt.
          ctx.drawImage(item.img, item.x, item.y, item.w, item.h);
        } else {
          ctx.globalAlpha = item.opacity ?? 1;
          ctx.drawImage(item.img, item.x, item.y, item.w, item.h);
        }
        ctx.restore();
      });

      // Watermark tùy chỉnh
      if (studioState.watermark.enabled && studioState.watermark.text.trim()) {
        const wm = studioState.watermark;
        ctx.save();
        ctx.translate(sw / 2, sh / 2);
        ctx.rotate(-Math.PI / 6);
        ctx.font = `bold ${Math.max(12, Number(wm.size) || 32)}px "${String(wm.font || 'Inter').replace(/["\\\\]/g, '')}", sans-serif`;
        ctx.fillStyle = wm.color || '#ffffff';
        ctx.globalAlpha = Math.max(.05, Math.min(1, (Number(wm.opacity) || 24) / 100));
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.lineWidth = 2;
        ctx.textAlign = 'center';
        const txt = wm.text.trim();
        const step = Math.max(80, (Number(wm.size) || 32) * 3);
        for (let row = -sh; row <= sh; row += step) {
          ctx.strokeText(txt, 0, row);
          ctx.fillText(txt, 0, row);
        }
        ctx.restore();
      }
      return out;
    }

    // Tương tác chuột & cảm ứng (Touch) trên Studio Canvas
    function getCanvasCoords(e) {
      const canvas = document.getElementById('studio-canvas');
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const k = canvas.width / Math.max(1, rect.width) / studioState.zoom;
      return { x: (clientX - rect.left) * k, y: (clientY - rect.top) * k };
    }

    function handleStudioOverlayUpload(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) { showToast('Vui lòng chọn một tệp hình ảnh hợp lệ.', 'warn'); event.target.value = ''; return; }
      if (file.size > 12 * 1024 * 1024) { showToast('Ảnh tải lên tối đa 12 MB.', 'warn'); event.target.value = ''; return; }
      if (!studioState.sourceCanvas.width) { showToast('Hãy tải ảnh nền vào Studio trước khi thêm sticker.', 'warn'); event.target.value = ''; return; }
      const reader = new FileReader();
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          const kind = document.getElementById('overlay-kind').value;
          const maxW = Math.max(48, studioState.sourceCanvas.width * .25);
          const ratio = Math.min(1, maxW / img.width);
          const w = Math.max(24, img.width * ratio), h = Math.max(24, img.height * ratio);
          const item = { id: 'overlay_' + Date.now(), src: e.target.result, img, kind, x: (studioState.sourceCanvas.width-w)/2, y: (studioState.sourceCanvas.height-h)/2, w, h, opacity: 1, name: file.name };
          studioState.overlays.push(item);
          studioState.selectedOverlayId = item.id;
          studioState.ver++;
          document.getElementById('overlay-size').value = Math.round(w / studioState.sourceCanvas.width * 100);
          document.getElementById('overlay-size-val').textContent = document.getElementById('overlay-size').value + '%';
          showToast(kind === 'cover' ? 'Đã thêm ảnh phủ. Kéo ảnh đến đúng vùng cần che.' : 'Đã thêm sticker. Kéo trực tiếp trên ảnh để đặt vị trí.', 'success');
          event.target.value = '';
        };
        img.onerror = () => showToast('Không thể đọc ảnh này. Hãy thử PNG, JPG hoặc WEBP.', 'error');
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
    function resizeSelectedOverlay(percent) {
      const item = studioState.overlays.find(x => x.id === studioState.selectedOverlayId);
      document.getElementById('overlay-size-val').textContent = percent + '%';
      if (!item || !studioState.sourceCanvas.width) return;
      const nw = Math.max(20, studioState.sourceCanvas.width * percent / 100);
      const ratio = item.h / item.w;
      item.w = nw; item.h = nw * ratio;
      item.x = Math.max(0, Math.min(studioState.sourceCanvas.width - item.w, item.x));
      item.y = Math.max(0, Math.min(studioState.sourceCanvas.height - item.h, item.y));
      studioState.ver++;
    }
    function deleteSelectedOverlay() {
      const n = studioState.overlays.length;
      studioState.overlays = studioState.overlays.filter(x => x.id !== studioState.selectedOverlayId);
      studioState.selectedOverlayId = null;
      studioState.ver++;
      if (n !== studioState.overlays.length) showToast('Đã xóa mục đang chọn.', 'success');
    }
    function clearStudioOverlays() {
      studioState.overlays = []; studioState.selectedOverlayId = null; studioState.ver++;
      showToast('Đã xóa toàn bộ sticker và ảnh phủ.', 'success');
    }

    function initStudioInteractions() {
      const canvas = document.getElementById('studio-canvas');
      const grab = () => 18 * canvas.width / Math.max(1, canvas.clientWidth) / studioState.zoom;

      const onDown = (e) => {
        if (!studioState.sourceCanvas.width) return;
        const pt = getCanvasCoords(e);

        if (studioState.cropMode) {
          studioState.dragAction = { mode: 'crop', startX: pt.x, startY: pt.y };
          studioState.cropRect = { x: pt.x, y: pt.y, w: 1, h: 1 };
          return;
        }

        // Chọn / kéo sticker hoặc ảnh phủ đã tải lên
        for (let i = studioState.overlays.length - 1; i >= 0; i--) {
          const item = studioState.overlays[i];
          if (pt.x >= item.x && pt.x <= item.x + item.w && pt.y >= item.y && pt.y <= item.y + item.h) {
            studioState.selectedOverlayId = item.id;
            const slider = document.getElementById('overlay-size');
            if (slider) slider.value = Math.max(5, Math.min(100, Math.round(item.w / studioState.sourceCanvas.width * 100)));
            const label = document.getElementById('overlay-size-val');
            if (label) label.textContent = slider.value + '%';
            studioState.dragAction = { mode: 'move-overlay', item, offsetX: pt.x - item.x, offsetY: pt.y - item.y };
            return;
          }
        }

        // Kiểm tra bấm vào góc resize của vùng đang chọn
        const sel = studioState.regions.find(r => r.id === studioState.selectedId);
        if (sel && Math.abs(pt.x - (sel.x + sel.w)) <= grab() && Math.abs(pt.y - (sel.y + sel.h)) <= grab()) {
          pushStudioHistory();
          studioState.dragAction = { mode: 'resize', region: sel };
          return;
        }

        // Kiểm tra bấm vào bên trong một vùng có sẵn để di chuyển
        for (let i = studioState.regions.length - 1; i >= 0; i--) {
          const r = studioState.regions[i];
          if (pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h) {
            studioState.selectedId = r.id;
            renderRegionsList();
            pushStudioHistory();
            studioState.dragAction = { mode: 'move', region: r, offsetX: pt.x - r.x, offsetY: pt.y - r.y };
            return;
          }
        }

        // Khoanh vùng mới thủ công
        if (studioState.manualDraw) {
          pushStudioHistory();
          const newReg = {
            id: 'reg_' + Date.now(),
            label: 'Vùng tự chọn',
            type: 'manual', cat: 'manual', source: 'manual', sample: '', custom: {},
            x: pt.x,
            y: pt.y,
            w: 4,
            h: 4,
            _n: 1
          };
          studioState.regions.push(newReg);
          studioState.selectedId = newReg.id;
          studioState.dragAction = { mode: 'create', region: newReg, startX: pt.x, startY: pt.y };
          renderRegionsList();
        }
      };

      const onMove = (e) => {
        if (!studioState.dragAction) return;
        if (e.cancelable) e.preventDefault();
        const pt = getCanvasCoords(e);
        const act = studioState.dragAction;

        if (act.mode === 'move-overlay') {
          act.item.x = Math.max(0, Math.min(studioState.sourceCanvas.width - act.item.w, pt.x - act.offsetX));
          act.item.y = Math.max(0, Math.min(studioState.sourceCanvas.height - act.item.h, pt.y - act.offsetY));
          studioState.ver++;
        } else if (act.mode === 'crop') {
          studioState.cropRect = {
            x: Math.min(act.startX, pt.x),
            y: Math.min(act.startY, pt.y),
            w: Math.abs(pt.x - act.startX),
            h: Math.abs(pt.y - act.startY)
          };
        } else if (act.mode === 'move') {
          act.region.x = Math.max(0, Math.min(studioState.sourceCanvas.width - act.region.w, pt.x - act.offsetX));
          act.region.y = Math.max(0, Math.min(studioState.sourceCanvas.height - act.region.h, pt.y - act.offsetY));
        } else if (act.mode === 'resize') {
          act.region.w = Math.max(16, pt.x - act.region.x);
          act.region.h = Math.max(16, pt.y - act.region.y);
        } else if (act.mode === 'create') {
          act.region.x = Math.min(act.startX, pt.x);
          act.region.y = Math.min(act.startY, pt.y);
          act.region.w = Math.max(12, Math.abs(pt.x - act.startX));
          act.region.h = Math.max(12, Math.abs(pt.y - act.startY));
        }
      };

      const onUp = () => {
        if (studioState.dragAction?.mode === 'create') {
          const r = studioState.dragAction.region;
          if (r.w < 14 || r.h < 14) { studioState.history.pop();
            studioState.regions = studioState.regions.filter(item => item.id !== r.id);
          }
          renderRegionsList();
        }
        studioState.dragAction = null;
      };

      canvas.addEventListener('mousedown', onDown);
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);

      canvas.addEventListener('touchstart', onDown, { passive: false });
      canvas.addEventListener('touchmove', onMove, { passive: false });
      window.addEventListener('touchend', onUp);
    }

    // =========================================================================
    // 6. 4 BỘ QUÉT TỰ ĐỘNG (QR, FACE, OCR TIẾNG VIỆT, GEMINI VISION)
    // =========================================================================
    function setScanProgress(visible, label = '', pct = 0) {
      const wrap = document.getElementById('scan-progress-wrap');
      wrap.classList.toggle('hidden', !visible);
      if (visible) {
        document.getElementById('scan-progress-label').textContent = label;
        document.getElementById('scan-progress-pct').textContent = `${pct}%`;
        document.getElementById('scan-progress-bar').style.width = `${pct}%`;
      }
    }

const SCAN_KINDS = { qr: 'mã QR', face: 'khuôn mặt', ocr: 'chữ' };
    // Quét lỗi thì phải nói rõ là CHƯA quét, không được để người dùng tưởng ảnh đã sạch
    function scanMark(kind, ok) { const S = studioState; S.scanned[ok ? 'add' : 'delete'](kind); S.scanFail[ok ? 'delete' : 'add'](kind); }
async function runAutoScan(mode) {
      if (!studioState.sourceCanvas.width) { showToast('Vui lòng tải ảnh lên hoặc bấm Tạo ảnh mẫu trước.', 'warn'); return; }
      if (mode === 'all' || mode === 'ocr') { setScanProgress(true, 'Đang xem ảnh có nghiêng không', 8); try { await PXT.straighten(); } catch (err) { console.warn('xoay thẳng', err); } }
      pushStudioHistory(); let n = 0;
      const add = (arr, fn, sr) => arr.forEach(h => { if (addDetectedRegion(fn(h), h.src || sr || 'auto', h.x, h.y, h.w, h.h, h.sample)) n++; });
      try {
        const cv = studioState.sourceCanvas;
        if (mode === 'qr' || mode === 'all') { setScanProgress(true, 'Đang tìm mã QR', 20); scanMark('qr', true); add(await detectQRCodesMultiScale(cv), () => 'qr', 'qr'); }
        if (mode === 'face' || mode === 'all') { setScanProgress(true, 'Đang tìm khuôn mặt', 50); const fc = await detectFacesHybrid(cv); scanMark('face', !fc.failed); add(fc, () => 'face', 'face'); }
        if (mode === 'ocr' || mode === 'all') { setScanProgress(true, 'Đang đọc chữ', 78); const tx = await detectSensitiveTextOCR(withoutQr(studioState.sourceCanvas), { pre: PXT.usePre(studioState.sourceCanvas) }); if (tx.words) { studioState.words = tx.words; studioState.words.lines = tx.lines; } scanMark('ocr', !tx.failed); add(tx, h => h.cat); }
        if (mode === 'gemini') { add(await detectWithGeminiVision(cv), h => h.cat || classifyText(h.label || '') || 'other', 'ai'); }
        setScanProgress(true, 'Quét xong', 100); setTimeout(() => setScanProgress(false), 700); document.dispatchEvent(new CustomEvent('pc:scanned', { detail: { mode, n } }));
        document.dispatchEvent(new CustomEvent('pc:found')); studioState.selectedId = null; renderRegionsList(); incrementUserStats(1, n); completeQuest('image');
        if (currentUser && getProfile(currentUser).autoRec && studioState.regions.length) smartRecommend(true);
        await addHistoryRecord('Quét ảnh', mode === 'all' ? 'Quét toàn bộ' : 'Quét ' + (SCAN_KINDS[mode] || 'bằng Gemini'), n, await studioDetailWithFile('scan', { mode, found: n }));
        const crit = studioState.regions.filter(r => PII_CATALOG[r.cat].sev === 3).length;
        const bad = [...studioState.scanFail].filter(k => mode === 'all' || mode === k).map(k => SCAN_KINDS[k]);
        if (bad.length) showToast(`CHƯA quét được ${bad.join(', ')} (kiểm tra mạng rồi quét lại). Ảnh có thể còn thông tin chưa che.`, 'error');
        if (!bad.length || n > 0) showToast(n > 0 ? `Tìm thấy ${n} chỗ nhạy cảm, đã che sẵn.` : 'Không tìm thấy thêm gì. App có thể bỏ sót, hãy tự nhìn lại ảnh.', n > 0 ? 'success' : 'info');
      } catch (err) { setScanProgress(false); if (err && err.declined) { showToast('Đã hủy. Ảnh chưa được gửi đi đâu cả.', 'info'); return; } showToast('Lỗi trong quá trình quét: ' + err.message, 'error'); }
    }

    function withoutQr(cv) {
      const qr = studioState.regions.filter(r => r.cat === 'qr'); if (!qr.length) return cv;
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const x = c.getContext('2d'); x.drawImage(cv, 0, 0); x.fillStyle = '#fff'; qr.forEach(r => x.fillRect(r.x, r.y, r.w, r.h)); return c;
    }
    function addDetectedRegion(cat, src, x, y, w, h, sample) {
      cat = PII_CATALOG[cat] ? cat : 'other'; const S = studioState;
      const px = src === 'ocr' ? Math.max(6, Math.round(h * .6)) : 4; x -= px; w += px * 2; y -= 4; h += 8; if (x < 0) { w += x; x = 0; } if (y < 0) { h += y; y = 0; } // chữ: nới ngang để không hở mép
      if (S.regions.some(r => { const ix = Math.max(0, Math.min(r.x + r.w, x + w) - Math.max(r.x, x)), iy = Math.max(0, Math.min(r.y + r.h, y + h) - Math.max(r.y, y)); return ix * iy > .7 * w * h; })) return false;
      const reg = { id: 'auto_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6), cat, source: src, type: src, label: PII_CATALOG[cat].name, sample: sample || '', x, y, w, h, custom: {} };
      S.regions.push(reg); S.selectedId = reg.id; return true;
    }

    function findQrShapes(canvas) {
      const k = Math.min(1, 900 / Math.max(canvas.width, canvas.height)), w = Math.max(1, Math.round(canvas.width * k)), h = Math.max(1, Math.round(canvas.height * k)), c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(canvas, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data, g = new Float32Array(w * h), I = new Float64Array((w + 1) * (h + 1));
      for (let i = 0; i < g.length; i++) g[i] = d[i * 4] * .3 + d[i * 4 + 1] * .59 + d[i * 4 + 2] * .11;
      for (let y = 0; y < h; y++) { let r = 0; for (let i = 0; i < w; i++) { r += g[y * w + i]; I[(y + 1) * (w + 1) + i + 1] = I[y * (w + 1) + i + 1] + r; } }
      const dark = new Uint8Array(w * h), P = [], out = [];
      for (const [R, C] of [[Math.max(12, Math.round(Math.min(w, h) / 14)), 10], [14, 4], [8, 3]]) { P.length = 0;
      for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const a = Math.max(0, i - R), b = Math.min(w, i + R + 1), t = Math.max(0, y - R), u = Math.min(h, y + R + 1), m = (I[u * (w + 1) + b] - I[t * (w + 1) + b] - I[u * (w + 1) + a] + I[t * (w + 1) + a]) / ((b - a) * (u - t)); dark[y * w + i] = g[y * w + i] < m - C ? 1 : 0; }
      const ok = r => { const s = r[0] + r[1] + r[2] + r[3] + r[4], u = s / 7; return s >= 10 && Math.abs(r[0] - u) < u * .62 && Math.abs(r[1] - u) < u * .62 && Math.abs(r[2] - 3 * u) < u * 1.2 && Math.abs(r[3] - u) < u * .62 && Math.abs(r[4] - u) < u * .62 ? u : 0; };
      const cross = (cx, cy, dx, dy) => { const at = n => { const a = Math.round(cx + dx * n), b = Math.round(cy + dy * n); return a < 0 || b < 0 || a >= w || b >= h ? -1 : dark[b * w + a]; }, r = [0, 0, 0, 0, 0]; let n = 0; if (at(0) !== 1) return null; while (at(n) === 1) { r[2]++; n++; } const e = n; while (at(n) === 0 && r[3] < 60) { r[3]++; n++; } while (at(n) === 1 && r[4] < 60) { r[4]++; n++; } n = -1; while (at(n) === 1) { r[2]++; n--; } const s = n + 1; while (at(n) === 0 && r[1] < 60) { r[1]++; n--; } while (at(n) === 1 && r[0] < 60) { r[0]++; n--; } const u = ok(r); return u ? { u, off: (s + e - 1) / 2 } : null; };
      for (let y = 0; y < h; y += 2) { let r = [0, 0, 0, 0, 0], st = 0; for (let i = 0; i <= w; i++) { const v = i < w ? dark[y * w + i] : -1, want = st % 2 === 0 ? 1 : 0; if (v === want) { r[st]++; continue; } if (st === 0 && !r[0]) { if (v === 1) r[0] = 1; continue; } if (st < 4) { st++; r[st] = 1; continue; } if (ok(r)) { const cx = i - r[4] - r[3] - r[2] / 2, V = cross(cx, y, 0, 1); if (V) { const cy = y + V.off, Hh = cross(cx, cy, 1, 0); if (Hh && Math.abs(Hh.u - V.u) < V.u * .5) { const p = { x: cx + Hh.off, y: cy, u: (V.u + Hh.u) / 2, n: 1 }, q = P.find(q => Math.hypot(q.x - p.x, q.y - p.y) < p.u * 4); if (q) { q.x = (q.x * q.n + p.x) / (q.n + 1); q.y = (q.y * q.n + p.y) / (q.n + 1); q.n++; } else P.push(p); } } } r = [r[2], r[3], r[4], 1, 0]; st = 3; } }
      const F = P.filter(p => p.n > 1).sort((a, b) => b.n - a.n).slice(0, 14);
      for (const a of F) for (const b of F) for (const t of F) { if (a === b || b === t || a === t || out.length > 5) continue; const v1 = [b.x - a.x, b.y - a.y], v2 = [t.x - a.x, t.y - a.y], l1 = Math.hypot(...v1), l2 = Math.hypot(...v2), u = (a.u + b.u + t.u) / 3; if (l1 < u * 10 || Math.abs(l1 - l2) > .15 * l1 || Math.abs(v1[0] * v2[0] + v1[1] * v2[1]) > .16 * l1 * l2 || v1[0] * v2[1] - v1[1] * v2[0] < 0 || Math.max(a.u, b.u, t.u) > 1.5 * Math.min(a.u, b.u, t.u)) continue;
        const q = [a, b, t, { x: b.x + v2[0], y: b.y + v2[1] }], m = u * 5, X = q.map(p => p.x), Y = q.map(p => p.y), z = { label: 'Mã QR', x: Math.max(0, (Math.min(...X) - m) / k), y: Math.max(0, (Math.min(...Y) - m) / k), w: (Math.max(...X) - Math.min(...X) + 2 * m) / k, h: (Math.max(...Y) - Math.min(...Y) + 2 * m) / k }; if (!out.some(o => Math.abs(o.x - z.x) < z.w * .3 && Math.abs(o.y - z.y) < z.h * .3)) out.push(z); }
      if (out.length) break; }
      return out;
    }
    async function detectQRCodesMultiScale(canvas) {
      const a = await detectQrRead(canvas); let b = []; try { b = findQrShapes(canvas); } catch (e) { console.warn('QR shape', e); }
      return a.concat(b.filter(z => !a.some(o => { const ix = Math.max(0, Math.min(o.x + o.w, z.x + z.w) - Math.max(o.x, z.x)), iy = Math.max(0, Math.min(o.y + o.h, z.y + z.h) - Math.max(o.y, z.y)); return ix * iy > .4 * Math.min(o.w * o.h, z.w * z.h); })));
    }
    async function detectQrRead(canvas) {
      const results = [];
      // 1. Thử BarcodeDetector gốc trình duyệt nếu có
      if ('BarcodeDetector' in window) {
        try {
          const detector = new BarcodeDetector({ formats: ['qr_code', 'code_128', 'ean_13'] });
          const codes = await detector.detect(canvas);
          codes.forEach(c => {
            results.push({ label: 'Mã QR/Barcode', x: c.boundingBox.x, y: c.boundingBox.y, w: c.boundingBox.width, h: c.boundingBox.height });
          });
          if (results.length) return results;
        } catch {}
      }

      // 2. Fallback jsQR đa tỉ lệ (1.0 và 0.65)
      if (window.jsQR) {
        for (const scale of [1.0, 0.65]) {
          const w = Math.round(canvas.width * scale);
          const h = Math.round(canvas.height * scale);
          const off = document.createElement('canvas');
          off.width = w;
          off.height = h;
          const ctx = off.getContext('2d');
          ctx.drawImage(canvas, 0, 0, w, h);
          const imgData = ctx.getImageData(0, 0, w, h);
          for (let k = 0; k < 8; k++) { // tìm được một mã thì tô trắng rồi quét tiếp, để không sót mã thứ hai
            const code = window.jsQR && jsQR(imgData.data, w, h);
            if (!code || !code.location) break;
            const L = code.location, ps = [L.topLeftCorner, L.topRightCorner, L.bottomLeftCorner, L.bottomRightCorner], xs = ps.map(q => q.x), ys = ps.map(q => q.y);
            const x0 = Math.min(...xs), y0 = Math.min(...ys), x1 = Math.max(...xs), y1 = Math.max(...ys);
            results.push({ label: 'Mã QR nhạy cảm', x: x0 / scale, y: y0 / scale, w: (x1 - x0) / scale, h: (y1 - y0) / scale });
            const m = Math.round(Math.max(x1 - x0, y1 - y0) * .1) + 2;
            for (let yy = Math.max(0, Math.floor(y0) - m); yy < Math.min(h, Math.ceil(y1) + m); yy++) imgData.data.fill(255, (yy * w + Math.max(0, Math.floor(x0) - m)) * 4, (yy * w + Math.min(w, Math.ceil(x1) + m)) * 4);
          }
        }
      }
      return results;
    }

const TESS_OPTS = { workerBlobURL: true, workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js', corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1' }; // khoá phiên bản
async function detectSensitiveTextOCR(canvas) {
      const k = Math.min(2, 1900 / Math.max(canvas.width, canvas.height)); if (k < 1.25) return ocrRead(canvas);
      const c = document.createElement('canvas'); c.width = Math.round(canvas.width * k); c.height = Math.round(canvas.height * k); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(canvas, 0, 0, c.width, c.height);
      const r = await ocrRead(c); r.forEach(b => { b.x /= k; b.y /= k; b.w /= k; b.h /= k; }); return r;
    }
    async function ocrRead(canvas) {
      const out = []; if (!window.Tesseract) { out.failed = true; return out; }
      try {
        const worker = await Tesseract.createWorker('vie+eng', 1, { ...TESS_OPTS, logger: m => { if (m.status === 'recognizing text') setScanProgress(true, 'Đang đọc chữ', Math.round(70 + m.progress * 25)); } });
        const { data } = await worker.recognize(canvas); await worker.terminate();
        const legacy = /(0\d{8,10}|\d{12}|\d{4}\s?\d{4}\s?\d{4}|sđt|cccd|cmnd|địa chỉ|người nhận|mã đơn|stk|cvv|exp|@)/i;
        let carry = null;
        (data.lines || []).forEach(line => {
          const txt = (line.text || '').trim(); if (txt.length < 2) return;
          if (carry) { const k = carry, b = line.bbox; carry = null; if (txt.length > 2 && b.y0 - k.y1 < k.h * 2.2 && b.x0 < k.x1 && !classifyText(txt)) { out.push({ cat: k.cat, src: 'ocr', sample: maskPreview(txt), x: b.x0, y: b.y0, w: b.x1 - b.x0, h: b.y1 - b.y0 }); return; } }
          if (txt.length < 4) return;
          const vault = vaultItems.some(v => v.value.length >= 4 && txt.toLowerCase().includes(v.value.toLowerCase()));
          const cat = vault ? 'vault' : classifyText(txt) || (legacy.test(txt) ? 'other' : null); if (!cat) return;
          let b = line.bbox, s = txt; const ws = line.words || [], ci = ws.findIndex(w => /:/.test(w.text));
          if (ci >= 0 && !vault) { // chỉ che phần giá trị phía sau nhãn "SĐT: ..."
            const rest = ws.slice(ci + 1).filter(w => w.text.trim());
            if (rest.length) { b = { x0: Math.min(...rest.map(w => w.bbox.x0)), y0: Math.min(...rest.map(w => w.bbox.y0)), x1: Math.max(...rest.map(w => w.bbox.x1)), y1: Math.max(...rest.map(w => w.bbox.y1)) }; s = rest.map(w => w.text).join(' '); }
            else if ((ws[ci].text.split(':')[1] || '').length < 3) { carry = { cat, y1: line.bbox.y1, x1: line.bbox.x1, h: line.bbox.y1 - line.bbox.y0 }; return; }
          }
          out.push({ cat, src: 'ocr', sample: maskPreview(s), x: b.x0, y: b.y0, w: b.x1 - b.x0, h: b.y1 - b.y0 });
        });
      } catch (e) { console.warn('OCR fallback:', e); out.failed = true; }
      return out;
    }

    // Trả về canvas được phép gửi (đã bôi đen các vùng đang khoanh, hoặc ảnh gốc nếu người dùng tự bỏ dấu chọn), null nếu từ chối
    function askSendImageToAi(canvas) {
      const regs = activeRegs(), covers = studioState.overlays.filter(o => o.kind === 'cover' && o.img && o.img.complete);
      const masked = () => {
        const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height; const x = c.getContext('2d'); x.drawImage(canvas, 0, 0);
        regs.forEach(r => { const m = resolveMask(r); applyMaskToContext(x, canvas, { ...r, ...m, style: 'black', shape: 'rect', pad: Math.max(0, +m.pad || 0) }); });
        covers.forEach(o => x.drawImage(o.img, o.x, o.y, o.w, o.h)); return c;
      };
      const has = regs.length + covers.length > 0;
      return new Promise(resolve => {
        openCustomModal({
          title: 'Gửi ảnh này sang Google?',
          body: 'Gemini chạy trên máy chủ của Google, không chạy trên máy bạn. Nếu đồng ý, ảnh dưới đây sẽ rời khỏi thiết bị và được Google xử lý theo điều khoản của họ. Không nên gửi ảnh CCCD, hộ chiếu, thẻ ngân hàng hoặc ảnh của người khác.',
          extraHtml: `<img id="ai-send-prev" alt="Ảnh sẽ được gửi" class="rounded-lg border hairline" style="max-width:100%;max-height:34vh;margin:0 auto;display:block">
            ${has ? `<label class="mt-3 flex items-start gap-2 text-xs text-slate-300 cursor-pointer"><input id="ai-send-mask" type="checkbox" checked class="accent-indigo-500 mt-0.5"><span><b class="text-white">Bôi đen ${regs.length + covers.length} vùng đã che trước khi gửi</b> (nên giữ)</span></label>` : ''}
            <p id="ai-send-note" class="mt-2 text-xs"></p>`,
          confirmText: 'Đồng ý gửi', cancelText: 'Không gửi',
          onConfirm: () => resolve(cur), onCancel: () => resolve(null)
        });
        let cur = canvas; const box = gE('ai-send-mask'), note = gE('ai-send-note');
        const draw = () => {
          const on = !!(box && box.checked); cur = on ? masked() : canvas; gE('ai-send-prev').src = cur.toDataURL('image/jpeg', .8);
          note.textContent = on ? 'Chỉ bản đã bôi đen như trên được gửi. Phần chưa che vẫn nhìn thấy được.' : 'Ảnh gốc CHƯA CHE sẽ được gửi đi.'; note.className = 'mt-2 text-xs ' + (on ? 'text-slate-400' : 'text-amber-200');
        };
        if (box) box.onchange = draw; draw();
      });
    }

    async function detectWithGeminiVision(canvas) {
      const db = getUsersDB();
      const apiKey = aiKeyStore.gemini || db[currentUser]?.geminiKey || '';
      if (!apiKey) {
        showToast('Chưa cấu hình Gemini API Key ở Tab 7. Đang chạy bộ quét cục bộ thay thế!', 'warn');
        setScanProgress(true, 'Đang quét chữ ngay trên máy...', 65);
        const tx = await detectSensitiveTextOCR(canvas); scanMark('ocr', !tx.failed); if (tx.failed) throw new Error('chưa quét được chữ, hãy kiểm tra mạng rồi thử lại.'); return tx;
      }

      // BẮT BUỘC hỏi trước mỗi lần gửi: đây là chỗ duy nhất trong Studio mà ảnh rời khỏi máy
      const choice = await askSendImageToAi(canvas);
      if (!choice) throw Object.assign(new Error('declined'), { declined: true });
      setScanProgress(true, 'Đang gửi ảnh phân tích qua Gemini Vision AI...', 65);
      const base64 = choice.toDataURL('image/jpeg', 0.82).split(',')[1];
      const prompt = `Analyze this image (${canvas.width}x${canvas.height}px) for sensitive PII (faces, QR codes, phone numbers, ID cards, bank card numbers, home addresses). Return ONLY a JSON array of objects with keys: label (string), x (number), y (number), w (number), h (number).`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: prompt },
              { inlineData: { mimeType: 'image/jpeg', data: base64 } }
            ]
          }]
        })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error('Gemini báo lỗi ' + res.status + (json?.error?.message ? ': ' + String(json.error.message).slice(0, 160) : ''));
      if (!json?.candidates?.[0]?.content) throw new Error('Gemini không trả về kết quả, ảnh CHƯA được quét bằng AI.');
      const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
      const cleaned = rawText.replace(/```json|```/g, '').trim();
      const parsed = JSON.parse(cleaned);
      return Array.isArray(parsed) ? parsed : [];
    }

    // Phóng to một ảnh toàn màn hình để soi kỹ
    function zoomImage(src) {
      const el = document.createElement('div'); el.className = 'fixed inset-0 z-[300] bg-black/90'; el.style.cssText = 'overflow:auto;padding:16px;cursor:zoom-out';
      const im = new Image(); im.src = src; im.alt = 'Ảnh phóng to'; im.style.cssText = 'max-width:none;margin:0 auto;display:block'; el.appendChild(im);
      const x = document.createElement('button'); x.type = 'button'; x.textContent = 'Đóng'; x.className = 'px-3 py-1.5 rounded-lg text-xs linear-btn-secondary text-slate-200'; x.style.cssText = 'position:fixed;top:12px;right:12px;background:#0B0D14'; el.appendChild(x);
      const off = () => { el.remove(); document.removeEventListener('keydown', esc, true); }, esc = e => { if (e.key === 'Escape') { e.stopImmediatePropagation(); off(); } };
      el.onclick = off; document.addEventListener('keydown', esc, true); document.body.appendChild(el);
    }
    // Hiện đúng ảnh sắp tải và những điều đáng lo; chỉ trả về true khi người dùng xác nhận đã xem
    function reviewBeforeExport(ask) {
      const S = studioState; let toVal = '', toMk = true;
      return new Promise(resolve => {
        const show = () => {
          const act = activeRegs(), weak = act.filter(r => { const m = resolveMask(r); return safetyLevel(m.style, m.intensity) < 3; }), small = act.filter(r => (+resolveMask(r).pad || 0) < 0);
          const covered = act.length + S.overlays.filter(o => o.kind === 'cover').length, warn = [];
          if (!covered) warn.push('<b>Ảnh này chưa che vùng nào.</b>');
          const bad = Object.keys(SCAN_KINDS).filter(k => S.scanFail.has(k)), not = Object.keys(SCAN_KINDS).filter(k => !S.scanned.has(k) && !S.scanFail.has(k));
          if (bad.length) warn.push('Quét bị lỗi, chưa kiểm tra được: <b>' + bad.map(k => SCAN_KINDS[k]).join(', ') + '</b>.');
          if (not.length) warn.push('Chưa quét tự động: <b>' + not.map(k => SCAN_KINDS[k]).join(', ') + '</b>.');
          if (weak.length) warn.push(`${weak.length} vùng dùng kiểu mờ/khảm, <b>có thể bị đoán lại</b>. <button type="button" id="rv-black" class="text-indigo-300 hover:underline">Đổi sang Bôi đen</button>`);
          if (small.length) warn.push(`${small.length} vùng che bị thu nhỏ, có thể hở mép.`);
          const src = buildFinalComposedCanvas().toDataURL('image/jpeg', .92);
          openCustomModal({
            title: 'Xem lại trước khi tải',
            body: 'App có thể bỏ sót. Nhìn kỹ xem còn số, tên, khuôn mặt hay mã nào đọc được không. Bấm vào ảnh để phóng to.',
            extraHtml: `<img id="rv-img" src="${src}" alt="Ảnh sắp tải xuống" class="rounded-lg border hairline" style="max-width:100%;max-height:42vh;margin:0 auto;display:block;cursor:zoom-in">
              ${warn.length ? `<div class="mt-3 p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 space-y-2">${warn.map(w => `<div>${w}</div>`).join('')}</div>` : `<p class="note note-ok">Đã che ${covered} chỗ, đã quét mã QR, khuôn mặt và chữ.</p>`}<div id="rv-attack" class="attack"></div>${ask === false ? '' : `<div class="to-who"><label class="lbl" for="rv-to">Gửi cho ai? (không bắt buộc)</label><input id="rv-to" class="pf-in" maxlength="40" autocomplete="off" placeholder="Ví dụ: Chị Lan chủ trọ" value="${escapeHtml(toVal)}"><label class="check"><input id="rv-mark" type="checkbox" ${toMk ? 'checked' : ''}><span>In chìm tên người nhận lên ảnh</span></label><p class="hint">Điền tên thì ảnh có dấu ẩn riêng. Sau này ảnh bị lộ, bạn tra được nó từ ai.</p></div>`}`,
            confirmText: covered ? 'Tải ảnh' : 'Vẫn tải ảnh chưa che', cancelText: 'Quay lại',
            onConfirm: () => { S.toWho = gE('rv-to') ? gE('rv-to').value.trim().slice(0, 40) : ''; S.toMark = !!(gE('rv-mark') && gE('rv-mark').checked); resolve(true); }, onCancel: () => resolve(false)
          });
          gE('rv-img').onclick = () => zoomImage(src); if (window.PCF) PCF.attackInto(gE('rv-attack'), () => { if (gE('rv-to')) { toVal = gE('rv-to').value; toMk = gE('rv-mark').checked; } show(); });
          const b = gE('rv-black'); if (b) b.onclick = () => { if (gE('rv-to')) { toVal = gE('rv-to').value; toMk = gE('rv-mark').checked; } pushStudioHistory(); weak.forEach(r => { r.custom = Object.assign(r.custom || {}, { style: 'black', intensity: 100 }); }); renderRegionsList(); show(); };
        };
        show();
      });
    }

    // Xuất ảnh JPG sạch EXIF, gói ZIP & Báo cáo HTML
    async function exportCleanJPG() {
      if (!studioState.sourceCanvas.width) return;
      if (!await reviewBeforeExport()) return;
      if (studioState.toWho) { const to = studioState.toWho; try { await PCF.makeCopies([to], studioState.toMark); incrementUserStats(0, activeRegs().length); showToast(`Đã tải bản riêng cho ${to}. Sau này tra ở Két, mục Ai làm lộ.`, 'success'); } catch (err) { console.error(err); showToast('Chưa tạo được bản riêng: ' + err.message, 'error'); } return; }
      const finalCanvas = buildFinalComposedCanvas();
      finalCanvas.toBlob((blob) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `privex-da-che-${Date.now()}.jpg`;
        a.click();
        incrementUserStats(0, activeRegs().length);
        studioDetailWithFile('jpg', { exif: true }, blob).then(dt => addHistoryRecord('Xuất ảnh JPG', 'Đã loại bỏ EXIF & GPS', dt.regions.length, dt));
        showToast('Đã tải xuống ảnh sạch không chứa siêu dữ liệu EXIF!', 'success');
      }, 'image/jpeg', 0.94);
    }

    async function exportBundleZIP() {
      if (!studioState.sourceCanvas.width || !window.JSZip) return;
      if (!await reviewBeforeExport(false)) return;
      const zip = new JSZip();
      const finalCanvas = buildFinalComposedCanvas();
      const blob = await new Promise(r => finalCanvas.toBlob(r, 'image/jpeg', 0.94));
      zip.file('anh_da_che_an_toan.jpg', blob);
      zip.file('bao_cao_kiem_dinh.html', buildAuditReportString());
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(zipBlob);
      a.download = `Privex_${Date.now()}.zip`;
      a.click();
      studioDetailWithFile('zip', { exif: true }, blob).then(dt => addHistoryRecord('Xuất gói ZIP', 'Ảnh sạch + báo cáo kiểm định', dt.regions.length, dt));
      showToast('Đã xuất gói ZIP gồm ảnh sạch và báo cáo kiểm định!', 'success');
    }

    function buildAuditReportString() {
      return `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>Báo cáo Kiểm định Privex</title>
      <style>body{font-family:sans-serif;background:#0B0D14;color:#F8FAFC;padding:32px;line-height:1.6}table{width:100%;border-collapse:collapse;margin-top:16px}th,td{border:1px solid #334155;padding:10px;text-align:left}</style></head>
      <body><h1>Báo cáo Kiểm định Quyền riêng tư — Privex</h1>
      <p>Thời gian xuất: <strong>${new Date().toLocaleString('vi-VN')}</strong> | Tài khoản: <strong>${currentUser}</strong></p>
      <p>Trạng thái EXIF/GPS: <strong style="color:#34D399">Đã loại bỏ 100%</strong> | Tổng số vùng đã che: <strong>${activeRegs().length}</strong></p>
      <table><thead><tr><th>#</th><th>Loại thông tin</th><th>Mức rủi ro</th><th>Vì sao cần che</th><th>Kiểu che</th><th>Tọa độ (X, Y, W, H)</th></tr></thead><tbody>
      ${activeRegs().map((r, i) => `<tr><td>${i+1}</td>${auditCells(r)}<td>${Math.round(r.x)}, ${Math.round(r.y)}, ${Math.round(r.w)}, ${Math.round(r.h)}</td></tr>`).join('')}
      </tbody></table><\/body><\/html>`;
    }

    function exportAuditReportHTML() {
      const blob = new Blob([buildAuditReportString()], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `Privex_bao_cao_${Date.now()}.html`;
      a.click();
      showToast('Đã xuất báo cáo kiểm định HTML.', 'success');
    }

    // =========================================================================
    // 7. BỐI CẢNH ĐĂNG BÀI & 6 PRESET NHANH
    // =========================================================================
    function applyPreset(presetKey) {
      const map = {
        fb_flex: { style: 'black', wm: false, msg: 'Đã áp dụng Preset Khoe đơn: Bôi đen QR & SĐT.' },
        kyc_id: { style: 'black', wm: true, msg: 'Đã áp dụng Preset CCCD/KYC: Bôi đen + Bật Watermark chéo.' },
        travel_checkin: { style: 'emoji', wm: false, msg: 'Đã áp dụng Preset Check-in: Sticker Emoji & che Barcode.' },
        chat_screenshot: { style: 'black', wm: false, msg: 'Đã áp dụng Preset Chụp Chat: Bôi đen thông tin trong tin nhắn.' },
        bank_receipt: { style: 'stripe', wm: false, msg: 'Đã áp dụng Preset Biên lai: Sọc bảo mật STK.' },
        kids_family: { style: 'emoji', wm: false, msg: 'Đã áp dụng Preset Gia đình: Sticker Emoji khuôn mặt.' }
      };
      const p = map[presetKey];
      if (!p) return;
      applyMaskSetting({ style: p.style, intensity: 100 }, 'all');
      studioState.watermark.enabled = p.wm;
      document.getElementById('wm-enabled').checked = p.wm;
      switchAppTab('studio');
      showToast(p.msg, 'success');
    }

    // =========================================================================
    // 8. QUÉT VĂN BẢN, FILE (.TXT/.CSV/.PDF) & LÀM SẠCH LINK
    // =========================================================================
    const PII_RULES = [
      { id: 'cccd', name: 'Số CCCD', enabled: true, regex: /(?<!\d)0\d{2}(?:[ .\u00A0-]?\d{3}){3}(?!\d)/g },
      { id: 'phone', name: 'Số điện thoại', enabled: true, regex: /(?:\+84|(?<!\d)0)[ .\u00A0-]?[35789](?:[ .\u00A0-]?\d){8}(?!\d)/g },
      { id: 'email', name: 'Email', enabled: true, regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g },
      { id: 'bank', name: 'Số thẻ, số tài khoản', enabled: true, regex: /\b(?:\d{4}[\s-]?){3,4}\d{1,4}\b/g },
      { id: 'plate', name: 'Biển số xe', enabled: true, regex: /\b\d{2}[A-Z]{1,2}[-\s]?\d{3,5}(?:\.\d{2})?\b/g },
      { id: 'mst', name: 'Mã số thuế', enabled: true, regex: /\b\d{10}(?:-\d{3})?\b/g },
      { id: 'dob', name: 'Ngày tháng năm', enabled: true, regex: /\b(?:0?[1-9]|[12]\d|3[01])[\/\-](?:0?[1-9]|1[0-2])[\/\-](?:19|20)\d{2}\b/g },
      { id: 'address', name: 'Địa chỉ', enabled: true, regex: /[Ss]ố\s+\d+[^,\n]{0,40},\s*(?:[Pp]hường|[Xx]ã|[Qq]uận|[Hh]uyện|TP|[Tt]hành phố)[^.\n]*|(?:[Ss]ố(?:\s+nhà)?\s+|(?<![\p{L}\d]))\d+[A-Za-z]?(?:\/\d+)*\s+(?:(?:[Nn]gõ|[Nn]gách|[Hh]ẻm|[Đđ]ường|[Pp]hố)\s+(?:\d+(?:\/\d+)*\s*)?)+\p{Lu}\p{L}*(?:\s+\p{Lu}\p{L}*){0,5}(?:,\s*\p{Lu}[^,.\n]{1,30}){0,4}|[Ss]ố(?:\s+nhà)?\s+\d+[A-Za-z]?(?:\/\d+)*\s+\p{Lu}\p{L}*(?:\s+\p{Lu}\p{L}*){0,5}(?:,\s*\p{Lu}[^,.\n]{1,30}){0,4}/gu },
      { id: 'passport', name: 'Số hộ chiếu', enabled: true, regex: /\b[A-Z]\d{7}\b/g },
      { id: 'bhxh', name: 'Mã BHXH, BHYT', enabled: true, regex: /\b(?:DN|GD|SV|HS)\d{13}\b/g },
      { id: 'ip', name: 'Địa chỉ IP', enabled: true, regex: /\b(?:\d{1,3}\.){3}\d{1,3}\b/g },
      { id: 'otp', name: 'Mã OTP, PIN', enabled: true, regex: /(?:OTP|mã xác thực|PIN)[\s:]*\d{4,8}\b/gi },
      { id: 'order', name: 'Mã vận đơn', enabled: true, regex: /\b(?:SPXVN|GHTK|GHN|VNPOST)[A-Z0-9]{6,14}\b/g },
      { id: 'pnr', name: 'Mã đặt chỗ máy bay', enabled: true, regex: /(?:PNR|Booking)[\s:]*[A-Z0-9]{6}\b/gi },
      { id: 'gps', name: 'Tọa độ GPS', enabled: true, regex: /\b\d{1,2}\.\d{4,},\s*\d{2,3}\.\d{4,}\b/g },
      { id: 'apikey', name: 'Khóa API', enabled: true, regex: /\b(?:sk-[a-zA-Z0-9]{20,}|AIzaSy[a-zA-Z0-9_-]{25,})\b/g },
      { id: 'iban', name: 'Mã SWIFT, IBAN', enabled: true, regex: /\b[A-Z]{4}VNVX[A-Z0-9]{0,3}\b/g },
      { id: 'social', name: 'Link mạng xã hội', enabled: true, regex: /https?:\/\/(?:www\.)?(?:facebook|zalo|tiktok)\.com\/[^\s]+/gi },
      { id: 'salary', name: 'Số tiền', enabled: true, regex: /\b\d{1,3}(?:[.,]\d{3}){2,}\s*(?:đ|vnđ|vnd)\b/gi },
      { id: 'vin', name: 'Số khung xe (VIN)', enabled: true, regex: /\b[A-HJ-NPR-Z0-9]{17}\b/g }
    ];

    function renderPiiRulesGrid() {
      const grid = document.getElementById('pii-rules-grid');
      if (!grid) return;
      grid.innerHTML = PII_RULES.map((r, idx) => `
        <label class="flex items-center justify-between p-2.5 rounded-xl bg-white/[0.025] border hairline cursor-pointer hover:border-white/20">
          <span>${r.name}</span>
          <input type="checkbox" ${r.enabled ? 'checked' : ''} data-h-change="h25" data-a="${hA([idx])}" class="accent-indigo-500 w-4 h-4" />
        </label>
      `).join('');
    }

    function toggleAllPiiRules(state) {
      PII_RULES.forEach(r => r.enabled = state);
      renderPiiRulesGrid();
      analyzeTextRealtime();
    }

    // ---- Thư viện mẫu văn bản: mỗi mẫu một bối cảnh riêng, dữ liệu giả ngẫu nhiên mỗi lần bấm ----
    const TXR = {
      addr: () => 'Số ' + R.n(120) + ' ' + R.pick(['Duy Tân', 'Láng Hạ', 'Nguyễn Trãi', 'Lê Lợi', 'Trần Phú']) + ', Phường ' + R.pick(['Dịch Vọng', 'Thanh Xuân Bắc', 'Bến Nghé', 'Hải Châu 1']) + ', Quận ' + R.pick(['Cầu Giấy', 'Thanh Xuân', '1', 'Hải Châu']) + ', ' + R.pick(['Hà Nội', 'TP.HCM', 'Đà Nẵng']),
      handle: () => R.pick(['minh.anh', 'linh.tran', 'khoa.le', 'phuc.nguyen']) + R.d(4),
      ip: () => [R.n(223), R.n(250), R.n(250), R.n(250)].join('.'),
      key: () => 'sk-' + Array.from({ length: 28 }, () => 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random() * 62)]).join(''),
      gps: () => '21.' + R.d(5) + ', 105.' + R.d(5),
      pnr: () => R.pick(['QX7', 'LM4', 'ZK9']) + R.d(3),
      swift: () => R.pick(['BFTVVNVX', 'ASCBVNVX', 'VBAAVNVX']),
      stk: () => R.d(14), bhyt: p => p + R.d(13), vin: () => 'RLH' + R.d(14), pp: () => 'B' + R.d(7), tag: () => R.pick(['GHTK', 'GHN', 'SPXVN']) + R.d(9)
    };
    const TEXT_SAMPLES = [
      { id: 'cskh', icon: '🎧', title: 'Khiếu nại CSKH', tags: 'Họ tên • SĐT • CCCD • Mã đơn • Địa chỉ • STK • Email • OTP', text: () =>
        `Xin chào CSKH, tôi là ${R.name()}, SĐT ${R.phone()}, CCCD ${R.cccd()}.\nĐơn hàng ${TXR.tag()} giao tới ${TXR.addr()} bị chậm.\nVui lòng hoàn tiền ${R.money()} về STK ${R.card()} hoặc email ${R.email()}. Mã OTP: ${R.otp()}.` },
      { id: 'cv', icon: '💼', title: 'Email xin việc / CV', tags: 'Họ tên • Ngày sinh • SĐT • Email • Địa chỉ • Link MXH • Lương', text: () =>
        `Kính gửi Phòng Nhân sự,\nEm tên là ${R.name()}, sinh ngày ${R.dob()}, hiện sống tại ${TXR.addr()}.\nEm xin ứng tuyển vị trí Marketing Executive. Mức lương mong muốn ${R.money()}/tháng.\nLiên hệ: ${R.phone()} • ${R.email()}\nHồ sơ LinkedIn/Facebook: https://facebook.com/${TXR.handle()}\nTrân trọng cảm ơn anh/chị.` },
      { id: 'thuenha', icon: '🏠', title: 'Hợp đồng thuê nhà', tags: 'Họ tên • CCCD • Địa chỉ • STK • SĐT • Mức tiền', text: () =>
        `HỢP ĐỒNG THUÊ NHÀ\nBên A (cho thuê): ${R.name()}, CCCD ${R.cccd()}, SĐT ${R.phone()}.\nBên B (thuê): ${R.name()}, CCCD ${R.cccd()}.\nNhà cho thuê tại ${TXR.addr()}.\nGiá thuê ${R.money()}/năm, đặt cọc 2 tháng. Bên B chuyển khoản vào STK ${R.card()} của Bên A.` },
      { id: 'scam', icon: '🎣', title: 'Tin nhắn lừa đảo ngân hàng', tags: 'OTP • SĐT • STK • CCCD • Link giả', text: () =>
        `[VCB] Tài khoản ${R.card()} của quý khách sẽ bị khoá trong 24h. Vui lòng xác thực tại https://zalo.me/vcb-xacthuc.\nMã xác thực OTP: ${R.otp()}. Tuyệt đối không cung cấp mã này cho bất kỳ ai.\n--- Nạn nhân trả lời ---\nEm là ${R.name()}, số em ${R.phone()}, CCCD ${R.cccd()}, đây ạ. PIN ${R.d(6)} em để anh kiểm tra.` },
      { id: 'vandon', icon: '📦', title: 'Vận đơn giao hàng', tags: 'Mã vận đơn • Họ tên • SĐT • Địa chỉ • Email • Số tiền', text: () =>
        `PHIẾU GIAO HÀNG ${TXR.tag()}\nNgười nhận: ${R.name()} - ${R.phone()}\nĐịa chỉ: ${TXR.addr()}.\nEmail nhận thông báo: ${R.email()}\nThu hộ COD: ${R.money()}\nGhi chú: gọi trước khi giao, để hàng ở bảo vệ.` },
      { id: 'yte', icon: '🏥', title: 'Phiếu khám bệnh', tags: 'Họ tên • Ngày sinh • BHYT • CCCD • SĐT • Địa chỉ', text: () =>
        `PHIẾU KHÁM BỆNH NGOẠI TRÚ\nBệnh nhân: ${R.name()}  •  Ngày sinh: ${R.dob()}\nMã BHYT: ${TXR.bhyt('GD')}  •  CCCD: ${R.cccd()}\nĐiện thoại người nhà: ${R.phone()}\nĐịa chỉ: ${TXR.addr()}.\nChẩn đoán: viêm dạ dày cấp. Tái khám sau 7 ngày.` },
      { id: 'xe', icon: '🚗', title: 'Bài đăng bán xe', tags: 'Biển số • Số khung (VIN) • SĐT • Link Facebook • Địa chỉ', text: () =>
        `Cần bán Honda Vision 2021, biển số ${R.plate()}, số khung ${TXR.vin()}.\nXe chính chủ, giấy tờ đầy đủ, giá ${R.money()}.\nLiên hệ ${R.name()}: ${R.phone()} hoặc nhắn https://facebook.com/${TXR.handle()}\nXem xe tại ${TXR.addr()}.` },
      { id: 'bay', icon: '✈️', title: 'Xác nhận vé máy bay', tags: 'Mã đặt chỗ (PNR) • Hộ chiếu • Ngày sinh • Email • SĐT', text: () =>
        `XÁC NHẬN ĐẶT VÉ\nHành khách: ${R.name().toUpperCase()}\nHộ chiếu: ${TXR.pp()}  •  Ngày sinh: ${R.dob()}\nBooking: ${TXR.pnr()}\nGửi vé điện tử tới ${R.email()}. Hotline liên hệ chuyến bay: ${R.phone()}.` },
      { id: 'luong', icon: '💰', title: 'Bảng lương (CSV)', tags: 'Họ tên • MST • STK • Lương • Email', text: () =>
        'ho_ten,mst,stk,luong,email\n' + Array.from({ length: 4 }, () => `${R.name()},${R.mst()},${TXR.stk()},${R.money()},${R.email()}`).join('\n') },
      { id: 'log', icon: '🖥️', title: 'Log hệ thống / lập trình', tags: 'Địa chỉ IP • API Key • Email • SĐT', text: () =>
        `[2026-12-17 09:14:02] INFO  login ok user=${R.email()} ip=${TXR.ip()}\n[2026-12-17 09:14:07] WARN  OTP gửi tới ${R.phone()} thất bại, thử lại\n[2026-12-17 09:15:31] DEBUG  api_key=${TXR.key()}\n[2026-12-17 09:16:10] ERROR  kết nối bị từ chối từ ${TXR.ip()}` },
      { id: 'hocsinh', icon: '🎒', title: 'Đơn xin nghỉ học (phụ huynh)', tags: 'Họ tên bé • Ngày sinh • BHYT • SĐT • Địa chỉ', text: () =>
        `ĐƠN XIN NGHỈ HỌC\nKính gửi cô giáo chủ nhiệm lớp 3A.\nTôi là ${R.name()}, phụ huynh em ${R.name()}, sinh ngày ${R.dob()}, mã BHYT ${TXR.bhyt('HS')}.\nEm bị sốt siêu vi nên xin nghỉ 3 ngày. Số điện thoại liên lạc: ${R.phone()}.\nNhà em ở ${TXR.addr()}.` },
      { id: 'vitri', icon: '📍', title: 'Chia sẻ vị trí / Zalo', tags: 'Toạ độ GPS • Địa chỉ • SĐT • Link MXH', text: () =>
        `Mình đang ở đây nè: ${TXR.gps()}\nNhà mình ${TXR.addr()}, cổng màu xanh.\nGọi mình số ${R.phone()} nha, hoặc nhắn qua https://zalo.me/${R.d(9)}\nFacebook mình: https://facebook.com/${TXR.handle()}` },
      { id: 'quocte', icon: '🏦', title: 'Chuyển tiền quốc tế', tags: 'SWIFT • STK • Họ tên • Email • Số tiền • Địa chỉ', text: () =>
        `Chuyển tiền học phí du học\nNgười thụ hưởng: ${R.name().toUpperCase()}\nMã SWIFT: ${TXR.swift()}  •  Số tài khoản: ${R.card()}\nSố tiền: ${R.money()}\nEmail xác nhận: ${R.email()}\nĐịa chỉ người gửi: ${TXR.addr()}.` },
      { id: 'sach', icon: '✅', title: 'Văn bản sạch (không PII)', tags: 'Không có dữ liệu nhạy cảm — kiểm tra báo động giả', text: () =>
        `Thông báo họp tổng kết quý 4.\nThời gian: 9h sáng thứ Sáu tuần sau tại phòng họp tầng 5.\nNội dung: đánh giá doanh thu, kế hoạch tuyển dụng và mục tiêu năm mới.\nMọi người chuẩn bị báo cáo ngắn gọn, tối đa 3 slide. Xin cảm ơn.` }
    ];
    function renderTextSampleChips() {
      const box = document.getElementById('text-sample-chips'); if (!box) return;
      box.innerHTML = TEXT_SAMPLES.map(s => `<button type="button" data-h-click="h26" data-a="${hA([s.id])}" title="${escapeHtml(s.tags)}" class="shrink-0 px-2.5 py-1.5 rounded-lg text-[11px] border border-white/10 text-slate-300 hover:bg-indigo-500/15 hover:border-indigo-400/40 hover:text-white transition">${s.icon} ${s.title}</button>`).join('');
    }
    function loadTextSample(id) {
      const s = id === 'random' ? R.pick(TEXT_SAMPLES) : TEXT_SAMPLES.find(x => x.id === id); if (!s) return;
      document.getElementById('text-scanner-input').value = s.text();
      const h = document.getElementById('text-sample-hint'); if (h) h.innerHTML = `Mẫu <b class="text-white">${s.title}</b> • chứa: ${escapeHtml(s.tags)}`;
      analyzeTextRealtime();
    }
    function fillSampleTextPII() { loadTextSample('cskh'); }
    renderTextSampleChips();

    function escapeHtml(str) {
      str = String(str == null ? '' : str);
      return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function maskSingleToken(token, label, mode) {
      if (mode === 'tag') return `[ĐÃ CHE ${label.toUpperCase()}]`;
      if (mode === 'stars') return '*'.repeat(Math.min(12, Math.max(4, token.length)));
      if (token.length <= 4) return '****';
      return token.slice(0, 3) + '***' + token.slice(-2);
    }

    /* ===== LOCAL NER (Web Worker + transformers.js) — bắt đầu ===== */
    const NER_LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.5.2'; // ghim phiên bản; có thể tự host để chạy offline hoàn toàn
    const NER_MODEL = 'Xenova/distilbert-base-multilingual-cased-ner-hrl';          // đa ngôn ngữ, bản q8 lượng tử hóa
    const NER_MIN_SCORE = 0.85;
    const NER_TYPES = { PER: ['Tên người', 'Tên người'], ORG: ['Công ty / Tổ chức', 'Công ty / Tổ chức'], LOC: ['Địa điểm', 'Địa điểm'] };
    function nerWorkerMain() {
      let clf = null;
      env.allowLocalModels = false; env.useBrowserCache = true;
      const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const chunks = t => {
        const out = []; let cur = '', off = 0, start = 0;
        for (const m of t.matchAll(/[^\n]+|\n/g)) {
          if (cur && cur.length + m[0].length > 700) { out.push({ text: cur, off: start }); cur = ''; }
          if (!cur) start = m.index;
          cur += m[0];
        }
        if (cur) out.push({ text: cur, off: start });
        return out;
      };
      const group = toks => {
        const gs = []; let g = null;
        toks.sort((a, b) => a.index - b.index).forEach(k => {
          const [bi, ty] = k.entity.split('-');
          if (!ty) { g = null; return; }
          const sub = k.word.startsWith('##');
          if (g && g.ty === ty && bi === 'I' || g && sub && g.ty === ty && k.index === g.last + 1) {
            g.w += sub ? k.word.slice(2) : ' ' + k.word; g.last = k.index; g.sc.push(k.score);
          } else { g = { ty, w: k.word.replace(/^##/, ''), last: k.index, sc: [k.score] }; gs.push(g); }
        });
        return gs.map(x => ({ ty: x.ty, w: x.w, score: x.sc.reduce((a, b) => a + b, 0) / x.sc.length }));
      };
      self.onmessage = async e => {
        const d = e.data;
        try {
          if (d.type === 'load') {
            clf = await pipeline('token-classification', d.model, { dtype: 'q8', progress_callback: p => self.postMessage({ type: 'progress', p }) });
            self.postMessage({ type: 'ready' });
          } else if (d.type === 'run') {
            const ents = [];
            for (const c of chunks(d.text)) {
              let from = 0;
              for (const g of group(await clf(c.text))) {
                const re = new RegExp(esc(g.w.trim()).replace(/\s+/g, '\\s+'));
                const m = re.exec(c.text.slice(from));
                if (!m) continue;
                const s = from + m.index; from = s + m[0].length;
                ents.push({ type: g.ty, score: g.score, start: c.off + s, end: c.off + from, text: m[0] });
              }
            }
            self.postMessage({ type: 'result', id: d.id, ents });
          }
        } catch (err) { self.postMessage({ type: 'error', id: d.id, msg: String(err && err.message || err) }); }
      };
    }
    const nerState = { status: 'idle', worker: null, seq: 0, timer: null };
    function nerEnabled() { return !!document.getElementById('ner-enable')?.checked; }
    function nerSetStatus(t, cls) { const el = document.getElementById('ner-status'); if (el) { el.textContent = t; el.className = cls || 'text-slate-400'; } }
    function nerEnsureWorker() {
      if (nerState.status !== 'idle' && nerState.status !== 'error') return;
      nerState.status = 'loading';
      nerSetStatus('Đang tải model lần đầu (có thể hơn 100 MB, chỉ tải một lần)...', 'text-amber-300');
      try { navigator.storage?.persist?.(); } catch (_) {}
      const src = `import { pipeline, env } from '${NER_LIB}';\n(${nerWorkerMain.toString()})();`;
      const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })), { type: 'module' });
      nerState.worker = w;
      w.onerror = () => { nerState.status = 'error'; nerSetStatus('Không khởi tạo được worker (kiểm tra mạng/CDN).', 'text-rose-400'); };
      w.onmessage = e => {
        const d = e.data;
        if (d.type === 'progress') { const p = d.p; if (p && p.status === 'progress' && /\.onnx/.test(p.file || '')) nerSetStatus(`Đang tải model: ${Math.round(p.progress)}%`, 'text-amber-300'); }
        else if (d.type === 'ready') { nerState.status = 'ready'; nerSetStatus('Sẵn sàng · chạy cục bộ, model đã cache', 'text-emerald-400'); scheduleNer(document.getElementById('text-scanner-input').value); }
        else if (d.type === 'result') nerOnResult(d);
        else if (d.type === 'error') { if (nerState.status === 'loading') nerState.status = 'error'; nerSetStatus('Lỗi NER: ' + d.msg, 'text-rose-400'); }
      };
      w.postMessage({ type: 'load', model: NER_MODEL });
    }
    function nerToggle() {
      if (nerEnabled()) { nerEnsureWorker(); if (nerState.status === 'ready') nerSetStatus('Sẵn sàng · chạy cục bộ, model đã cache', 'text-emerald-400'); }
      else nerSetStatus('Tắt', 'text-slate-500');
      analyzeTextRealtime();
    }
    function scheduleNer(raw) {
      if (!nerEnabled() || nerState.status !== 'ready' || !raw.trim()) return;
      if (window._ner && window._ner.text === raw) return;
      clearTimeout(nerState.timer);
      nerState.timer = setTimeout(() => {
        const id = ++nerState.seq; nerState.raw = raw;
        nerSetStatus('Đang quét ngữ cảnh...', 'text-amber-300');
        nerState.worker.postMessage({ type: 'run', id, text: raw });
      }, 700);
    }
    function nerOnResult(d) {
      if (d.id !== nerState.seq) return;
      const raw = nerState.raw, seen = new Set();
      const items = d.ents.filter(x => NER_TYPES[x.type] && x.score >= NER_MIN_SCORE && x.text.trim().length >= 3)
        .map(x => ({ start: x.start, end: x.end, text: x.text, type: x.type, label: NER_TYPES[x.type][0], vaultLabel: NER_TYPES[x.type][1] }))
        .filter(x => { const k = x.start + ':' + x.end; if (seen.has(k)) return false; seen.add(k); return true; });
      window._ner = { text: raw, items };
      nerSetStatus(`Sẵn sàng · NER tìm thấy ${items.length} thực thể`, 'text-emerald-400');
      if (document.getElementById('text-scanner-input').value === raw) analyzeTextRealtime();
    }
    async function nerAddToVault(i) {
      const it = window._ner && window._ner.items[i]; if (!it) return;
      if (!vaultItems.some(v => v.value.toLowerCase() === it.text.toLowerCase())) {
        vaultItems.push({ id: Date.now(), label: it.vaultLabel, value: it.text });
        await persistVaultToStorage(); renderVaultList(); refreshOverviewStats();
        showToast(`Đã thêm "${it.text}" vào PII Vault!`, 'success');
      }
      analyzeTextRealtime();
    }
    /* ===== LOCAL NER — kết thúc ===== */

    function analyzeTextRealtime() {
      const raw = document.getElementById('text-scanner-input').value;
      const mode = document.getElementById('text-mask-mode').value;
      if (!raw.trim()) {
        document.getElementById('text-highlight-preview').innerHTML = '<span class="text-slate-500 italic">Chưa có nội dung...</span>';
        document.getElementById('text-sanitized-output').value = '';
        document.getElementById('text-pii-count').textContent = '0';
        document.getElementById('text-entities-breakdown').innerHTML = '<p class="text-slate-500 italic">Nhập văn bản bên trái để xem phân tích chi tiết.</p>';
        return;
      }

      const matches = [];
      scheduleTextQuest(raw);
      scheduleNer(raw);
      // 1. Khớp từ PII Vault
      vaultItems.forEach(v => {
        if (!v.value || v.value.length < 3) return;
        const esc = v.value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(esc, 'gi');
        let m;
        while ((m = re.exec(raw)) !== null) {
          matches.push({ start: m.index, end: m.index + m[0].length, text: m[0], label: `Vault: ${v.label}`, cat: 'vault', isVault: true });
        }
      });

      // 2. Khớp 20 quy tắc PII
      PII_RULES.filter(r => r.enabled).forEach(rule => {
        const re = new RegExp(rule.regex.source, rule.regex.flags);
        let m;
        while ((m = re.exec(raw)) !== null) {
          matches.push({ start: m.index, end: m.index + m[0].length, text: m[0], label: rule.name, cat: rule.id, isVault: false });
        }
      });

      PXR.text(raw).forEach(h => { if (matches.some(m => h.start < m.end && m.start < h.end && m.end - m.start >= h.end - h.start)) return; matches.push({ start: h.start, end: h.end, text: raw.slice(h.start, h.end), label: PII_CATALOG[h.cat].name, cat: h.cat, isVault: false }); });
      // 3. Local NER: chỉ nhận thực thể không trùng với Vault/Regex (ưu tiên Vault > Regex > NER)
      if (nerEnabled() && window._ner && window._ner.text === raw) {
        window._ner.items.forEach((it, i) => {
          if (matches.some(m => it.start < m.end && m.start < it.end)) return;
          matches.push({ start: it.start, end: it.end, text: it.text, label: `NER: ${it.label}`, cat: 'ner', isVault: false, isNer: true, nerIdx: i });
        });
      }

      // Sắp xếp & loại bỏ chồng lấn
      matches.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
      const cleanMatches = [];
      let lastEnd = -1;
      for (const item of matches) {
        if (item.start >= lastEnd) {
          cleanMatches.push(item);
          lastEnd = item.end;
        }
      }

      // Render highlight HTML & bản văn bản đã che
      let hlHtml = '';
      let sanitized = '';
      let cursor = 0;
      cleanMatches.forEach(m => {
        hlHtml += escapeHtml(raw.slice(cursor, m.start));
        sanitized += raw.slice(cursor, m.start);
        const cls = m.isVault ? 'pii-hl-vault' : m.isNer ? 'pii-hl-ner' : 'pii-hl';
        const clk = m.isNer ? ` data-h-click="h27" data-a="${hA([m.nerIdx])}"` : '';
        hlHtml += `<span class="${cls}"${clk} title="${escapeHtml(m.label)}${m.isNer ? ' — bấm để thêm vào Vault' : ''}">${escapeHtml(m.text)}</span>`;
        sanitized += maskSingleToken(m.text, m.label, mode);
        cursor = m.end;
      });
      hlHtml += escapeHtml(raw.slice(cursor));
      sanitized += raw.slice(cursor);

      document.getElementById('text-highlight-preview').innerHTML = hlHtml;
      document.getElementById('text-sanitized-output').value = sanitized;
      document.getElementById('text-pii-count').textContent = cleanMatches.length;
      window._lastText = { mode, len: raw.length, matches: cleanMatches.map(m => ({ cat: m.cat, label: m.label })) };

      const breakdown = document.getElementById('text-entities-breakdown');
      breakdown.innerHTML = cleanMatches.length
        ? cleanMatches.map(m => `<div class="flex justify-between items-center p-2 rounded-lg bg-white/[0.03] border hairline"><span class="text-slate-300">${escapeHtml(m.label)}</span><code class="text-rose-300 font-mono">${escapeHtml(m.text)}</code></div>`).join('')
        : '<p class="text-emerald-400">✓ Văn bản sạch, không phát hiện thông tin nhạy cảm.</p>';
    }

    function generateSafeRewrite() {
      const sanitized = document.getElementById('text-sanitized-output').value;
      if (!sanitized) return;
      const rewritten = `[Nội dung đã được ẩn thông tin cá nhân]\n${sanitized}\n(Lưu ý: Vui lòng liên hệ qua kênh xác minh chính thức để cung cấp thông tin định danh.)`;
      document.getElementById('text-sanitized-output').value = rewritten;
      addHistoryRecord('Quét văn bản', 'Tạo bản viết lại an toàn', Number(document.getElementById('text-pii-count').textContent || 0), textHistoryDetail('rewrite'));
      showToast('Đã tạo phiên bản viết lại an toàn!', 'success');
    }

    function copySanitizedText() {
      const el = document.getElementById('text-sanitized-output');
      el.select();
      document.execCommand('copy');
      incrementUserStats(1, Number(document.getElementById('text-pii-count').textContent || 0));
      addHistoryRecord('Quét văn bản', 'Sao chép bản đã che', Number(document.getElementById('text-pii-count').textContent || 0), textHistoryDetail('copy'));
      showToast('Đã sao chép văn bản an toàn vào bộ nhớ tạm!', 'success');
      if (el.value.trim().length >= 4) completeQuest('text');
    }

    async function handleDocumentFileUpload(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      window._textSource = file.name;
      if (file.name.toLowerCase().endsWith('.pdf') && window.pdfjsLib) {
        const buf = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ isEvalSupported: false, data: buf }).promise;
        let fullText = '';
        for (let p = 1; p <= Math.min(pdf.numPages, 15); p++) {
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          fullText += content.items.map(i => i.str).join(' ') + '\n';
        }
        document.getElementById('text-scanner-input').value = fullText.trim();
        analyzeTextRealtime();
        showToast(`Đã trích xuất văn bản từ ${pdf.numPages} trang PDF!`, 'success');
      } else {
        const text = await file.text();
        document.getElementById('text-scanner-input').value = text;
        analyzeTextRealtime();
        showToast(`Đã nạp tệp "${file.name}" thành công!`, 'success');
      }
    }

    function cleanTrackingUrl() {
      const raw = document.getElementById('url-cleaner-input').value.trim();
      const outEl = document.getElementById('url-cleaner-output');
      const countEl = document.getElementById('url-removed-count');
      if (!raw) {
        outEl.textContent = 'Chưa có liên kết';
        countEl.textContent = 'Đã xóa 0 tham số';
        return;
      }
      try {
        const u = new URL(raw);
        const trackers = ['fbclid', 'gclid', 'yclid', 'msclkid', 'igsh', 'igshid', 'si', 'ref', 'ref_src', 'spm', '_hsenc', '_hsmi', 'mc_cid', 'mc_eid'];
        let removed = 0;
        Array.from(u.searchParams.keys()).forEach(k => {
          if (k.toLowerCase().startsWith('utm_') || trackers.includes(k.toLowerCase())) {
            u.searchParams.delete(k);
            removed++;
          }
        });
        outEl.textContent = u.toString();
        countEl.textContent = `Đã xóa ${removed} tham số theo dõi`;
      } catch {
        outEl.textContent = 'URL chưa đúng định dạng (cần có https://...)';
      }
    }

    function copyCleanedUrl() {
      const txt = document.getElementById('url-cleaner-output').textContent;
      if (!txt.startsWith('http')) return;
      const ta = document.createElement('textarea');
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Đã sao chép liên kết sạch không chứa mã theo dõi!', 'success');
    }

    // =========================================================================
    // 9. QUẢN LÝ PII VAULT (AES-256-GCM)
    // =========================================================================
    async function addVaultItem(e) {
      e.preventDefault();
      const label = document.getElementById('vault-item-label').value;
      const value = document.getElementById('vault-item-value').value.trim();
      if (!value) return;
      vaultItems.push({ id: Date.now(), label, value });
      document.getElementById('vault-item-value').value = '';
      await persistVaultToStorage();
      renderVaultList();
      refreshOverviewStats();
      showToast('Đã mã hóa AES-256-GCM và thêm vào Vault!', 'success');
    }

    async function removeVaultItem(id) {
      vaultItems = vaultItems.filter(v => v.id !== id);
      await persistVaultToStorage();
      renderVaultList();
      refreshOverviewStats();
    }

    async function persistVaultToStorage() {
      if (!currentUser || !currentMasterPassword) return;
      const db = getUsersDB();
      if (!db[currentUser]) return;
      db[currentUser].encVault = await encryptVaultData(buildVaultPayload(), currentMasterPassword);
      saveUsersDB(db);
    }

    // Vault = 1 blob AES-256-GCM duy nhất gồm: mục PII + (tuỳ chọn) API Key BYOK dạng {kind:'ai-key'}.
    // Khóa AI không bao giờ lọt vào vaultItems nên không hiện trong danh sách Vault và không bị quét như PII.
    function buildVaultPayload() {
      const keys = _hasSubtle() ? Object.entries(aiKeyStore).filter(([, v]) => v).map(([provider, value]) => ({ id: 'aikey-' + provider, kind: 'ai-key', provider, value })) : [];
      return vaultItems.concat(vaultHidden, keys);
    }
    let vaultHidden = [];
    function splitVaultPayload(arr) {
      vaultItems = []; aiKeyStore = {}; vaultHidden = [];
      (Array.isArray(arr) ? arr : []).forEach(it => {
        if (it && it.kind === 'ai-key') { if (it.provider && it.value) aiKeyStore[it.provider] = String(it.value); }
        else if (it && it.kind) vaultHidden.push(it); // bản đã gửi, khóa lịch sử
        else vaultItems.push(it);
      });
    }

    function renderVaultList() {
      const list = document.getElementById('vault-items-list');
      if (!list) return;
      if (!vaultItems.length) {
        list.innerHTML = '<p class="hint empty">Két đang trống. Cất số điện thoại, CCCD, địa chỉ của bạn để app nhận ra trong mọi tấm ảnh.</p>';
        return;
      }
      list.innerHTML = vaultItems.map(v => `<div class="vi"><div><small>${escapeHtml(v.label)}</small><code>${escapeHtml(PXT.veil(v))}</code></div><button type="button" class="btn btn-sm" data-h-click="vaultShow" data-a="${hA([v.id])}" aria-label="Xem ${escapeHtml(v.label)}">Xem</button><button type="button" class="icon-b" data-h-click="h28" data-a="${hA([v.id])}" aria-label="Xóa ${escapeHtml(v.label)}">${svgIcon('trash')}</button></div>`).join('');
    }

    // =========================================================================
    // 10. LỊCH SỬ QUÉT BẰNG INDEXEDDB
    // =========================================================================
    function openHistoryIDB() {
      return new Promise((resolve, reject) => {
        const req = indexedDB.open('PrivacyClipHistoryDB', 2);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('logs')) {
            db.createObjectStore('logs', { keyPath: 'id', autoIncrement: true });
          }
          if (!db.objectStoreNames.contains('blobs')) {
            db.createObjectStore('blobs', { keyPath: 'id', autoIncrement: true });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }


    // ---------- Lưu & mở lại file đã che trong lịch sử (chỉ lưu bản ĐÃ CHE, không lưu file gốc) ----------
    // Mặc định lịch sử CHỈ nằm trong bộ nhớ của tab (không ghi xuống ổ đĩa). Người dùng tự chọn giữ lại thì mới dùng IndexedDB.
    // pclip_wipe_on_close: '1' = không ghi đĩa, '0' = giữ trên máy, chưa có = mặc định không ghi đĩa (nếu máy đang có lịch sử cũ thì hỏi trước)
    const HIST_KEY = 'pclip_wipe_on_close', HIST_RAM_MAX = 300 * 1048576;
    const _hm = { mem: true, ask: 0, logs: [], blobs: new Map(), next: Date.now() };
    const idbDone = tx => new Promise((ok, no) => { tx.oncomplete = () => ok(); tx.onerror = tx.onabort = () => no(tx.error || new Error('IndexedDB')); });
    const idbGet = rq => new Promise((ok, no) => { rq.onsuccess = () => ok(rq.result); rq.onerror = () => no(rq.error); });
    async function histOpen(rows) { const out = []; for (const r of rows) { if (!r.e) { out.push(r); continue; } if (r.user !== currentUser) continue; try { out.push({ ...JSON.parse(new TextDecoder().decode(await histDec(r.e))), id: r.id }); } catch { } } return out; }
    async function histDiskClear() { const db = await openHistoryIDB(); try { const tx = db.transaction(['logs', 'blobs'], 'readwrite'); tx.objectStore('logs').clear(); tx.objectStore('blobs').clear(); await idbDone(tx); } finally { db.close(); } }
    const _histReady = (async () => {
      let v = null; try { v = localStorage.getItem(HIST_KEY); } catch { }
      try {
        if (v === '0') _hm.mem = false;
        else if (v === '1') await histDiskClear();
        else { const db = await openHistoryIDB(); const n = await idbGet(db.transaction('logs', 'readonly').objectStore('logs').count()); db.close(); if (n) { _hm.mem = false; _hm.ask = n; } }
      } catch (err) { console.warn('histReady', err); }
    })();
    window.pwLeaked = async function (pw) {
      try {
        const h = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(pw))), b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
        const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 4000), r = await fetch('https://api.pwnedpasswords.com/range/' + h.slice(0, 5), { signal: ac.signal, headers: { 'Add-Padding': 'true' }, referrerPolicy: 'no-referrer' }); clearTimeout(tm);
        if (!r.ok) return 0; const l = (await r.text()).split('\n').find(x => x.startsWith(h.slice(5))); return l ? +l.split(':')[1] || 0 : 0;
      } catch { return 0; } // không có mạng thì bỏ qua, không chặn người dùng
    };
    // Khi người dùng chọn giữ lịch sử trên máy: mỗi bản ghi và ảnh được mã hóa AES-GCM bằng khóa ngẫu nhiên nằm trong két
    const histB64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), histUn = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
    let _hkP = null; const _hkC = new Map(), hkList = () => vaultHidden.filter(x => x.kind === 'hist-key');
    const hkImport = async v => { if (!_hkC.has(v)) _hkC.set(v, await crypto.subtle.importKey('raw', histUn(v), 'AES-GCM', false, ['encrypt', 'decrypt'])); return _hkC.get(v); };
    async function hkFromDisk() { // thẻ khác có thể vừa tạo khóa
      try { const rec = getUsersDB()[currentUser], l = rec && rec.encVault && currentMasterPassword ? await decryptVaultData(rec.encVault, currentMasterPassword) : []; (l || []).forEach(x => { if (x && x.kind === 'hist-key' && !vaultHidden.some(y => y.value === x.value)) vaultHidden.push(x); }); } catch { }
    }
    function histKey() {
      if (!_hasSubtle() || !currentUser) return Promise.resolve(null);
      if (hkList().length) return hkImport(hkList()[0].value);
      return _hkP = _hkP || (async () => { try { await hkFromDisk(); if (!hkList().length) { vaultHidden.push({ id: 'hk' + _hex(crypto.getRandomValues(new Uint8Array(6))), kind: 'hist-key', value: histB64(crypto.getRandomValues(new Uint8Array(32))) }); await persistVaultToStorage(); } return await hkImport(hkList()[0].value); } finally { _hkP = null; } })();
    }
    async function histEnc(buf) { const k = await histKey(); if (!k) return null; const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv, d: await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, k, buf) }; }
    async function histDec(e) {
      for (const again of [0, 1]) { if (again) await hkFromDisk(); for (const x of hkList()) { try { return await crypto.subtle.decrypt({ name: 'AES-GCM', iv: e.iv }, await hkImport(x.value), e.d); } catch { } } }
      throw new Error('Không mở được bản ghi này');
    }
    const histStore = {
      async addBlobs(list) {
        await _histReady;
        if (_hm.mem) {
          const ids = list.map(b => { const id = _hm.next++; _hm.blobs.set(id, b); return id; });
          let sum = 0; _hm.blobs.forEach(b => sum += b.size); for (const [id, b] of _hm.blobs) { if (sum <= HIST_RAM_MAX) break; _hm.blobs.delete(id); sum -= b.size; } // bỏ file cũ nhất khi quá nhiều
          return ids;
        }
        const rows = await Promise.all(list.map(async b => { const e = await histEnc(await b.arrayBuffer()); return e ? { e, t: b.type } : { blob: b }; }));
        const db = await openHistoryIDB(); try { const tx = db.transaction('blobs', 'readwrite'), st = tx.objectStore('blobs'), rq = rows.map(b => idbGet(st.add(b))); rq.forEach(p => p.catch(() => { })); await idbDone(tx); return await Promise.all(rq); } finally { db.close(); }
      },
      async getBlob(id) { await _histReady; if (_hm.mem) return _hm.blobs.get(id) || null; const db = await openHistoryIDB(); try { const r = await idbGet(db.transaction('blobs', 'readonly').objectStore('blobs').get(id)); return !r ? null : r.e ? new Blob([await histDec(r.e)], { type: r.t }) : r.blob; } finally { db.close(); } },
      async addLog(rec) { await _histReady; if (_hm.mem) { _hm.logs.push({ ...rec, id: _hm.next++ }); return; } const e = await histEnc(new TextEncoder().encode(JSON.stringify(rec))), db = await openHistoryIDB(); try { const tx = db.transaction('logs', 'readwrite'); tx.objectStore('logs').add(e ? { user: rec.user, ts: rec.ts, e } : rec); await idbDone(tx); } finally { db.close(); } },
      async all() { await _histReady; if (_hm.mem) return _hm.logs.slice(); const db = await openHistoryIDB(); let rows; try { rows = await idbGet(db.transaction('logs', 'readonly').objectStore('logs').getAll()); } finally { db.close(); } return histOpen(rows); },
      async del(id, blobIds) { await _histReady; if (_hm.mem) { _hm.logs = _hm.logs.filter(r => r.id !== id); blobIds.forEach(b => _hm.blobs.delete(b)); return; } const db = await openHistoryIDB(); try { const tx = db.transaction(['logs', 'blobs'], 'readwrite'); blobIds.forEach(b => tx.objectStore('blobs').delete(b)); tx.objectStore('logs').delete(id); await idbDone(tx); } finally { db.close(); } },
      ramClear() { _hm.logs = []; _hm.blobs.clear(); },
      async clear() { await _histReady; this.ramClear(); await histDiskClear(); }
    };
    // Đổi nơi lưu và chuyển các bản ghi đang có sang nơi mới
    async function histSetMode(mem) {
      await _histReady;
      if (mem !== _hm.mem) {
        const db = await openHistoryIDB();
        try {
          if (mem) {
            const tx = db.transaction(['logs', 'blobs'], 'readonly'), [logs, blobs] = await Promise.all([idbGet(tx.objectStore('logs').getAll()), idbGet(tx.objectStore('blobs').getAll())]);
            _hm.logs = await histOpen(logs); _hm.blobs = new Map(); for (const b of blobs) { try { _hm.blobs.set(b.id, b.e ? new Blob([await histDec(b.e)], { type: b.t }) : b.blob); } catch { } } _hm.next = Math.max(_hm.next, ...logs.map(r => r.id + 1), ...blobs.map(b => b.id + 1));
          } else {
            const L = [], B = []; for (const r of _hm.logs) { const e = await histEnc(new TextEncoder().encode(JSON.stringify(r))); L.push(e ? { id: r.id, user: r.user, ts: r.ts, e } : r); }
            for (const [id, blob] of _hm.blobs) { const e = await histEnc(await blob.arrayBuffer()); B.push(e ? { id, e, t: blob.type } : { id, blob }); }
            const tx = db.transaction(['logs', 'blobs'], 'readwrite'); L.forEach(r => tx.objectStore('logs').put(r)); B.forEach(r => tx.objectStore('blobs').put(r)); await idbDone(tx);
          }
        } finally { db.close(); }
        _hm.mem = mem; if (mem) await histDiskClear(); else histStore.ramClear();
      }
      _hm.ask = 0; localStorage.setItem(HIST_KEY, mem ? '1' : '0'); histModeUi(); await loadHistoryTable();
    }
    function histModeUi() {
      const c = document.getElementById('privacy-wipe-on-close'); if (c) c.checked = _hm.mem;
      const n = document.getElementById('hist-mode-note'); if (n) n.textContent = _hm.mem ? 'Lịch sử chỉ nằm trong bộ nhớ tạm của tab này: tải lại trang, đóng tab hoặc đăng xuất là mất hẳn.' : 'Lịch sử được giữ trên máy này và mã hóa bằng khóa trong két.';
    }
    // Máy đang có lịch sử lưu từ bản cũ: hỏi một lần, không tự ý xóa
    async function histAskOld() {
      await _histReady; if (!_hm.ask) return;
      if (!document.getElementById('custom-modal').classList.contains('hidden')) { setTimeout(histAskOld, 1500); return; }
      if (!currentUser) return;
      openCustomModal({
        title: 'Lịch sử cũ trên máy này', body: `Trình duyệt đang lưu ${_hm.ask} bản ghi lịch sử kèm ảnh đã che. Từ bản này, lịch sử mặc định tự mất khi đóng tab để không ai dùng chung máy xem được. Bạn muốn làm gì với lịch sử cũ?`,
        confirmText: 'Tự xóa khi đóng tab', cancelText: 'Giữ lại trên máy', onConfirm: () => histSetMode(true), onCancel: () => histSetMode(false)
      });
    }
    window.addEventListener('storage', async ev => { // thẻ khác vừa đổi thiết lập
      if (ev.key !== HIST_KEY || ev.newValue === null) return; await _histReady; const mem = ev.newValue !== '0';
      if (mem !== _hm.mem) histSetMode(mem).catch(() => { });
    });
    async function histSaveFiles(items) {
      const out = [];
      if (!items || !items.length) return out;
      try {
        const mime = it => it.blob.type || (/\.pdf$/i.test(it.name || '') ? 'application/pdf' : 'image/jpeg');
        const got = await histStore.addBlobs(items.map(it => it.blob.type ? it.blob : it.blob.slice(0, it.blob.size, mime(it))));
        items.forEach((it, i) => { const { blob, ...meta } = it; out.push({ ...meta, blobId: got[i], type: mime(it), size: blob.size }); });
      } catch (err) { console.warn('histSaveFiles', err); }
      return out;
    }
    async function histGetBlob(id) { try { return await histStore.getBlob(id); } catch { return null; } }
    async function studioDetailWithFile(action, extra, knownBlob) {
      const d = studioHistoryDetail(action, extra);
      try {
        let blob = knownBlob;
        if (!blob) { const cv = buildFinalComposedCanvas(); blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.92)); }
        if (blob) {
          const base = (d.fileName || 'anh').replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]+/g, '_').trim().slice(0, 60) || 'anh';
          d.outputs = await histSaveFiles([{ blob, name: base + '_da_che.jpg', label: d.fileName || '' }]);
        }
      } catch (err) { console.warn('studioDetailWithFile', err); }
      return d;
    }

const HIST_KINDS = { all: 'Tất cả', image: 'Ảnh', text: 'Văn bản', other: 'Khác' };
    const _hist = { rows: [], filter: 'all', q: '' };
    const SRC_LABEL = { qr: 'Quét QR', face: 'Nhận diện khuôn mặt', ocr: 'OCR văn bản', ai: 'Gemini AI', auto: 'Tự động', sample: 'Đánh dấu sẵn (ảnh mẫu)', manual: 'Khoanh tay' };
    const SHAPE_LABEL = { rect: 'chữ nhật', round: 'bo góc', ellipse: 'elip' };
    const ACTION_LABEL = { scan: 'Quét tự động', jpg: 'Xuất ảnh JPG', zip: 'Xuất gói ZIP', copy: 'Sao chép bản đã che', rewrite: 'Viết lại an toàn', 'batch-redaction': 'Xử lý hàng loạt' };
    const sevBadge = n => `<span class="sev-badge ${SEV[n].c}">${SEV[n].n}</span>`;
    function thumbOf(cv, w = 360) { const t = document.createElement('canvas'); t.width = w; t.height = Math.max(1, Math.round(cv.height * w / cv.width)); t.getContext('2d').drawImage(cv, 0, 0, t.width, t.height); return t.toDataURL('image/jpeg', .62); }
    function guessImageType(regs, m) {
      if (m.variant) return m.pack + ' › ' + m.variant;
      const cats = [...new Set(regs.map(r => r.cat))], has = k => cats.includes(k), faces = regs.filter(r => r.cat === 'face').length;
      if (!regs.length) return 'Ảnh chưa phát hiện vùng nhạy cảm';
      if (has('face') && (has('cccd') || has('dob'))) return 'Giấy tờ tùy thân';
      if (has('bank') || has('cardsec')) return 'Chứng từ / thẻ ngân hàng';
      if (has('order') && (has('address') || has('phone'))) return 'Phiếu giao hàng / đơn hàng';
      if (has('otp')) return 'Ảnh chụp tin nhắn xác thực';
      if (faces >= 2) return 'Ảnh nhóm / gia đình';
      if (faces === 1 && cats.length === 1) return 'Ảnh chân dung';
      if (cats.length === 1 && has('qr')) return 'Ảnh có mã QR';
      return 'Ảnh tài liệu có thông tin cá nhân';
    }
    function guessTextType(n, raw) {
      const t = raw.toLowerCase();
      if (/tường trình|cộng hòa xã hội|hợp đồng|kính gửi|biên bản/.test(t)) return 'Văn bản hành chính / hợp đồng';
      if (/^(từ|from|to|subject|gửi anh|gửi chị)\b/m.test(t)) return 'Email / thư từ';
      if (/tuyển dụng|sơ yếu|lý lịch|\bcv\b|ứng tuyển/.test(t)) return 'Hồ sơ xin việc';
      if (/chuyển khoản|số tài khoản|stk|ngân hàng|sao kê/.test(t)) return 'Giao dịch ngân hàng';
      if (/đơn hàng|vận đơn|giao hàng|ship|người nhận/.test(t)) return 'Đơn hàng & vận chuyển';
      if (/hotline|zalo|liên hệ|giá|bán|ib mình/.test(t)) return 'Bài quảng cáo / rao vặt';
      const lines = raw.split('\n').filter(x => x.trim());
      if (lines.length >= 3 && lines.filter(x => x.length < 110).length >= lines.length * .8) return 'Tin nhắn / hội thoại';
      return n ? 'Văn bản có thông tin cá nhân' : 'Văn bản thông thường';
    }
    function studioHistoryDetail(action, extra) {
      const S = studioState, m = S.meta || {};
      const regions = activeRegs().map((r, i) => { const c = PII_CATALOG[r.cat] || PII_CATALOG.other, k = resolveMask(r); return { n: i + 1, cat: r.cat, name: c.name, sev: c.sev, risk: c.risk, source: r.source || r.type || 'manual', style: k.style, intensity: k.intensity, shape: k.shape, pad: k.pad, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h), sample: r.sample || '' }; });
      let thumb = ''; try { thumb = thumbOf(buildFinalComposedCanvas()); } catch { }
      return { kind: 'image', action, imageType: guessImageType(S.regions, m), origin: m.origin || 'upload', fileName: m.name || '', size: S.sourceCanvas.width + '×' + S.sourceCanvas.height, regions, defaults: { ...S.defaults }, watermark: S.watermark.enabled ? S.watermark.text : '', thumb, ...extra };
    }
    function textHistoryDetail(action) {
      const T = window._lastText || { matches: [], len: 0, mode: 'partial' }, raw = document.getElementById('text-scanner-input').value, out = document.getElementById('text-sanitized-output').value, g = {};
      T.matches.forEach(m => { const x = g[m.cat] = g[m.cat] || { cat: m.cat, count: 0, label: m.label }; x.count++; });
      const entities = Object.values(g).map(x => { const c = PII_CATALOG[x.cat]; return { cat: x.cat, name: c ? c.name : x.label, sev: c ? c.sev : 2, risk: c ? c.risk : 'Thông tin định danh cá nhân cần được che trước khi chia sẻ.', count: x.count }; }).sort((a, b) => b.sev - a.sev);
      const modeSel = document.getElementById('text-mask-mode');
      return { kind: 'text', action, textType: guessTextType(T.matches.length, raw), source: window._textSource || 'Dán trực tiếp', mode: T.mode, modeLabel: modeSel.options[modeSel.selectedIndex]?.text || T.mode, length: raw.length, words: raw.trim().split(/\s+/).length, total: T.matches.length, entities, preview: out.slice(0, 1500) };
    }
    async function addHistoryRecord(moduleName, desc, count, detail) {
      try {
        await histStore.addLog({ user: currentUser || 'guest', time: new Date().toLocaleString('vi-VN'), ts: Date.now(), moduleName, desc, count, detail: detail || null });
        await loadHistoryTable();
      } catch (err) { console.warn('addHistoryRecord', err); }
    }
    function histKind(r) { return r.detail?.kind || (/ảnh|studio/i.test(r.moduleName) ? 'image' : /văn bản/i.test(r.moduleName) ? 'text' : 'other'); }
    function histSub(r) { const d = r.detail; if (!d) return ''; return d.kind === 'image' ? d.imageType : d.kind === 'text' ? d.textType : d.kind === 'game' ? `${d.gameName} • ${d.diffName}` : ''; }
    async function loadHistoryTable() {
      const tbody = document.getElementById('history-table-body'); if (!tbody) return;
      try { _hist.rows = (await histStore.all()).filter(r => r.user === currentUser).reverse(); renderHistoryRows(); } catch { }
    }
    function setHistFilter(k) { _hist.filter = k; renderHistoryRows(); }
    function renderHistoryRows() {
      const tbody = document.getElementById('history-table-body'); if (!tbody) return;
      const cnt = k => _hist.rows.filter(r => k === 'all' || histKind(r) === k).length;
      document.getElementById('hist-filters').innerHTML = Object.entries(HIST_KINDS).map(([k, v]) => `<button data-h-click="h29" data-a="${hA([k])}" class="btn btn-sm ${_hist.filter === k ? 'sel' : ''}">${v} <span class="text-slate-400">${cnt(k)}</span></button>`).join('');
      const q = _hist.q.trim().toLowerCase();
      const rows = _hist.rows.filter(r => (_hist.filter === 'all' || histKind(r) === _hist.filter) && (!q || (r.desc + ' ' + r.moduleName + ' ' + histSub(r)).toLowerCase().includes(q)));
      if (!rows.length) { tbody.innerHTML = '<tr><td colspan="5" class="hint empty">Chưa có gì ở đây. Ảnh đã che trong phiên này sẽ hiện ở đây.</td></tr>'; return; }
      tbody.innerHTML = rows.map(r => { const sub = histSub(r), unit = r.detail?.unit || 'chỗ';
        return `<tr data-h-click="h30" data-a="${hA([r.id])}"><td class="nw">${r.time}</td><td>${escapeHtml(r.moduleName)}</td><td>${sub ? `<b>${escapeHtml(sub)}</b>` : ''}<small>${escapeHtml(r.desc)}</small></td><td class="nw">${r.count} ${unit}</td><td><button data-h-click="h31" data-a="${hA([r.id])}" class="icon-b" aria-label="Xóa">${svgIcon('x')}</button></td></tr>`; }).join('');    }
    const kv = (l, v) => `<div class="p-2.5 rounded-xl bg-white/[0.03] border hairline"><div class="text-[10px] uppercase tracking-wider text-slate-500">${l}</div><div class="text-xs text-slate-100 mt-0.5 break-words">${v}</div></div>`;

    function histFmtSize(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
    function histFilesHTML(outs, legacyNote) {
      const e = escapeHtml;
      if (!outs || !outs.length) return legacyNote ? '<p class="mt-4 text-[11px] text-slate-500 italic">Bản ghi này chưa lưu file đã che nên không thể mở lại (chỉ các lần xử lý mới mới có file).</p>' : '';
      return `<h4 class="mt-5 mb-1 text-sm font-semibold text-white">File đã che (${outs.length})</h4><p class="text-[10px] text-slate-500 mb-2">Chỉ lưu bản đã che trong trình duyệt của bạn — file gốc không được lưu.</p>
        <div class="space-y-2 ${outs.length > 6 ? 'max-h-[26rem] overflow-y-auto pro-scroll pr-1' : ''}">${outs.map((f, i) => {
          const pdf = /pdf/i.test(f.type || ''), cnt = (f.face != null) ? ` • 😀 ${f.face} • ▦ ${f.qr} • 🔤 ${f.pii}` : '';
          return `<div class="p-3 rounded-xl bg-white/[0.03] border hairline flex flex-wrap items-center gap-3"><div class="hist-prev w-16 h-16 shrink-0 rounded-lg border hairline bg-[#07080D] flex items-center justify-center overflow-hidden text-2xl" data-i="${i}">${pdf ? '📕' : '🖼️'}</div><div class="min-w-0 flex-1 text-xs"><div class="text-white font-medium break-all">${e(f.name)}</div><div class="text-slate-400">${f.label && f.label !== f.name ? 'Từ: ' + e(f.label) + ' • ' : ''}${histFmtSize(f.size || 0)}${f.pages > 1 ? ' • ' + f.pages + ' trang' : ''}${cnt}</div>${f.warn ? `<div class="text-amber-300">${e(f.warn)}</div>` : ''}</div><div class="flex gap-2 shrink-0"><button data-h-click="h32" data-a="${hA([i])}" class="px-3 py-1.5 rounded-lg text-xs linear-btn-primary text-white">↗ Mở file</button><button data-h-click="h33" data-a="${hA([i])}" class="px-3 py-1.5 rounded-lg text-xs linear-btn-secondary text-slate-200">Tải</button></div></div>`; }).join('')}</div>`;
    }
    function histBatchHTML(d) {
      const e = escapeHtml, st = MASK_STYLES[d.style], errs = d.errors || [];
      return `<div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">${kv('Phân hệ', 'Xử lý hàng loạt')}${kv('File thành công', `${d.ok}/${d.fileCount}`)}${kv('Tổng số trang', d.pages)}${kv('Kiểu che', st ? st[1] + ' ' + st[0] : e(d.style || '—'))}${kv('Khuôn mặt', d.faces)}${kv('▦ Mã QR', d.qr)}${kv('PII dạng chữ', d.pii)}${kv('EXIF / PDF', 'Đã xóa EXIF • PDF đã flatten')}</div>`
        + histFilesHTML(d.outputs, true)
        + (errs.length ? `<h4 class="mt-5 mb-2 text-sm font-semibold text-rose-300">Các file lỗi (${errs.length})</h4><div class="space-y-1.5">${errs.map(x => `<div class="p-2 rounded-lg text-xs border border-rose-500/25 bg-rose-500/5"><b class="text-white break-all">${e(x.name)}</b>${x.note ? ` — <span class="text-slate-300">${e(x.note)}</span>` : ''}</div>`).join('')}</div>` : '');
    }
    let _hv = null;
    function histCloseViewer() {
      if (!_hv) return; const v = _hv; _hv = null; v.dead = true; v.el.remove();
      v.urls.forEach(u => URL.revokeObjectURL(u)); try { v.pdf && v.pdf.destroy(); } catch { }
    }
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && _hv) { histCloseViewer(); ev.stopImmediatePropagation(); } }, true);
    // Mở file ngay trong ứng dụng (không tải về, không hỏi nơi lưu): ảnh hiện trực tiếp, PDF vẽ bằng pdf.js
    async function histOpenFile(i) {
      const f = _hist.cur && _hist.cur.detail && _hist.cur.detail.outputs && _hist.cur.detail.outputs[i]; if (!f) return;
      histCloseViewer();
      const el = document.createElement('div'); el.className = 'fixed inset-0 z-[300] bg-black/90 backdrop-blur-sm flex flex-col';
      el.innerHTML = `<div class="flex items-center justify-between gap-3 px-4 py-2.5 border-b hairline bg-[#0B0D14]"><div class="text-xs text-white font-medium break-all">${escapeHtml(f.name)}</div><div class="flex gap-2 shrink-0"><button data-act="dl" class="px-3 py-1.5 rounded-lg text-xs linear-btn-secondary text-slate-200">Tải</button><button data-act="x" class="px-3 py-1.5 rounded-lg text-xs linear-btn-secondary text-slate-200">Đóng</button></div></div><div class="hv-body flex-1 overflow-auto pro-scroll p-3 md:p-6 text-center text-xs text-slate-400">Đang mở…</div>`;
      document.body.appendChild(el);
      const st = _hv = { el, urls: [], dead: false, pdf: null }, body = el.querySelector('.hv-body');
      el.addEventListener('click', ev => { const a = ev.target.closest('[data-act]'); if (a) { if (a.dataset.act === 'x') histCloseViewer(); else histDownloadFile(i); } else if (ev.target === body) histCloseViewer(); });
      const blob = await histGetBlob(f.blobId); if (st.dead) return;
      if (!blob) { body.textContent = 'Không tìm thấy file này (có thể đã bị xóa).'; return; }
      if (/pdf/i.test(f.type || '')) {
        try {
          const pdf = await pdfjsLib.getDocument({ isEvalSupported: false, data: await blob.arrayBuffer() }).promise; if (st.dead) { pdf.destroy(); return; }
          st.pdf = pdf; body.innerHTML = ''; body.className += ' space-y-4';
          const w = Math.max(280, Math.min(body.clientWidth - 24, 900)), dpr = Math.min(2, window.devicePixelRatio || 1);
          for (let n = 1; n <= pdf.numPages; n++) {
            if (st.dead) return;
            const pg = await pdf.getPage(n), v0 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: (w / v0.width) * dpr });
            const cv = document.createElement('canvas'); cv.width = Math.round(vp.width); cv.height = Math.round(vp.height); cv.style.width = w + 'px'; cv.style.maxWidth = '100%'; cv.className = 'mx-auto rounded-lg bg-white shadow-lg';
            body.appendChild(cv); await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
          }
        } catch (err) { console.warn(err); if (!st.dead) body.textContent = 'Không hiển thị được PDF này. Hãy bấm “Tải” để mở bằng ứng dụng khác.'; }
      } else {
        const u = URL.createObjectURL(blob); st.urls.push(u);
        body.innerHTML = `<img src="${u}" class="max-w-full mx-auto rounded-lg shadow-lg" alt="">`;
      }
    }
    async function histDownloadFile(i) {
      const f = _hist.cur && _hist.cur.detail && _hist.cur.detail.outputs && _hist.cur.detail.outputs[i]; if (!f) return;
      const blob = await histGetBlob(f.blobId);
      if (!blob) { showToast('Không tìm thấy file này (có thể đã bị xóa).', 'error'); return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = f.name; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    }
    function histFillPreviews() {
      const box = document.getElementById('hist-modal-body'), outs = (_hist.cur && _hist.cur.detail && _hist.cur.detail.outputs) || [];
      const load = async el => {
        if (el.dataset.done) return; el.dataset.done = '1';
        const f = outs[+el.dataset.i]; if (!f || /pdf/i.test(f.type || '')) return;
        const b = await histGetBlob(f.blobId); if (!b || !_hist.cur) return;
        const u = URL.createObjectURL(b); (_hist.urls = _hist.urls || []).push(u);
        el.innerHTML = `<img src="${u}" class="w-full h-full object-cover" alt="">`;
      };
      const els = [...box.querySelectorAll('.hist-prev')];
      if (!('IntersectionObserver' in window)) { els.slice(0, 12).forEach(load); return; }
      const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { io.unobserve(en.target); load(en.target); } }), { rootMargin: '100px' });
      els.forEach(el => io.observe(el)); _hist.io = io;
    }
    function histDetailHTML(r) {
      const d = r.detail, e = escapeHtml;
      const head = `<div class="flex items-start justify-between gap-3"><div><div class="text-[11px] text-slate-400 font-mono">${r.time}</div><h3 class="text-base font-semibold text-white">${e(r.moduleName)} — ${e(r.desc)}</h3></div><button data-h-click="h34" class="px-2.5 py-1 rounded-lg linear-btn-secondary text-slate-200 text-xs">Đóng</button></div>`;
      if (!d) return head + '<p class="text-xs text-slate-400 mt-4">Bản ghi này được lưu từ phiên bản cũ nên không có chi tiết. Các bản ghi mới lưu đầy đủ kiểu ảnh/văn bản, cấu hình và từng vùng che.</p>';
      let b = '';
      if (d.kind === 'image' && d.action === 'batch-redaction') {
        b = histBatchHTML(d);
      } else if (d.kind === 'image') {
        const regs = d.regions || [], df = d.defaults || {};
        b = `<div class="grid md:grid-cols-[300px_1fr] gap-4 mt-4"><div>${d.thumb ? `<img src="${d.thumb}" ${(d.outputs && d.outputs.length) ? 'data-h-click="h35" title="Bấm để mở file đã che" style="cursor:zoom-in" ' : ''}class="w-full rounded-xl border hairline" alt="">` : ''}<p class="text-[10px] text-slate-500 mt-1">${(d.outputs && d.outputs.length) ? 'Bấm vào ảnh để mở file đã che — ảnh gốc không được lưu.' : 'Ảnh thu nhỏ của bản đã che — ảnh gốc không được lưu.'}</p></div>
          <div class="grid grid-cols-2 gap-2">${kv('Kiểu ảnh', e(d.imageType || '—'))}${kv('Nguồn ảnh', (d.origin === 'sample' ? 'Ảnh mẫu: ' : 'Tải lên: ') + e(d.fileName || '—'))}${kv('Kích thước', d.size)}${kv('Hành động', ACTION_LABEL[d.action] || d.action)}${kv('Số vùng đã che', regs.length)}${kv('Chế độ quét', d.mode ? d.mode.toUpperCase() : '—')}${kv('Kiểu che mặc định', df.style && MASK_STYLES[df.style] ? `${MASK_STYLES[df.style][1]} ${MASK_STYLES[df.style][0]} • ${df.intensity}%` : '—')}${kv('Watermark / EXIF', (d.watermark ? e(d.watermark) : 'Không watermark') + (d.exif ? ' • Đã xoá EXIF/GPS' : ''))}</div></div>
          ${histFilesHTML(d.outputs, true)}<h4 class="mt-5 mb-2 text-sm font-semibold text-white">Từng vùng đã che (${regs.length})</h4><div class="space-y-2">${regs.map(g => { const c = PII_CATALOG[g.cat] || PII_CATALOG.other, st = MASK_STYLES[g.style];
            return `<div class="p-3 rounded-xl bg-white/[0.03] border hairline"><div class="flex flex-wrap items-center gap-2 text-xs"><span class="font-mono text-indigo-300">#${g.n}</span><b class="text-white">${c.icon} ${e(g.name)}</b>${sevBadge(g.sev)}<span class="style-chip">${st ? st[1] + ' ' + st[0] : g.style} · ${g.intensity}% · ${SHAPE_LABEL[g.shape] || g.shape} · phủ ${g.pad}px</span><span class="text-slate-500">${SRC_LABEL[g.source] || g.source} • (${g.x},${g.y}) ${g.w}×${g.h}</span>${g.sample ? `<span class="font-mono text-slate-500">${e(g.sample)}</span>` : ''}</div><p class="text-[11px] text-slate-400 mt-1.5 leading-relaxed"><b class="text-amber-300">Rủi ro:</b> ${e(g.risk)}</p></div>`; }).join('') || '<p class="text-xs text-slate-500 italic">Không có vùng nào.</p>'}</div>`;
      } else if (d.kind === 'text') {
        b = `<div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">${kv('Kiểu văn bản', e(d.textType))}${kv('Nguồn', e(d.source))}${kv('Độ dài', `${d.length} ký tự • ${d.words} từ`)}${kv('Kiểu che', e(d.modeLabel || d.mode))}${kv('Hành động', ACTION_LABEL[d.action] || d.action)}${kv('Mục nhạy cảm', d.total)}</div>
          <h4 class="mt-5 mb-2 text-sm font-semibold text-white">Loại thông tin phát hiện</h4><div class="space-y-2">${(d.entities || []).map(x => `<div class="p-3 rounded-xl bg-white/[0.03] border hairline"><div class="flex flex-wrap items-center gap-2 text-xs"><b class="text-white">${e(x.name)}</b>${sevBadge(x.sev)}<span class="text-slate-400">× ${x.count}</span></div><p class="text-[11px] text-slate-400 mt-1.5 leading-relaxed"><b class="text-amber-300">Rủi ro:</b> ${e(x.risk)}</p></div>`).join('') || '<p class="text-xs text-emerald-400">Văn bản sạch.</p>'}</div>
          <h4 class="mt-5 mb-2 text-sm font-semibold text-white">Bản văn bản đã che (xem trước)</h4><pre class="text-xs text-slate-200 bg-[#07080D] border hairline rounded-xl p-3 whitespace-pre-wrap max-h-64 overflow-y-auto pro-scroll">${e(d.preview)}</pre>`;
      } else if (d.kind === 'game') {
        b = `<div class="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">${kv('Trò chơi', e(d.gameName))}${kv('Độ khó', e(d.diffName))}${kv('Điểm', `<b class="text-amber-300">${d.score}</b>${d.newRecord ? ' 🏆 Kỷ lục mới' : ''}`)}${kv('Hạng trong top 10', d.rankPos ? '#' + d.rankPos : '—')}${kv('Chính xác', `${d.acc}% (${d.correct}/${d.total})`)}${kv('Combo cao nhất', 'x' + d.maxCombo)}${kv('Phản xạ nhanh nhất', d.fastest ? (d.fastest / 1000).toFixed(2) + 's' : '—')}${kv('Thời gian', d.time + 's • ' + (d.reason === 'lives' ? 'Hết mạng' : 'Hoàn thành'))}</div>
          ${d.unlocked && d.unlocked.length ? `<p class="mt-3 text-xs text-amber-300">Thành tích mở khoá: ${d.unlocked.map(e).join(', ')}</p>` : ''}
          <h4 class="mt-5 mb-2 text-sm font-semibold text-white">Diễn biến ván chơi</h4><div class="space-y-1.5 max-h-80 overflow-y-auto pro-scroll pr-1">${(d.answers || []).map((a, i) => `<div class="p-2 rounded-lg text-xs border ${a.ok ? 'border-emerald-500/25 bg-emerald-500/5' : 'border-rose-500/25 bg-rose-500/5'}"><span class="font-mono text-slate-400">#${i + 1}</span> ${a.ok ? '✅' : '❌'} <b class="text-white">${e(a.q)}</b> <span class="text-slate-500">${a.ms ? (a.ms / 1000).toFixed(2) + 's' : ''}</span><div class="text-[11px] text-slate-400 mt-0.5">${e(a.why || '')}</div></div>`).join('')}</div>`;
      }
      return head + b;
    }
    function openHistoryDetail(id) { const r = _hist.rows.find(x => x.id === id); if (!r) return; closeHistoryDetail(); _hist.cur = r; document.getElementById('hist-modal-body').innerHTML = histDetailHTML(r); document.getElementById('hist-modal').classList.remove('hidden'); histFillPreviews(); }
    function closeHistoryDetail() { histCloseViewer(); document.getElementById('hist-modal').classList.add('hidden'); if (_hist.io) { _hist.io.disconnect(); _hist.io = null; } (_hist.urls || []).forEach(u => URL.revokeObjectURL(u)); _hist.urls = []; _hist.cur = null; }
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeHistoryDetail(); });
    function exportHistoryJSON() {
      const data = _hist.rows.map(r => { const c = { ...r }; if (c.detail) { c.detail = { ...c.detail }; delete c.detail.thumb; } return c; });
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); a.download = `privacy-clip-history-${Date.now()}.json`; a.click();
    }

    async function deleteHistoryItem(id) {
      const rec = _hist.rows.find(x => x.id === id);
      await histStore.del(id, ((rec && rec.detail && rec.detail.outputs) || []).map(f => f.blobId)); await loadHistoryTable();
    }

    async function clearHistoryDB(silent = false) {
      await histStore.clear(); _hm.ask = 0; await loadHistoryTable();
      if (!silent) showToast('Đã xóa sạch nhật ký lịch sử.', 'info');
    }

    // =========================================================================
    // 11. MINI-GAME LUYỆN MẮT NHẬN DIỆN PII (3 MÀN CHƠI CANVAS)
    // =========================================================================
const gE = id => document.getElementById(id);
    const gShuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    // =========================================================================
    // 12. CÀI ĐẶT, ĐỔI MẬT KHẨU & SAO LƯU MÃ HÓA (.PCLIP)
    // =========================================================================
    // Tương thích ngược: khóa Gemini giờ được quản lý trong thẻ "Khóa AI (BYOK)" và lưu trong Vault mã hóa.
    function saveGeminiApiKey() { return saveAiKey('gemini'); }

    async function changeMasterPassword() {
      const oldPw = document.getElementById('settings-old-pass').value;
      const newPw = document.getElementById('settings-new-pass').value;
      if (oldPw !== currentMasterPassword) {
        showToast('Mật khẩu hiện tại không chính xác.', 'error');
        return;
      }
      if (newPw.length < 8 || pwChecks(newPw).filter(c => c[0]).length < 3) {
        showToast('Mật khẩu mới cần tối thiểu 8 ký tự và ít nhất 3 trong 4 nhóm (hoa/thường, số, ký tự đặc biệt).', 'warn');
        return;
      }
      const db = getUsersDB();
      db[currentUser].passHash = await passHashOf(newPw, currentUser);
      db[currentUser].encVault = await encryptVaultData(buildVaultPayload(), newPw);
      saveUsersDB(db);
      currentMasterPassword = newPw;
      document.getElementById('settings-old-pass').value = '';
      document.getElementById('settings-new-pass').value = '';
      showToast('Đã đổi mật khẩu và mã hóa lại toàn bộ PII Vault!', 'success');
    }

    async function exportEncryptedBackup() {
      if (!currentUser) return;
      const db = getUsersDB();
      const backupPayload = {
        format: 'PRIVACY_CLIP_PRO_BACKUP_V2',
        exportedAt: new Date().toISOString(),
        userRecord: db[currentUser]
      };
      const blob = new Blob([JSON.stringify(backupPayload, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `PrivacyClip_${currentUser}_${Date.now()}.pclip`;
      a.click();
      showToast('Đã xuất tệp sao lưu mã hóa (.pclip) thành công!', 'success');
    }

    async function importEncryptedBackup(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        if (parsed.format !== 'PRIVACY_CLIP_PRO_BACKUP_V2' || !parsed.userRecord) {
          throw new Error('Định dạng tệp .pclip không hợp lệ');
        }
        const db = getUsersDB();
        db[parsed.userRecord.username] = parsed.userRecord;
        saveUsersDB(db);
        showToast(`Đã khôi phục tài khoản "${parsed.userRecord.username}"! Hãy đăng nhập lại.`, 'success');
      } catch (err) {
        showToast('Lỗi khôi phục: ' + err.message, 'error');
      }
    }

        // =========================================================================
    // 13. STREAK, ĐIỂM DANH & NHIỆM VỤ HẰNG NGÀY
    // =========================================================================
    // Quy tắc: một ngày được tính vào streak khi hoàn thành ĐỦ 3 nhiệm vụ
    // (Điểm danh + Quét 1 ảnh + Quét 1 văn bản). Lỡ ngày => Băng giá tự cứu chuỗi.
    const QUESTS = [
      { id: 'checkin', xp: 10, icon: '📅', title: 'Điểm danh hằng ngày', desc: 'Bấm điểm danh để bắt đầu ngày mới' },
      { id: 'image',   xp: 20, icon: '🖼️', title: 'Quét 1 ảnh', desc: 'Chạy một bộ quét tự động bất kỳ trong Studio Che Ảnh', tab: 'studio', cta: 'Mở Studio →' },
      { id: 'text',    xp: 20, icon: '📝', title: 'Quét 1 văn bản', desc: 'Dán hoặc nạp từ 10 ký tự trở lên ở tab Quét Văn bản', tab: 'text', cta: 'Mở bộ quét →' }
    ];
    const DAILY_BONUS_XP = 30;
    const MAX_FREEZE = 3;
    const LEVEL_XP = 150;
    const LEVEL_NAMES = ['Tân binh', 'Người gác cổng', 'Hiệp sĩ riêng tư', 'Thợ săn PII', 'Chiến binh Ẩn danh', 'Đại sư Bảo mật', 'Huyền thoại'];
    const MILESTONES = [
      { d: 3,   xp: 30,   freeze: 0, name: 'Tia lửa' },
      { d: 7,   xp: 70,   freeze: 1, name: 'Ngọn lửa tuần' },
      { d: 14,  xp: 140,  freeze: 1, name: 'Lửa bền bỉ' },
      { d: 30,  xp: 300,  freeze: 1, name: 'Rực cháy' },
      { d: 60,  xp: 600,  freeze: 1, name: 'Bất diệt' },
      { d: 100, xp: 1000, freeze: 2, name: 'Huyền thoại' }
    ];
    let streakRenderedDay = null;
    let streakTimerStarted = false;
    let textQuestTimer = null;

    function dateKey(d) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }
    function todayKey() { return dateKey(new Date()); }
    function keyToDate(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); }
    function shiftKey(k, n) { const d = keyToDate(k); d.setDate(d.getDate() + n); return dateKey(d); }
    function diffDays(a, b) {
      const [ay, am, ad] = a.split('-').map(Number), [by, bm, bd] = b.split('-').map(Number);
      return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
    }
    function emptyDay() { return { q: { checkin: false, image: false, text: false }, done: false }; }
    function fullDay() { return { q: { checkin: true, image: true, text: true }, done: true }; }

    // Dữ liệu mẫu hấp dẫn cho tài khoản Demo (đang có chuỗi 6 ngày, hoàn thành hôm nay là chạm mốc 7)
    function seedDemoStreak() {
      const t = todayKey();
      const days = {};
      for (let i = 1; i <= 6; i++) days[shiftKey(t, -i)] = fullDay();
      days[shiftKey(t, -7)] = Object.assign(emptyDay(), { frozen: true });
      [8, 9, 10, 13, 14, 15, 16].forEach(i => { days[shiftKey(t, -i)] = fullDay(); });
      days[shiftKey(t, -12)] = { q: { checkin: true, image: true, text: false }, done: false };
      return { current: 6, best: 9, lastCompleted: shiftKey(t, -1), freezes: 1, xp: 480, days, claimed: [3], notice: null };
    }

    function loadStreak() {
      if (!currentUser) return null;
      const db = getUsersDB();
      const rec = db[currentUser];
      if (!rec) return null;
      let dirty = false;
      let s = rec.streakV3;
      if (currentUser === 'demo' && (!s || !s.lastCompleted || diffDays(s.lastCompleted, todayKey()) > 1)) {
        s = rec.streakV3 = seedDemoStreak();
        dirty = true;
      }
      if (!s) {
        s = rec.streakV3 = { current: 0, best: 0, lastCompleted: null, freezes: 0, xp: 0, days: {}, claimed: [], notice: null };
        dirty = true;
      }
      return { db, rec, s, dirty };
    }

    // Xử lý ngày bị bỏ lỡ: dùng Băng giá hoặc reset chuỗi
    function reconcileStreak(s) {
      const today = todayKey();
      let changed = false;
      if (s.current > 0 && s.lastCompleted) {
        const gap = diffDays(s.lastCompleted, today);
        if (gap > 1) {
          const missed = gap - 1;
          if (s.freezes >= missed) {
            s.freezes -= missed;
            for (let i = 1; i <= missed; i++) {
              const k = shiftKey(s.lastCompleted, i);
              s.days[k] = Object.assign(s.days[k] || emptyDay(), { frozen: true });
            }
            s.lastCompleted = shiftKey(today, -1);
            s.notice = { type: 'freeze', n: missed, streak: s.current };
          } else {
            s.notice = { type: 'lost', from: s.current };
            s.current = 0;
            s.claimed = [];
          }
          changed = true;
        }
      }
      if (!s.days[today]) { s.days[today] = emptyDay(); changed = true; }
      return changed;
    }

    function commitStreak(c) {
      c.rec.stats = c.rec.stats || { streak: 0, scans: 0, masked: 0 };
      c.rec.stats.streak = c.s.current;
      saveUsersDB(c.db);
    }

    function streakCtx() {
      const c = loadStreak();
      if (!c) return null;
      if (reconcileStreak(c.s)) c.dirty = true;
      if (c.dirty) { commitStreak(c); c.dirty = false; }
      return c;
    }
    function getStreakData() { const c = loadStreak(); return c ? c.s : null; }

    function levelInfo(xp) {
      const lvl = Math.floor(xp / LEVEL_XP) + 1;
      return { lvl, name: LEVEL_NAMES[Math.min(lvl - 1, LEVEL_NAMES.length - 1)], into: xp % LEVEL_XP };
    }

    function initStreakForUser() {
      const c = streakCtx();
      if (!c) return;
      streakRenderedDay = todayKey();
      showStreakNotice(c);
      if (!streakTimerStarted) { streakTimerStarted = true; setInterval(tickStreak, 1000); }
    }

    function showStreakNotice(c) { return;
      const n = c.s.notice;
      if (!n) return;
      c.s.notice = null;
      commitStreak(c);
      if (n.type === 'freeze') {
        showToast(`❄️ Băng giá đã cứu streak ${n.streak} ngày của bạn (dùng ${n.n} Băng giá). Hôm nay hãy quay lại đúng nhịp nhé!`, 'info');
      } else if (n.type === 'lost' && n.from >= 2) {
        setTimeout(() => openCustomModal({
          title: 'Streak đã bị gián đoạn',
          body: `Chuỗi ${n.from} ngày của bạn đã dừng lại vì bỏ lỡ nhiệm vụ. Đừng lo — hôm nay là ngày hoàn hảo để bắt đầu lại, và kỷ lục của bạn vẫn được giữ nguyên.`,
          confirmText: 'Bắt đầu lại ngay',
          onConfirm: () => switchAppTab('overview')
        }), 600);
      }
    }

    function tickStreak() {
      if (!currentUser) return;
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      let ms = Math.max(0, midnight - now);
      const hh = String(Math.floor(ms / 3600000)).padStart(2, '0');
      const mm = String(Math.floor(ms % 3600000 / 60000)).padStart(2, '0');
      const ss = String(Math.floor(ms % 60000 / 1000)).padStart(2, '0');
      const el = document.getElementById('streak-countdown');
      if (el) {
        el.textContent = `${hh}:${mm}:${ss}`;
        el.className = 'font-mono text-lg ' + (ms < 3 * 3600000 ? 'text-rose-300' : 'text-amber-300');
      }
      if (streakRenderedDay && streakRenderedDay !== todayKey()) {
        streakRenderedDay = todayKey();
        const c = streakCtx();
        if (c) { showStreakNotice(c); renderStreakHub(); }
      }
    }

    function doCheckin() { completeQuest('checkin'); }

    function completeQuest(id) { return; /* v8: bỏ phần điểm danh, dữ liệu cũ vẫn giữ nguyên */
      const c = streakCtx();
      if (!c) return false;
      const s = c.s;
      const today = todayKey();
      const day = s.days[today];
      if (day.q[id]) return false;
      const quest = QUESTS.find(q => q.id === id);
      day.q[id] = true;
      s.xp += quest.xp;

      const allDone = QUESTS.every(q => day.q[q.id]);
      let reachedMilestones = [];
      if (allDone && !day.done) {
        day.done = true;
        s.current += 1;
        s.lastCompleted = today;
        s.best = Math.max(s.best, s.current);
        s.xp += DAILY_BONUS_XP;
        MILESTONES.forEach(m => {
          if (s.current >= m.d && !s.claimed.includes(m.d)) {
            s.claimed.push(m.d);
            s.xp += m.xp;
            s.freezes = Math.min(MAX_FREEZE, s.freezes + m.freeze);
            reachedMilestones.push(m);
          }
        });
      }
      commitStreak(c);
      renderStreakHub();

      if (allDone) {
        burstConfetti(1);
        setTimeout(() => showToast(`Streak ${s.current} ngày! Thưởng hoàn thành ngày: +${DAILY_BONUS_XP} XP`, 'success'), 500);
        if (reachedMilestones.length) {
          const m = reachedMilestones[reachedMilestones.length - 1];
          setTimeout(() => {
            burstConfetti(1.6);
            openCustomModal({
              title: `Cột mốc ${m.d} ngày — ${m.name}!`,
              body: `Bạn đã duy trì streak ${s.current} ngày liên tiếp. Phần thưởng đã được cộng vào tài khoản.`,
              extraHtml: `<div class="p-3 rounded-xl bg-orange-500/10 border border-orange-400/30 text-center text-sm text-orange-200 font-semibold">+${m.xp} XP${m.freeze ? ` &nbsp;•&nbsp; +${m.freeze} ❄️ Băng giá` : ''}</div>`,
              confirmText: 'Tuyệt vời!'
            });
          }, 1100);
        }
      }
      return true;
    }

    function scheduleTextQuest(raw) {
      if (!currentUser || raw.trim().length < 10) return;
      clearTimeout(textQuestTimer);
      textQuestTimer = setTimeout(() => completeQuest('text'), 1400);
    }

    function questHintHtml(done, text, xp) {
      return done ? '' : `<span>Nhiệm vụ hôm nay:</span> <span class="text-slate-200">${text}</span> <span class="xp-chip">+${xp} XP</span>`;
    }

    function renderStreakHub() { return;
      const c = loadStreak();
      if (!c) return;
      const s = c.s;
      const today = todayKey();
      const day = s.days[today] || emptyDay();
      const doneCount = QUESTS.filter(q => day.q[q.id]).length;
      const lit = !!day.done;
      const risk = !lit && s.current > 0;
      const $ = (id) => document.getElementById(id);

      if ($('stat-streak')) $('stat-streak').textContent = s.current;
      if (!$('streak-big')) return;

      $('flame-wrap').className = 'flame-wrap ' + (lit ? 'flame-lit' : risk ? 'flame-risk' : 'flame-cold');
      $('streak-big').textContent = s.current;
      const status = $('streak-status');
      if (lit) { status.textContent = 'Hôm nay đã hoàn thành! Hẹn gặp bạn ngày mai.'; status.className = 'text-xs mt-1.5 text-emerald-400 min-h-[1rem]'; }
      else if (risk) { status.textContent = `Chuỗi ${s.current} ngày sẽ mất nếu chưa xong trước 24 giờ hôm nay.`; status.className = 'text-xs mt-1.5 text-amber-300 min-h-[1rem]'; }
      else { status.textContent = 'Bắt đầu chuỗi mới — hoàn thành 3 nhiệm vụ hôm nay!'; status.className = 'text-xs mt-1.5 text-slate-400 min-h-[1rem]'; }

      $('streak-best').textContent = s.best;
      $('streak-freeze').textContent = s.freezes;
      const lv = levelInfo(s.xp);
      $('streak-level').textContent = 'Lv.' + lv.lvl;
      $('streak-level-name').textContent = lv.name;
      $('streak-xp').textContent = s.xp;
      $('streak-xp-next').textContent = `${lv.into}/${LEVEL_XP}`;
      $('streak-xp-bar').style.width = Math.round(lv.into / LEVEL_XP * 100) + '%';

      $('quest-count').textContent = `${doneCount}/3`;
      $('quest-progress-bar').style.width = Math.round(doneCount / 3 * 100) + '%';
      $('quest-title').textContent = lit
        ? `Tuyệt vời! Bạn đã giữ lửa ngày thứ ${s.current} 🔥`
        : doneCount === 0 ? 'Hoàn thành 3 nhiệm vụ để giữ lửa' : `Còn ${3 - doneCount} nhiệm vụ nữa là giữ được lửa hôm nay`;

      $('quest-list').innerHTML = QUESTS.map(q => {
        const done = !!day.q[q.id];
        let action;
        if (done) action = '<span class="text-emerald-400 text-xs font-semibold whitespace-nowrap">✓ Hoàn thành</span>';
        else if (q.id === 'checkin') action = '<button data-h-click="h44" class="quest-btn linear-btn-primary btn-shine pulse-ring">Điểm danh</button>';
        else action = `<button data-h-click="h45" data-a="${hA([q.tab])}" class="quest-btn linear-btn-secondary">${q.cta}</button>`;
        return `<div class="quest-row ${done ? 'done' : ''}">
          <div class="quest-ico">${done ? '✓' : q.icon}</div>
          <div class="flex-1 min-w-0"><p class="text-sm font-medium text-white">${q.title}</p><p class="text-xs text-slate-400">${q.desc}</p></div>
          <span class="xp-chip hidden sm:inline">+${q.xp} XP</span>${action}
        </div>`;
      }).join('') + `<div class="quest-row bonus ${lit ? 'done' : ''}">
          <div class="quest-ico">🎁</div>
          <div class="flex-1 min-w-0"><p class="text-sm font-medium text-white">Thưởng hoàn thành ngày</p><p class="text-xs text-slate-400">Đủ 3 nhiệm vụ: +1 ngày streak và +${DAILY_BONUS_XP} XP</p></div>
          ${lit ? '<span class="text-orange-300 text-xs font-semibold whitespace-nowrap">✓ Đã nhận</span>' : `<span class="xp-chip">+${DAILY_BONUS_XP} XP</span>`}
        </div>`;

      // Dải tuần (Thứ 2 → Chủ nhật)
      const dowIdx = (keyToDate(today).getDay() + 6) % 7;
      const weekStart = shiftKey(today, -dowIdx);
      const dowNames = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
      $('week-strip').innerHTML = dowNames.map((n, i) => {
        const k = shiftKey(weekStart, i);
        const d = s.days[k];
        const cnt = d ? QUESTS.filter(q => d.q[q.id]).length : 0;
        let cls = '', inner = '';
        if (k > today) { inner = ''; }
        else if (d && d.done) { cls = 'done'; inner = '🔥'; }
        else if (d && d.frozen) { cls = 'frozen'; inner = '❄️'; }
        else if (cnt > 0) { cls = 'part'; inner = cnt + '/3'; }
        if (k === today) cls += ' today';
        return `<div class="week-cell"><div class="week-dot ${cls}">${inner}</div><span>${n}</span></div>`;
      }).join('');

      // Heatmap 5 tuần
      $('hm-head').innerHTML = dowNames.map(n => `<div class="hm-label">${n}</div>`).join('');
      const hmStart = shiftKey(today, -(dowIdx + 28));
      let hm = '';
      for (let i = 0; i < 35; i++) {
        const k = shiftKey(hmStart, i);
        const d = s.days[k];
        const cnt = d ? QUESTS.filter(q => d.q[q.id]).length : 0;
        let cls = '', ico = '';
        if (k > today) cls = 'future';
        else if (d && d.done) cls = 'done';
        else if (d && d.frozen) { cls = 'frozen'; ico = '❄'; }
        else if (cnt > 0) cls = 'part';
        if (k === today) cls += ' today';
        const [yy, mm, dd] = k.split('-');
        hm += `<div class="hm-cell ${cls}" title="${dd}/${mm}/${yy} • ${d && d.frozen ? 'Băng giá bảo vệ' : cnt + '/3 nhiệm vụ'}">${ico}</div>`;
      }
      $('streak-heatmap').innerHTML = hm;

      // Cột mốc
      const nextMs = MILESTONES.find(m => s.current < m.d);
      $('milestone-list').innerHTML = MILESTONES.map(m => {
        const reached = s.current >= m.d;
        const isNext = nextMs && nextMs.d === m.d;
        const reward = `+${m.xp} XP${m.freeze ? ` • +${m.freeze} ❄️` : ''}`;
        const pct = isNext ? Math.round(s.current / m.d * 100) : 0;
        return `<div class="ms-row ${reached ? 'reached' : isNext ? 'next' : ''}">
          <div class="ms-badge">${reached ? '✓' : m.d}</div>
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-2"><p class="text-sm font-medium text-white truncate">${m.d} ngày • ${m.name}</p><span class="xp-chip">${reward}</span></div>
            ${isNext ? `<div class="flex items-center gap-2 mt-1.5"><div class="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden"><div class="xp-bar h-full" style="width:${pct}%"></div></div><span class="text-[11px] text-slate-400 font-mono whitespace-nowrap">còn ${m.d - s.current} ngày</span></div>` : ''}
          </div>
        </div>`;
      }).join('');

      // Header pill
      const pill = $('header-streak-pill');
      if (pill) {
        pill.className = 'streak-pill ' + (lit ? 'done' : risk ? 'risk' : '');
        $('hdr-streak-num').textContent = s.current;
        $('hdr-streak-q').textContent = lit ? '✓' : `${doneCount}/3`;
      }

      // Gợi ý nhiệm vụ trong Studio / Quét văn bản
      const hintImg = $('quest-hint-studio'), hintTxt = $('quest-hint-text');
      if (hintImg) { hintImg.innerHTML = questHintHtml(day.q.image, 'Chạy một bộ quét tự động trên ảnh để nhận thưởng và giữ streak.', 20); hintImg.classList.toggle('hidden', !!day.q.image); }
      if (hintTxt) { hintTxt.innerHTML = questHintHtml(day.q.text, 'Dán hoặc nạp một đoạn văn bản (từ 10 ký tự) để được tính là đã quét.', 20); hintTxt.classList.toggle('hidden', !!day.q.text); }
    }

    // =========================================================================
    // 14. PHÁO GIẤY ĂN MỪNG
    // =========================================================================
    let confettiParts = [], confettiRunning = false;
    function burstConfetti(power = 1) {
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const cv = document.getElementById('confetti-canvas');
      if (!cv) return;
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
      const colors = ['#818CF8', '#C084FC', '#F472B6', '#FBBF24', '#34D399', '#67E8F9', '#FB923C'];
      const n = Math.round(130 * power);
      for (let i = 0; i < n; i++) {
        confettiParts.push({
          x: cv.width / 2 + (Math.random() - 0.5) * 240, y: cv.height * 0.42,
          vx: (Math.random() - 0.5) * 17, vy: -Math.random() * 15 - 4, g: 0.36,
          w: Math.random() * 7 + 4, h: Math.random() * 4 + 3, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
          color: colors[Math.floor(Math.random() * colors.length)], round: Math.random() < 0.35
        });
      }
      if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(confettiFrame); }
    }
    function confettiFrame() {
      const cv = document.getElementById('confetti-canvas');
      const ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, cv.width, cv.height);
      confettiParts = confettiParts.filter(p => p.y < cv.height + 30);
      confettiParts.forEach(p => {
        p.vy += p.g; p.vx *= 0.992; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.h, 0, 6.283); ctx.fill(); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (confettiParts.length) requestAnimationFrame(confettiFrame);
      else { confettiRunning = false; ctx.clearRect(0, 0, cv.width, cv.height); }
    }

    window.addEventListener('DOMContentLoaded', () => {
      initStudioInteractions();
      initStudioPanel();
      initAuthUI();
      requestAnimationFrame(renderStudioFrame);
    });
  
    // =====================================================================
    // PRIVACY CLIP PRO EDITION v7 — AI SAFE RELAY / INSTANT IMAGE INTAKE
    // / LOCAL PRIVACY CENTER. New code intentionally lives at script tail.
    // =====================================================================
    window._aiRelayMap = window._aiRelayMap || {};

    function updateAiRelayBadge() {
      const el = document.getElementById('ai-relay-map-badge');
      if (el) el.textContent = `${Object.keys(window._aiRelayMap).length + (window._synth ? window._synth.ent : 0)} biến đang giữ trong RAM`;
    }
    function copyTextLocal(text) {
      if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).catch(() => {
          const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t);
          t.select(); try { document.execCommand('copy'); } finally { t.remove(); }
        });
      }
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t);
      t.select(); try { document.execCommand('copy'); } finally { t.remove(); }
      return Promise.resolve();
    }
    // =====================================================================
    // AI SAFE RELAY — dựng payload ẩn danh (dùng chung cho Copy thủ công & 1-click)
    // =====================================================================
    function buildAiRelayPayloadTags(source) {
      let safeText = String(source || '');
      const map = {}, valueToToken = new Map(), labelCounts = {};
      const addMapping = (value, label) => {
        const v = String(value || '').trim();
        if (!v) return v;
        if (valueToToken.has(v)) return valueToToken.get(v);
        const key = String(label || 'DU_LIEU').normalize('NFC')
          .replace(/[^\p{L}\p{N}]+/gu, '_').replace(/^_+|_+$/g, '').toLocaleUpperCase('vi');
        labelCounts[key] = (labelCounts[key] || 0) + 1;
        const token = `[${key || 'DU_LIEU'}_${labelCounts[key]}]`;
        valueToToken.set(v, token); map[token] = v;
        return token;
      };
      // 1) Giá trị chính xác trong PII Vault (dài trước để tránh thay đè một phần)
      (Array.isArray(vaultItems) ? vaultItems : []).concat(window._nerItems || [])
        .filter(it => it && String(it.value || '').trim())
        .sort((a, b) => String(b.value).trim().length - String(a.value).trim().length)
        .forEach(item => {
          const value = String(item.value).trim();
          const token = addMapping(value, item.label || 'DU_LIEU');
          safeText = safeText.split(value).join(token);
        });
      // 2) Mọi bộ lọc PII đang bật
      (Array.isArray(PII_RULES) ? PII_RULES : []).filter(rule => rule.enabled).forEach(rule => {
        const re = new RegExp(rule.regex.source, rule.regex.flags.includes('g') ? rule.regex.flags : rule.regex.flags + 'g');
        safeText = safeText.replace(re, match => addMapping(match, rule.name || rule.id));
      });
      return { safeText, map, count: Object.keys(map).length };
    }

    /* ===== SYNTHETIC MASKING ENGINE (bắt đầu) ===== */
    // Thay dữ liệu thật bằng dữ liệu giả hợp logic; ánh xạ & hệ số tiền chỉ nằm trong RAM (window._synth).
    const SYN_SUR=['Nguyễn','Trần','Lê','Phạm','Hoàng','Huỳnh','Phan','Vũ','Võ','Đặng','Bùi','Đỗ','Hồ','Ngô','Dương','Lý','Đinh','Đoàn','Trịnh','Lưu','Trương','Phùng','Quách','Tạ'];
    const SYN_MG=['Dũng','Tuấn','Long','Phúc','Hiếu','Sơn','Thịnh','Bách','Hùng','Cường','Quang','Huy','Tùng','Kiên'];
    const SYN_FG=['Hương','Thảo','Nhung','Yến','Quỳnh','Trâm','Diệp','Lan','Hạnh','Giang','Oanh','Vy','Thủy','Hằng','Loan','Huyền','Trinh'];
    const SYN_NG=['Bảo Châu','Minh Khuê','Gia Hân','Khánh Vân'];
    const SYN_MM=['Văn','Hữu','Đức','Quốc','Gia','Công'], SYN_FM=['Thị','Ngọc','Thu','Bảo','Hoài','Kim'];
    const SYN_BR=['Đại Phát','Hưng Thịnh','Minh Long','An Khang','Sao Mai','Tân Hòa','Bảo Châu','Việt Tín','Hoàng Gia','Thái Dương','Kim Long','Phú Quý','Nam Phong','Lạc Hồng','Đông Á'];
    const SYN_MALE=new Set([...SYN_MG,'Minh','Nam','Khánh','Hải','Đức','Việt','Trọng','Thắng','Toàn']);
    const SYN_FEM=new Set([...SYN_FG,'Hoa','Mai','Anh','Ngọc','Phương','Trang','Ngân','Chi','Nga','Thu','Linh']);
    const SYN_MULT={'tỷ':1e9,'tỉ':1e9,'triệu':1e6,'tr':1e6,'nghìn':1e3,'ngàn':1e3,'k':1e3};
    const SYN_NAME_RE=new RegExp('(?<![\\p{L}\\p{N}])(?<!(?:TP\\.?|[Tt]hành phố|[Tt]ỉnh|[Đđ]ường|[Pp]hố|[Qq]uận|[Pp]hường)\\s)(?:'+SYN_SUR.join('|')+')(?!\\s+Chí\\s+Minh)(?:\\s+\\p{Lu}\\p{Ll}+){1,3}(?![\\p{L}\\p{N}])','gu');
    const SYN_CTX_RE=/(?<=(?:[Tt]ôi là|[Tt]ên là|[Tt]ên:|Họ (?:và )?tên:?|[Kk]hách hàng|[Ôô]ng|[Bb]à|[Aa]nh|[Cc]hị)\s+)\p{Lu}\p{Ll}+(?:\s+\p{Lu}\p{Ll}+){1,3}(?![\p{L}\p{N}])/gu;
    const SYN_FORM='(?:[Cc]ông ty|Cty|CTY|[Tt]ập đoàn)(?:\\s+(?:TNHH|[Cc]ổ phần|CP|TMCP|MTV|[Mm]ột thành viên|[Tt]rách nhiệm hữu hạn|TM|DV|SX|XNK|&))*';
    const SYN_CO_RE=new RegExp('('+SYN_FORM+')\\s+((?:[\\p{Lu}\\d][\\p{L}\\d&\\-]*)(?:\\s+[\\p{Lu}\\d][\\p{L}\\d&\\-]*){0,3})','gu');
    const SYN_PHONE_RE=/(?<!\d)((?:\+84|0)[\s.\-]?[35789]\d)((?:[\s.\-]?\d){7})(?!\d)/g;
    const SYN_MONEY_RE=/(?<![\d.,])(\d{1,3}(?:[.,]\d{3})+|\d+(?:[.,]\d+)?)(?:(\s*)(tỷ|tỉ|triệu|tr|nghìn|ngàn|k|đồng|đ|vnđ|vnd|₫)(?![\p{L}\p{N}]))?/giu;
    const synR=n=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n;};
    const synPick=a=>a[synR(a.length)];
    const synEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const synIsW=c=>c!==undefined&&/[\p{L}\p{N}]/u.test(c);
    function synFold(s){let o='';for(let i=0;i<s.length;i++){const c=s[i];o+=(c==='đ'||c==='Đ')?'d':c.normalize('NFD')[0].toLowerCase()[0];}return o;}
    function synGrp(s,sc){return(sc?/^\d{1,3}([.,]\d{3}){2,}$/:/^\d{1,3}([.,]\d{3})+$/).test(s);}
    function synNum(s,sc){return synGrp(s,sc)?+s.replace(/[.,]/g,''):parseFloat(s.replace(',','.'));}
    function synStyle(s,sc){const m=/^\d{1,3}([.,])\d{3}/.exec(s);if(m&&synGrp(s,sc))return{grp:m[1],dec:m[1]==='.'?',':'.'};return{grp:'',dec:(s.match(/[.,]/)||[','])[0]};}
    function synFmt(x,st,int){const s=int?String(Math.round(x)):String(+x.toFixed(4));let[a,b]=s.split('.');if(st.grp)a=a.replace(/\B(?=(\d{3})+(?!\d))/g,st.grp);return b?a+st.dec+b:a;}
    function synGender(sy){if(sy.includes('Thị'))return'F';if(sy.includes('Văn'))return'M';const g=sy[sy.length-1];return SYN_FEM.has(g)?'F':SYN_MALE.has(g)?'M':null;}
    function synFakeName(sy,g,S){
      let arr;
      for(let t=0;t<60;t++){
        const sur=synPick(SYN_SUR.filter(x=>x!==sy[0])),mid=[];let giv;
        const pool=g==='F'?SYN_FM:SYN_MM;
        if(g)for(let i=0;i<Math.max(0,sy.length-2);i++)mid.push(synPick(pool));
        giv=g==='M'?synPick(SYN_MG):g==='F'?synPick(SYN_FG):synPick(SYN_NG);
        arr=[sur,...mid,...giv.split(' ')];
        if(!S.used.has(arr.join(' ').toLowerCase()))break;
      }
      S.used.add(arr.join(' ').toLowerCase());return arr;
    }
    function synBuild(src){
      const S={p:0,pairs:[],ent:0,money:0,used:new Set(),names:new Map(),cos:new Map(),phones:new Map()};
      do{S.p=120+synR(261);}while(S.p%10===0); // hệ số ẩn k = p/100 ∈ [1,2 ; 3,8], số nguyên nên quy đổi ngược chính xác
      const M=[];
      const add=(s,e,fake,pri)=>M.push({s,e,fake,pri});
      const pair=(fake,real,bare)=>S.pairs.push({fake,real,bare:!!bare,ff:synFold(fake)});
      const find=(str,fake,pri)=>{if(!str)return;for(let i=src.indexOf(str);i>=0;i=src.indexOf(str,i+1))if(!synIsW(src[i-1])&&!synIsW(src[i+str.length]))add(i,i+str.length,fake,pri);};
      const getName=txt=>{const sy=txt.trim().split(/\s+/),k=sy.join(' ').toLowerCase();let e=S.names.get(k);
        if(!e){const arr=synFakeName(sy,synGender(sy),S);e={sy,arr,fake:arr.join(' ')};S.names.set(k,e);S.ent++;
          pair(e.fake,sy.join(' '));if(sy.length>=3)pair(arr.slice(1).join(' '),sy.slice(1).join(' '));pair(arr[arr.length-1],sy[sy.length-1],true);}
        return e.fake;};
      const getCo=b=>{const k=b.toLowerCase();let e=S.cos.get(k);
        if(!e){const up=b===b.toUpperCase()&&/\p{L}/u.test(b);let f;
          for(let t=0;t<40;t++){f=(!/\s/.test(b)&&b.length<=5&&up)?Array.from({length:3},()=>synPick([...'ABCDEFGHKLMNPRSTVX'])).join(''):synPick(SYN_BR);if(up)f=f.toUpperCase();if(!S.used.has(f.toLowerCase()))break;}
          S.used.add(f.toLowerCase());e={fake:f,real:b};S.cos.set(k,e);S.ent++;pair(f,b,/^[A-Z]{3}$/.test(f));}
        return e.fake;};
      // 1) Công ty: giữ nguyên loại hình (TNHH, Cổ phần, Tập đoàn...), chỉ đổi tên thương hiệu
      for(const m of src.matchAll(SYN_CO_RE)){const b=m[2],s=m.index+m[0].length-b.length;add(s,s+b.length,getCo(b),3);}
      // 2) Tên người: tên giả cùng giới tính, cùng số âm tiết
      for(const re of [SYN_NAME_RE,SYN_CTX_RE])for(const m of src.matchAll(re))add(m.index,m.index+m[0].length,getName(m[0]),2);
      // 3) SĐT: giữ nguyên đầu số (+84/0 + 2 số nhà mạng) và định dạng, đổi 7 số còn lại
      for(const m of src.matchAll(SYN_PHONE_RE)){
        let f=S.phones.get(m[0]);
        if(!f){for(let t=0;t<30;t++){f=m[1]+m[2].replace(/\d/g,()=>synR(10));if(f!==m[0])break;}S.phones.set(m[0],f);S.ent++;pair(f,m[0]);}
        add(m.index,m.index+m[0].length,f,2);
      }
      // 4) Số tiền: nhân hệ số ẩn, giữ nguyên đơn vị & kiểu định dạng
      for(const m of src.matchAll(SYN_MONEY_RE)){
        const num=m[1],unit=(m[3]||'').toLowerCase();
        if(!unit&&!/^[1-9]\d{0,2}([.,]\d{3}){2,}$/.test(num))continue;
        const mult=SYN_MULT[unit]||1,fb=Math.round(Math.round(synNum(num,mult>1)*mult)*S.p/100);
        add(m.index,m.index+num.length,synFmt(fb/mult,synStyle(num,mult>1),mult===1),1);S.money++;
      }
      // 5) Dạng viết tắt: "Minh Anh", "chị Hương", tên thương hiệu đứng riêng
      for(const[,e]of S.names){
        if(e.sy.length>=3)find(e.sy.slice(1).join(' '),e.arr.slice(1).join(' '),1.5);
        const g=e.sy[e.sy.length-1];
        for(const m of src.matchAll(new RegExp('(?<=(?:[Aa]nh|[Cc]hị|[Ôô]ng|[Bb]à|[Cc]ô|[Cc]hú|[Bb]ác|[Ee]m)\\s+)'+synEsc(g)+'(?![\\p{L}\\p{N}])','gu')))add(m.index,m.index+g.length,e.arr[e.arr.length-1],1.5);
      }
      for(const[,e]of S.cos)if(e.real.length>=3)find(e.real,e.fake,2.5);
      // 6) PII Vault: mục có nhãn tên người / công ty
      (Array.isArray(vaultItems)?vaultItems:[]).concat(window._nerItems||[]).forEach(v=>{
        const val=String(v&&v.value||'').trim(),lb=String(v&&v.label||'');if(val.length<3)return;
        if(/công ty|cty|company|doanh nghiệp/i.test(lb)){const b=val.replace(new RegExp('^'+SYN_FORM+'\\s+','u'),'');find(b,getCo(b),3.5);}
        else if(/tên|name|họ/i.test(lb))find(val,getName(val),3.5);
      });
      if(S.money)S.ent++;
      M.sort((a,b)=>b.pri-a.pri||(b.e-b.s)-(a.e-a.s));
      const keep=[];for(const x of M)if(!keep.some(k=>x.s<k.e&&k.s<x.e))keep.push(x);
      keep.sort((a,b)=>a.s-b.s);
      const hold=[];let out='',cur=0;
      for(const x of keep){out+=src.slice(cur,x.s)+'\uE000'+String.fromCharCode(0xE100+hold.length)+'\uE001';hold.push(x.fake);cur=x.e;}
      return{S,out:out+src.slice(cur),hold};
    }
    function synRestore(text,S){
      const hold=[],H=v=>{hold.push(v);return'\uE000'+String.fromCharCode(0xE100+hold.length-1)+'\uE001';};
      const t=String(text||'').normalize('NFC'),f=synFold(t),hits=[];let n=0;
      for(const p of S.pairs){
        const hay=p.bare?t:f,nd=p.bare?p.fake:p.ff;if(!nd)continue;
        for(let i=hay.indexOf(nd);i>=0;i=hay.indexOf(nd,i+1))if(!synIsW(t[i-1])&&!synIsW(t[i+nd.length]))hits.push({s:i,e:i+nd.length,p});
      }
      hits.sort((a,b)=>(b.e-b.s)-(a.e-a.s)||a.s-b.s);
      const keep=[];for(const h of hits)if(!keep.some(k=>h.s<k.e&&k.s<h.e))keep.push(h);
      keep.sort((a,b)=>a.s-b.s);
      let out='',cur=0;
      for(const h of keep){const seg=t.slice(h.s,h.e);
        out+=t.slice(cur,h.s)+H(!h.p.bare&&/\p{L}/u.test(seg)&&seg.length>1&&seg===seg.toUpperCase()?h.p.real.toUpperCase():h.p.real);cur=h.e;n++;}
      out+=t.slice(cur);
      // Số tiền: chia lại cho hệ số ẩn (kể cả số AI tự cộng/trừ/tính % từ số giả)
      out=out.replace(SYN_MONEY_RE,(full,num,sp,u)=>{
        const unit=(u||'').toLowerCase();
        if(!unit&&!/^[1-9]\d{0,2}([.,]\d{3}){2,}$/.test(num))return full;
        const mult=SYN_MULT[unit]||1,real=Math.round(Math.round(synNum(num,mult>1)*mult)*100/S.p);n++;
        return H(synFmt(real/mult,synStyle(num,mult>1),mult===1))+full.slice(num.length);
      });
      return{out,hold,n};
    }
    function synthGuard(){return window._synth?'\n\nLƯU Ý: Một số tên người, tên công ty, số điện thoại và số tiền trong nội dung là dữ liệu mô phỏng đã được thay thế để bảo mật. Hãy coi chúng như dữ liệu thật, dùng nhất quán đúng như đã cho; không nhận xét hay nghi ngờ tính xác thực, không tự đổi tên hoặc con số.':'';}
    function buildAiRelayPayload(source){
      window._synth=null;
      const src=String(source||'');
      window._nerItems=(nerEnabled()&&window._ner&&window._ner.text===src)?window._ner.items.map(i=>({label:i.vaultLabel,value:i.text})):[];
      if(document.getElementById('synth-enable')?.checked===false)return buildAiRelayPayloadTags(src);
      const sy=synBuild(src.normalize('NFC')),t=buildAiRelayPayloadTags(sy.out);
      t.safeText=t.safeText.replace(/\uE000(.)\uE001/g,(_,c)=>sy.hold[c.charCodeAt(0)-0xE100]);
      if(sy.S.ent>0)window._synth=sy.S;
      return{safeText:t.safeText,map:t.map,count:t.count+sy.S.ent};
    }
    function restoreTokens(text,map){
      const S=window._synth;if(!S)return restoreTokensTags(text,map);
      const r=synRestore(text,S),t=restoreTokensTags(r.out,map);
      t.text=t.text.replace(/\uE000(.)\uE001/g,(_,c)=>r.hold[c.charCodeAt(0)-0xE100]);
      t.replaced+=r.n;return t;
    }
    /* ===== SYNTHETIC MASKING ENGINE (kết thúc) ===== */

    async function copyForAiSafeRelay() {
      const source = document.getElementById('text-scanner-input')?.value || '';
      const { safeText, map, count } = buildAiRelayPayload(source);
      window._aiRelayMap = map;
      const prompt = `Bạn là trợ lý AI. Hãy xử lý nội dung dưới đây nhưng BẮT BUỘC giữ nguyên tuyệt đối mọi biến định danh trong ngoặc vuông, ví dụ [SO_DT_1]. Không sửa, dịch, tách hoặc tự điền giá trị cho các biến này. Chỉ trả về kết quả đã xử lý và giữ nguyên các biến.\n\nNỘI DUNG:\n${safeText}${synthGuard()}`;
      const output = document.getElementById('text-sanitized-output');
      if (output) output.value = prompt;
      const box = document.getElementById('ai-relay-restore-box');
      if (box) box.open = true;
      updateAiRelayBadge();
      await copyTextLocal(prompt);
      await addHistoryRecord('AI Safe Relay', 'Ẩn danh prompt gửi AI (ánh xạ chỉ lưu trong RAM)', count,
        { kind: 'text', action: 'ai-safe-relay', tokenCount: count, length: prompt.length });
      if (typeof showToast === 'function') showToast(`Đã ẩn danh ${count} biến và sao chép prompt.`, 'success');
    }

    // Khôi phục biến -> dữ liệu thật. Khớp chính xác trước, sau đó khớp "mềm" (AI hay đổi hoa/thường,
    // bỏ dấu, thêm khoảng trắng hoặc escape \[ \]). Chỉ 1 lượt thay nên dữ liệu thật không bị xử lý lại.
    function _normTok(t) {
      return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd')
        .toUpperCase().replace(/[\s_\-]+/g, '_').replace(/^_+|_+$/g, '');
    }
    function restoreTokensTags(text, map) {
      const exact = map || {}, fuzzy = new Map();
      Object.keys(exact).forEach(tok => {
        const k = _normTok(tok.slice(1, -1));
        fuzzy.set(k, fuzzy.has(k) ? null : exact[tok]); // null = trùng khóa mềm, không đoán
      });
      let replaced = 0; const unknown = new Set();
      const out = String(text || '').replace(/\\?\[\s*([^\[\]\n\\]{1,80}?)\s*\\?\]/g, (full, inner) => {
        const canon = `[${inner.trim()}]`;
        if (Object.prototype.hasOwnProperty.call(exact, canon)) { replaced++; return exact[canon]; }
        const k = _normTok(inner);
        if (fuzzy.get(k)) { replaced++; return fuzzy.get(k); }
        if (/^[\p{Lu}\p{N}_]+_\d+$/u.test(inner.trim())) unknown.add(canon);
        return full;
      });
      return { text: out, replaced, unknown: [...unknown] };
    }

    function relayTextDetail(action, desc, count, len) {
      return { kind: 'text', action, textType: 'AI Safe Relay (không cần API Key)', source: desc, mode: 'ai', modeLabel: 'Biến ẩn danh', length: len, words: 0, total: count, tokenCount: count, entities: [], preview: '' };
    }
    async function restoreFromAiRelay(fromClipboard) {
      const input = document.getElementById('ai-relay-response-input');
      if (!input) return;
      if (fromClipboard === true) {
        let t = '';
        try { t = await navigator.clipboard.readText(); } catch { showToast('Trình duyệt không cho đọc clipboard — hãy bấm vào ô bên trên, dán (Ctrl+V) rồi bấm “Khôi phục & Copy”.', 'warn'); input.focus(); return; }
        if (!t || !t.trim()) { showToast('Clipboard đang trống — hãy copy câu trả lời của AI trước.', 'warn'); return; }
        input.value = t;
      }
      const raw = input.value;
      if (!raw.trim()) { showToast('Hãy dán câu trả lời của AI vào ô trước.', 'warn'); return; }
      if (!Object.keys(window._aiRelayMap || {}).length && !window._synth) { showToast('Chưa có bảng ánh xạ trong RAM — hãy làm Bước 1 trước (hoặc bảng đã bị xóa / trang đã tải lại).', 'warn'); return; }
      const r = restoreTokens(raw, window._aiRelayMap);
      _relayLast = { raw, restored: r.text, replaced: r.replaced, unknown: r.unknown }; _relayShowRaw = false;
      let meta = `Đã khôi phục ${r.replaced} biến trên thiết bị của bạn`;
      if (r.unknown.length) meta += ` • ⚠ ${r.unknown.length} biến lạ do AI tự tạo: ${r.unknown.slice(0, 3).join(', ')}`;
      const m = document.getElementById('relay-result-meta'); if (m) m.textContent = meta;
      renderRelayResult(); const wrap = document.getElementById('relay-result-wrap'); if (wrap) wrap.classList.remove('hidden');
      await copyTextLocal(r.text);
      showToast('Đã khôi phục dữ liệu gốc và sao chép kết quả.', 'success');
      await addHistoryRecord('AI Safe Relay', 'Khôi phục dữ liệu thật từ kết quả AI', r.replaced, relayTextDetail('ai-safe-relay-restore', 'Dán câu trả lời của AI', r.replaced, raw.length));
    }
    const AI_WEB = { chatgpt: { name: 'ChatGPT', url: 'https://chatgpt.com/' }, gemini: { name: 'Gemini', url: 'https://gemini.google.com/app' }, claude: { name: 'Claude', url: 'https://claude.ai/new' }, copilot: { name: 'Copilot', url: 'https://copilot.microsoft.com/' } };
    // Gửi AI không cần API Key: ẩn danh -> sao chép prompt -> mở trang chat AI (người dùng tự dán bằng tài khoản của mình)
    function openAiWithRelay(id) {
      const ai = AI_WEB[id]; if (!ai) return;
      const source = gE('text-scanner-input')?.value || '';
      if (!source.trim()) { showToast('Hãy nhập hoặc nạp văn bản cần xử lý trước.', 'warn'); return; }
      const tplId = gE('relay-template')?.value || 'summary', tpl = AI_RELAY_TEMPLATES[tplId] || AI_RELAY_TEMPLATES.summary;
      let instruction = tpl.system;
      if (tplId === 'custom') { instruction = (gE('relay-custom').value || '').trim(); if (!instruction) { showToast('Hãy nhập yêu cầu riêng cho AI.', 'warn'); return; } }
      saveAiRelayPrefs();
      const built = buildAiRelayPayload(source);
      const prompt = instruction + AI_RELAY_GUARD + synthGuard() + '\n\nNỘI DUNG:\n' + built.safeText;
      if (prompt.length > 150000) { showToast('Văn bản quá dài (>150.000 ký tự). Hãy chia nhỏ rồi gửi.', 'error'); return; }
      const go = () => {
        window._aiRelayMap = built.map; updateAiRelayBadge();
        const out = gE('text-sanitized-output'); if (out) out.value = prompt;
        const a = document.createElement('a'); a.href = ai.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; document.body.appendChild(a); a.click(); a.remove();
        copyTextLocal(prompt).then(() => showToast(`Đã sao chép prompt đã ẩn danh (${built.count} biến). Dán (Ctrl+V) vào ${ai.name}, rồi quay lại dán câu trả lời ở Bước 2.`, 'success'));
        addHistoryRecord('AI Safe Relay', `Gửi ${ai.name} (không cần API Key): ${tpl.label.replace(/^\S+\s/, '')}`, built.count, relayTextDetail('ai-safe-relay-web', ai.name, built.count, prompt.length));
      };
      if (built.count === 0) {
        openCustomModal({ title: `Gửi tới ${ai.name}`, body: 'Không phát hiện dữ liệu nhạy cảm nào để ẩn danh — văn bản sẽ được dán NGUYÊN VĂN vào AI. Bạn vẫn muốn tiếp tục?', confirmText: 'Vẫn gửi', onConfirm: go });
        return;
      }
      go();
    }
    function clearAiRelayMap(silent) {
      window._synth = null;
      window._aiRelayMap = {};
      _relayLast = null;
      const input = document.getElementById('ai-relay-response-input');
      if (input) input.value = '';
      const wrap = document.getElementById('relay-result-wrap'); if (wrap) wrap.classList.add('hidden');
      const res = document.getElementById('relay-result'); if (res) res.textContent = '';
      updateAiRelayBadge();
      if (silent !== true && typeof showToast === 'function') showToast('Đã xóa bảng ánh xạ AI Safe Relay khỏi RAM.', 'info');
    }

    // =====================================================================
    // BYOK — NHÀ CUNG CẤP, PROMPT MẪU, QUẢN LÝ KHÓA (lưu trong PII Vault)
    // =====================================================================
    const AI_PROVIDERS = {
      openai: { name: 'OpenAI', prefix: 'sk-', placeholder: 'sk-proj-...', defaultModel: 'gpt-4o-mini', models: ['gpt-4o-mini', 'gpt-4o', 'gpt-4.1-mini', 'gpt-4.1'] },
      gemini: { name: 'Google Gemini', prefix: 'AIza', placeholder: 'AIzaSy...', defaultModel: 'gemini-2.5-flash', models: ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.5-flash-lite'] },
      claude: { name: 'Anthropic Claude', prefix: 'sk-ant-', placeholder: 'sk-ant-...', defaultModel: 'claude-sonnet-5-5', models: ['claude-sonnet-5-5', 'claude-haiku-5-5', 'claude-opus-5-5'] }
    };
    const AI_RELAY_GUARD = `\n\nQUY TẮC BẮT BUỘC VỀ BIẾN ĐỊNH DANH: Nội dung chứa các biến ẩn danh dạng [NHÃN_SỐ], ví dụ [SO_DIEN_THOAI_1]. Giữ nguyên tuyệt đối từng biến (đúng chữ, đúng dấu ngoặc vuông). Không sửa, dịch, tách, đổi hoa/thường, không tự đoán hay điền giá trị thật, không tự tạo biến mới. Khi cần nhắc tới dữ liệu đó, hãy dùng đúng biến. Trả lời bằng tiếng Việt trừ khi tác vụ yêu cầu ngôn ngữ khác.`;
    const AI_RELAY_TEMPLATES = {
      summary: { label: 'Tóm tắt', system: 'Bạn là trợ lý tóm tắt chính xác, ngắn gọn. Hãy tóm tắt nội dung người dùng gửi theo cấu trúc: (1) Tổng quan tối đa 3 câu; (2) 5–7 ý chính dạng gạch đầu dòng; (3) Việc cần làm / mốc thời gian / số liệu quan trọng nếu có. Không bịa thêm thông tin không có trong nội dung.' },
      contract: { label: 'Rà soát hợp đồng', system: 'Bạn là chuyên viên pháp chế giàu kinh nghiệm. Hãy rà soát hợp đồng/văn bản được gửi và trả về: (1) Các bên, đối tượng và giá trị chính; (2) Quyền & nghĩa vụ của từng bên; (3) Thời hạn, gia hạn, chấm dứt; (4) Thanh toán, phạt vi phạm, bồi thường; (5) Điều khoản bất lợi, mập mờ hoặc rủi ro — gắn mức độ Cao/Trung bình/Thấp và trích dẫn ngắn điều khoản liên quan; (6) Nội dung còn thiếu; (7) Đề xuất sửa đổi cụ thể. Dựa trên pháp luật Việt Nam hiện hành khi phù hợp và nhắc rằng đây là phân tích tham khảo, không thay thế tư vấn của luật sư.' },
      email: { label: 'Viết lại email chuyên nghiệp', system: 'Bạn là chuyên gia giao tiếp công sở. Hãy viết lại nội dung thành một email chuyên nghiệp, lịch sự, rõ ràng, giữ nguyên ý và mọi dữ kiện. Gồm: tiêu đề gợi ý, lời chào, nội dung mạch lạc, lời kết.' },
      actions: { label: 'Trích xuất việc cần làm', system: 'Hãy trích xuất từ nội dung: danh sách việc cần làm (người phụ trách nếu có, hạn chót nếu có, mức ưu tiên), các quyết định đã chốt và các câu hỏi còn bỏ ngỏ. Trình bày dạng bảng hoặc danh sách rõ ràng.' },
      translate: { label: 'Dịch sang tiếng Anh', system: 'Hãy dịch nội dung sang tiếng Anh tự nhiên, chuẩn mực, giữ nguyên định dạng và ý nghĩa. Chỉ trả về bản dịch. Việc giữ nguyên các biến ẩn danh quan trọng hơn việc dịch chúng.' },
      explain: { label: 'Giải thích dễ hiểu', system: 'Hãy giải thích nội dung bằng ngôn ngữ đơn giản như nói với người không chuyên: ý chính là gì, thuật ngữ khó nghĩa là gì, và người đọc cần lưu ý điều gì.' },
      custom: { label: 'Yêu cầu riêng…', system: '' }
    };

    let _relayAbort = null, _relayBusy = false, _relayLast = null, _relayShowRaw = false, _relayTimer = null;

    function _maskKey(k) { k = String(k || ''); return k.length <= 8 ? '••••' : k.slice(0, 3) + '…' + k.slice(-4); }
    function getAiKey(p) { return aiKeyStore[p] || ''; }

    function renderAiKeyManager() {
      const wrap = document.getElementById('ai-key-rows'); if (!wrap) return;
      const secure = _hasSubtle();
      const badge = document.getElementById('ai-key-enc-badge');
      if (badge) {
        badge.textContent = secure ? 'AES-256-GCM' : 'CHỈ RAM';
        badge.className = 'text-[10px] font-mono px-2 py-0.5 rounded-full border whitespace-nowrap ' + (secure ? 'border-emerald-400/30 text-emerald-300 bg-emerald-500/10' : 'border-amber-400/40 text-amber-200 bg-amber-500/10');
      }
      const warn = document.getElementById('ai-key-compat-warn'); if (warn) warn.classList.toggle('hidden', secure);
      wrap.innerHTML = Object.entries(AI_PROVIDERS).map(([id, p]) => {
        const has = !!aiKeyStore[id];
        return `<div class="space-y-1.5">
          <div class="flex items-center justify-between text-xs"><span class="font-medium text-white">${escapeHtml(p.name)}</span>
            <span class="${has ? 'text-emerald-300' : 'text-slate-500'} font-mono text-[11px]">${has ? '✔ ' + escapeHtml(_maskKey(aiKeyStore[id])) : 'Chưa có khóa'}</span></div>
          <div class="flex gap-2">
            <div class="relative flex-1"><input id="ai-key-${id}" type="password" autocomplete="off" spellcheck="false" placeholder="${has ? 'Dán khóa mới để thay thế…' : escapeHtml(p.placeholder)}" class="w-full px-3 py-2 pr-12 rounded-xl bg-[#07080D] border hairline text-xs font-mono text-white focus:outline-none focus:border-indigo-500" />
              <button type="button" data-h-click="h46" data-a="${hA(['ai-key-' + id])}" class="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 text-[11px] text-slate-400 hover:text-white">Hiện</button></div>
            <button type="button" data-h-click="h47" data-a="${hA([id])}" class="px-3 py-2 rounded-xl text-xs font-semibold linear-btn-primary text-white">Lưu</button>
            ${has ? `<button type="button" data-h-click="h48" data-a="${hA([id])}" class="px-3 py-2 rounded-xl text-xs linear-btn-secondary text-rose-300">Xóa</button>` : ''}
          </div></div>`;
      }).join('');
      refreshRelayProviderOptions();
    }

    async function saveAiKey(provider) {
      const p = AI_PROVIDERS[provider]; if (!p || !currentUser) return;
      const inp = document.getElementById('ai-key-' + provider); if (!inp) return;
      const key = inp.value.trim();
      if (!key) { showToast('Hãy dán API Key trước khi lưu.', 'warn'); return; }
      if (/\s/.test(key) || key.length < 20) { showToast('API Key không hợp lệ (quá ngắn hoặc chứa khoảng trắng).', 'error'); return; }
      const okPrefix = key.startsWith(p.prefix) && !(provider === 'openai' && key.startsWith('sk-ant-'));
      if (!okPrefix) { showToast(`Khóa này không giống khóa ${p.name} (thường bắt đầu bằng ${p.prefix}). Kiểm tra lại bạn có dán nhầm ô không.`, 'error'); return; }
      aiKeyStore[provider] = key; inp.value = '';
      try { await persistVaultToStorage(); } catch (e) { console.warn('Lưu khóa AI thất bại', e); showToast('Không thể ghi Vault, khóa chỉ giữ trong RAM phiên này.', 'error'); }
      renderAiKeyManager();
      showToast(_hasSubtle() ? `Đã mã hóa AES-256-GCM và lưu khóa ${p.name} vào Vault.` : `Đã giữ khóa ${p.name} trong RAM (không ghi đĩa vì thiếu Web Crypto).`, 'success');
    }
    async function removeAiKey(provider) {
      if (!aiKeyStore[provider]) return;
      delete aiKeyStore[provider];
      try { await persistVaultToStorage(); } catch { }
      renderAiKeyManager();
      showToast(`Đã xóa khóa ${AI_PROVIDERS[provider].name} khỏi Vault.`, 'info');
    }
    // Khóa Gemini cũ lưu thô ở geminiKey -> chuyển vào Vault mã hóa rồi xóa bản thô
    async function migrateLegacyGeminiKey(username) {
      try {
        const db = getUsersDB(), u = db[username];
        if (!u || !u.geminiKey) return;
        if (!aiKeyStore.gemini) aiKeyStore.gemini = u.geminiKey;
        if (!_hasSubtle()) return; // không đủ điều kiện mã hóa AES -> giữ nguyên, tránh mất khóa
        await persistVaultToStorage();
        const d2 = getUsersDB(); if (d2[username]) { d2[username].geminiKey = ''; saveUsersDB(d2); }
        showToast('Đã chuyển khóa Gemini cũ vào Vault mã hóa AES-256-GCM.', 'success');
      } catch (e) { console.warn('migrate gemini key', e); }
    }

    // ---------------- Tuỳ chọn giao diện (không nhạy cảm) ----------------
    function _prefsKey() { return 'pclip_ai_relay_prefs_v1:' + (currentUser || 'guest'); }
    function loadAiRelayPrefs() { try { return JSON.parse(localStorage.getItem(_prefsKey()) || '{}') || {}; } catch { return {}; } }
    function saveAiRelayPrefs() {
      try {
        const prev = loadAiRelayPrefs(), provider = gE('relay-provider')?.value || 'openai';
        const models = Object.assign({}, prev.models, { [provider]: gE('relay-model')?.value.trim() || '' });
        localStorage.setItem(_prefsKey(), JSON.stringify({ provider, models, template: gE('relay-template')?.value || 'summary', custom: gE('relay-custom')?.value || '', preview: !!gE('relay-preview')?.checked }));
      } catch { }
    }
    function refreshRelayProviderOptions() {
      const sel = gE('relay-provider'); if (!sel) return;
      const cur = sel.value || loadAiRelayPrefs().provider || 'openai';
      sel.innerHTML = Object.entries(AI_PROVIDERS).map(([id, p]) => `<option value="${id}">${escapeHtml(p.name)}${aiKeyStore[id] ? '' : ' (chưa có khóa)'}</option>`).join('');
      sel.value = AI_PROVIDERS[cur] ? cur : 'openai';
    }
    function onRelayProviderChange() {
      const provider = gE('relay-provider').value, p = AI_PROVIDERS[provider], prefs = loadAiRelayPrefs();
      gE('relay-model').value = (prefs.models && prefs.models[provider]) || p.defaultModel;
      gE('relay-model-list').innerHTML = p.models.map(m => `<option value="${escapeHtml(m)}"></option>`).join('');
      saveAiRelayPrefs();
    }
    function onRelayTemplateChange() {
      gE('relay-custom').classList.toggle('hidden', gE('relay-template').value !== 'custom');
      saveAiRelayPrefs();
    }
    function initAiRelayPanel() {
      if (!gE('relay-template')) return;
      const prefs = loadAiRelayPrefs();
      gE('relay-template').innerHTML = Object.entries(AI_RELAY_TEMPLATES).map(([id, t]) => `<option value="${id}">${escapeHtml(t.label)}</option>`).join('');
      gE('relay-template').value = AI_RELAY_TEMPLATES[prefs.template] ? prefs.template : 'summary';
      gE('relay-custom').value = prefs.custom || '';
      onRelayTemplateChange();
    }

    // ---------------- Gọi API trực tiếp từ trình duyệt ----------------
    async function _aiFetch(url, init) {
      let res;
      try { res = await fetch(url, init); }
      catch (e) {
        if (e && e.name === 'AbortError') throw e;
        throw new Error('Không kết nối được tới nhà cung cấp AI (mất mạng, CORS hoặc tiện ích trình duyệt đang chặn).');
      }
      if (!res.ok) {
        let msg = ''; try { const j = await res.json(); msg = (j && j.error && (j.error.message || j.error)) || j.message || ''; } catch { }
        msg = String(typeof msg === 'string' ? msg : JSON.stringify(msg)).replace(/(sk-[a-z-]*|AIza)[\w-]{6,}/gi, '$1…').slice(0, 300);
        const hint = res.status === 401 || res.status === 403 ? 'API Key không hợp lệ hoặc không có quyền.'
          : res.status === 404 ? 'Không tìm thấy model — kiểm tra lại tên model.'
          : res.status === 429 ? 'Vượt giới hạn tốc độ hoặc hết hạn mức.'
          : res.status >= 500 ? 'Máy chủ AI đang lỗi, hãy thử lại sau.' : '';
        throw new Error(`[${res.status}] ${hint} ${msg}`.trim());
      }
      return res.json();
    }
    async function callAiProvider({ provider, model, apiKey, system, user, signal }) {
      let text = '', truncated = false;
      if (provider === 'openai') {
        const j = await _aiFetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST', signal,
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + apiKey },
          body: JSON.stringify({ model, messages: [{ role: 'system', content: system }, { role: 'user', content: user }] })
        });
        const c = j.choices && j.choices[0];
        text = (c && c.message && c.message.content) || ''; truncated = !!c && c.finish_reason === 'length';
      } else if (provider === 'claude') {
        const j = await _aiFetch('https://api.anthropic.com/v1/messages', {
          method: 'POST', signal,
          headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
          body: JSON.stringify({ model, max_tokens: 8192, system, messages: [{ role: 'user', content: user }] })
        });
        text = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''); truncated = j.stop_reason === 'max_tokens';
      } else if (provider === 'gemini') {
        const j = await _aiFetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model.replace(/^models\//, ''))}:generateContent`, {
          method: 'POST', signal,
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
          body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: user }] }] })
        });
        const cand = j.candidates && j.candidates[0];
        text = ((cand && cand.content && cand.content.parts) || []).map(p => p.text || '').join('');
        truncated = !!cand && cand.finishReason === 'MAX_TOKENS';
        if (!text && j.promptFeedback && j.promptFeedback.blockReason) throw new Error('Gemini từ chối xử lý nội dung (' + j.promptFeedback.blockReason + ').');
      } else throw new Error('Nhà cung cấp không được hỗ trợ.');
      if (!text.trim()) throw new Error('AI trả về nội dung rỗng.');
      return { text, truncated };
    }

    // ---------------- Luồng 1-click ----------------
    function setRelayStatus(msg, type) {
      const el = gE('relay-status'); if (!el) return;
      el.textContent = msg || '';
      el.className = 'text-[11px] ' + (type === 'error' ? 'text-rose-300' : type === 'ok' ? 'text-emerald-300' : 'text-slate-400');
    }
    function _relayBusyUi(on) {
      _relayBusy = on;
      const go = gE('relay-go'), cancel = gE('relay-cancel');
      if (go) { go.disabled = on; go.classList.toggle('opacity-60', on); }
      if (cancel) cancel.classList.toggle('hidden', !on);
    }
    function cancelAiSafeRelay() { if (_relayAbort) _relayAbort.abort(); }

    function runAiSafeRelay() {
      if (_relayBusy) return;
      const source = gE('text-scanner-input')?.value || '';
      if (!source.trim()) { showToast('Hãy nhập hoặc nạp văn bản cần xử lý trước.', 'warn'); return; }
      const provider = gE('relay-provider').value, p = AI_PROVIDERS[provider];
      const model = gE('relay-model').value.trim() || p.defaultModel;
      const tplId = gE('relay-template').value, tpl = AI_RELAY_TEMPLATES[tplId];
      if (!aiKeyStore[provider]) {
        showToast(`Chưa có khóa ${p.name}. Hãy thêm ở mục "Khóa AI của bạn" trong Cài đặt.`, 'warn');
        setRelayStatus(`Chưa có khóa ${p.name} — bấm "Quản lý API Key".`, 'error'); return;
      }
      let instruction = tpl.system;
      if (tplId === 'custom') {
        instruction = (gE('relay-custom').value || '').trim();
        if (!instruction) { showToast('Hãy nhập yêu cầu riêng cho AI.', 'warn'); return; }
      }
      saveAiRelayPrefs();
      const built = buildAiRelayPayload(source);
      window._aiRelayMap = built.map; updateAiRelayBadge();
      const out = gE('text-sanitized-output'); if (out) out.value = built.safeText;
      const ctx = { provider, model, tplId, tpl, apiKey: aiKeyStore[provider], system: instruction + AI_RELAY_GUARD + synthGuard(), user: 'NỘI DUNG:\n' + built.safeText, built };
      if (ctx.user.length > 150000) { showToast('Văn bản quá dài (>150.000 ký tự). Hãy chia nhỏ rồi gửi.', 'error'); return; }
      if (gE('relay-preview').checked || built.count === 0) {
        const warn = built.count === 0 ? 'Không phát hiện dữ liệu nhạy cảm nào để ẩn danh — văn bản sẽ được gửi NGUYÊN VĂN. ' : '';
        openCustomModal({
          title: `Xác nhận gửi tới ${p.name}`,
          body: `${warn}Chỉ nội dung bên dưới (đã thay ${built.count} biến) được gửi đi. Dữ liệu thật vẫn ở lại trong RAM của máy bạn.`,
          extraHtml: `<pre class="mt-3 max-h-64 overflow-auto text-[11px] whitespace-pre-wrap p-3 rounded-lg bg-black/40 border border-white/10 text-emerald-100">${escapeHtml(built.safeText.slice(0, 6000))}${built.safeText.length > 6000 ? '\n…(đã rút gọn khi xem trước)' : ''}</pre>`,
          confirmText: 'Gửi tới AI',
          onConfirm: () => _executeRelay(ctx)
        });
        return;
      }
      _executeRelay(ctx);
    }

    async function _executeRelay(ctx) {
      _relayAbort = new AbortController();
      const timeout = setTimeout(() => _relayAbort && _relayAbort.abort('timeout'), 120000);
      const t0 = Date.now(); let timedOut = false;
      _relayBusyUi(true);
      const tick = () => setRelayStatus(`Đang gọi ${AI_PROVIDERS[ctx.provider].name} (${Math.floor((Date.now() - t0) / 1000)}s)…`);
      tick(); _relayTimer = setInterval(tick, 1000);
      try {
        const r = await callAiProvider({ provider: ctx.provider, model: ctx.model, apiKey: ctx.apiKey, system: ctx.system, user: ctx.user, signal: _relayAbort.signal });
        const restored = restoreTokens(r.text, ctx.built.map);
        _relayLast = { raw: r.text, restored: restored.text, replaced: restored.replaced, unknown: restored.unknown };
        _relayShowRaw = false;
        const ms = Date.now() - t0;
        let meta = `Đã khôi phục ${restored.replaced}/${ctx.built.count} biến • ${ctx.model} • ${(ms / 1000).toFixed(1)}s`;
        if (restored.unknown.length) meta += ` • ⚠ ${restored.unknown.length} biến lạ do AI tự tạo: ${restored.unknown.slice(0, 3).join(', ')}`;
        if (r.truncated) meta += ' • ⚠ Kết quả bị cắt do chạm giới hạn độ dài';
        gE('relay-result-meta').textContent = meta;
        renderRelayResult();
        gE('relay-result-wrap').classList.remove('hidden');
        setRelayStatus('Hoàn tất.', 'ok');
        await addHistoryRecord('AI Safe Relay', `1-click: ${ctx.tpl.label} → ${AI_PROVIDERS[ctx.provider].name}`, ctx.built.count,
          { kind: 'text', action: 'ai-safe-relay-direct', provider: ctx.provider, model: ctx.model, template: ctx.tplId, tokenCount: ctx.built.count, restored: restored.replaced, length: ctx.user.length });
      } catch (e) {
        timedOut = _relayAbort && _relayAbort.signal.reason === 'timeout';
        if (e && e.name === 'AbortError') setRelayStatus(timedOut ? 'Quá thời gian chờ (120s).' : 'Đã hủy yêu cầu.', timedOut ? 'error' : undefined);
        else { setRelayStatus(e.message || 'Lỗi không xác định.', 'error'); showToast(e.message || 'Gọi AI thất bại.', 'error'); }
      } finally {
        clearTimeout(timeout); clearInterval(_relayTimer); _relayAbort = null;
        ctx.apiKey = null; _relayBusyUi(false);
      }
    }

    function renderRelayResult() {
      const el = gE('relay-result'), btn = gE('relay-raw-btn'); if (!el || !_relayLast) return;
      el.textContent = _relayShowRaw ? _relayLast.raw : _relayLast.restored;
      el.classList.toggle('border-emerald-500/25', !_relayShowRaw); el.classList.toggle('border-amber-400/40', _relayShowRaw);
      if (btn) btn.textContent = _relayShowRaw ? 'Xem bản đã khôi phục' : 'Xem bản AI trả về (chưa khôi phục)';
    }
    function toggleRelayRaw() { _relayShowRaw = !_relayShowRaw; renderRelayResult(); }
    async function copyRelayResult() {
      if (!_relayLast) return;
      await copyTextLocal(_relayShowRaw ? _relayLast.raw : _relayLast.restored);
      showToast('Đã sao chép kết quả.', 'success');
    }

    // =====================================================================
    // BATCH REDACTION — xử lý hàng loạt ảnh/PDF 100% trên trình duyệt
    //  • Web Worker pool: quét QR, hợp nhất vùng, che (đen/pixelate/mờ), mã hóa ảnh (tước EXIF), dựng PDF flatten
    //  • Luồng chính: render PDF (pdf.js), nhận diện mặt (FaceDetector / MediaPipe), OCR (Tesseract chạy trong Worker riêng của nó)
    //  • Kết quả đóng gói bằng JSZip, không file nào được tải lên máy chủ
    // =====================================================================
    function batchWorkerMain(self, importScripts) {
      let jsqrOk = false;
      try { importScripts('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js'); jsqrOk = typeof jsQR === 'function'; } catch (e) { }
      const SOLID = '#07080C', PRI = { face: 3, qr: 2, pii: 1 };

      function pad(b, k) {
        const m = Math.max(b.w, b.h); let px, py;
        if (b.kind === 'face') { px = b.w * .15; py = b.h * .22; }
        else if (b.kind === 'qr') { px = py = m * .08 + 4; }
        else { px = Math.max(3, b.h * .2); py = Math.max(3, b.h * .18); }
        k = k || 1; px *= k; py *= k;
        return { kind: b.kind, x: b.x - px, y: b.y - py, w: b.w + 2 * px, h: b.h + 2 * py };
      }
      function clampBox(b, W, H) {
        const x0 = Math.max(0, Math.floor(b.x)), y0 = Math.max(0, Math.floor(b.y));
        const x1 = Math.min(W, Math.ceil(b.x + b.w)), y1 = Math.min(H, Math.ceil(b.y + b.h));
        return { kind: b.kind, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
      }
      function mergeBoxes(list) {
        const bx = list.map(b => Object.assign({}, b));
        let changed = true;
        while (changed) {
          changed = false;
          for (let i = 0; i < bx.length && !changed; i++) {
            for (let j = i + 1; j < bx.length; j++) {
              const a = bx[i], b = bx[j];
              if (a.x <= b.x + b.w + 2 && b.x <= a.x + a.w + 2 && a.y <= b.y + b.h + 2 && b.y <= a.y + a.h + 2) {
                const x0 = Math.min(a.x, b.x), y0 = Math.min(a.y, b.y), x1 = Math.max(a.x + a.w, b.x + b.w), y1 = Math.max(a.y + a.h, b.y + b.h);
                bx[i] = { kind: PRI[a.kind] >= PRI[b.kind] ? a.kind : b.kind, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
                bx.splice(j, 1); changed = true; break;
              }
            }
          }
        }
        return bx;
      }

      async function detectQR(bmp) {
        const out = [], W = bmp.width, H = bmp.height;
        try {
          if (typeof BarcodeDetector !== 'undefined') {
            const d = new BarcodeDetector();
            (await d.detect(bmp)).forEach(c => out.push({ kind: 'qr', x: c.boundingBox.x, y: c.boundingBox.y, w: c.boundingBox.width, h: c.boundingBox.height }));
          }
        } catch (e) { }
        if (jsqrOk) {
          const s1 = Math.min(1, 2000 / Math.max(W, H));
          for (const sc of [s1, s1 * .5]) {
            const w = Math.max(40, Math.round(W * sc)), h = Math.max(40, Math.round(H * sc));
            const cv = new OffscreenCanvas(w, h); let cx = cv.getContext('2d', { willReadFrequently: true });
            cx.drawImage(bmp, 0, 0, w, h);
            const img = cx.getImageData(0, 0, w, h); cv.width = 0; cv.height = 0; cx = null;
            for (let k = 0; k < 8; k++) { // tìm nhiều mã: tìm 1 mã, tô trắng, quét tiếp
              const code = jsQR(img.data, w, h, { inversionAttempts: 'attemptBoth' });
              if (!code) break;
              const L = code.location, xs = [L.topLeftCorner.x, L.topRightCorner.x, L.bottomLeftCorner.x, L.bottomRightCorner.x], ys = [L.topLeftCorner.y, L.topRightCorner.y, L.bottomLeftCorner.y, L.bottomRightCorner.y];
              const x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), x1 = Math.max.apply(null, xs), y1 = Math.max.apply(null, ys);
              out.push({ kind: 'qr', x: x0 / sc, y: y0 / sc, w: (x1 - x0) / sc, h: (y1 - y0) / sc });
              const m = Math.round(Math.max(x1 - x0, y1 - y0) * .1) + 2;
              for (let yy = Math.max(0, Math.floor(y0) - m); yy < Math.min(h, Math.ceil(y1) + m); yy++) {
                for (let xx = Math.max(0, Math.floor(x0) - m); xx < Math.min(w, Math.ceil(x1) + m); xx++) { const p = (yy * w + xx) * 4; img.data[p] = img.data[p + 1] = img.data[p + 2] = 255; img.data[p + 3] = 255; }
              }
            }
          }
        }
        return out;
      }

      function rngW(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
      let noiseTile = null;
      function noisePat(c) {
        if (!noiseTile) { noiseTile = new OffscreenCanvas(128, 128); const x = noiseTile.getContext('2d'), id = x.createImageData(128, 128), r = rngW(20260); for (let i = 0; i < id.data.length; i += 4) { const v = Math.floor(r() * 255), g = v < 110 ? v * .5 : v; id.data[i] = g; id.data[i + 1] = g; id.data[i + 2] = Math.min(255, g + 12); id.data[i + 3] = 255; } x.putImageData(id, 0, 0); }
        return c.createPattern(noiseTile, 'repeat');
      }
      function shrink(src, sx, sy, sw, sh, tw, th) {
        let cw = sw, ch = sh, cur = new OffscreenCanvas(cw, ch); cur.getContext('2d').drawImage(src, sx, sy, sw, sh, 0, 0, cw, ch);
        while (cw > tw * 2 || ch > th * 2) { const nw = Math.max(tw, Math.ceil(cw / 2)), nh = Math.max(th, Math.ceil(ch / 2)), n = new OffscreenCanvas(nw, nh), nc = n.getContext('2d'); nc.imageSmoothingQuality = 'high'; nc.drawImage(cur, 0, 0, cw, ch, 0, 0, nw, nh); cur = n; cw = nw; ch = nh; }
        if (cw !== tw || ch !== th) { const f = new OffscreenCanvas(tw, th); f.getContext('2d').drawImage(cur, 0, 0, cw, ch, 0, 0, tw, th); cur = f; }
        return cur;
      }
      const LABELS = { face: ['KHUÔN MẶT', '#FB7185'], qr: ['MÃ QR', '#FBBF24'], pii: ['ĐÃ CHE', '#818CF8'] };
      function maskBox(c, src, b, o) {
        const style = (o.styles && o.styles[b.kind]) || o.style || 'black', t = Math.min(1, Math.max(.05, (+o.intensity || 100) / 100));
        const x = Math.round(b.x), y = Math.round(b.y), w = Math.round(b.w), h = Math.round(b.h), md = Math.min(w, h), al = 1; // kiểu đặc luôn che kín, không bao giờ trong suốt
        if (w <= 2 || h <= 2) return;
        c.save(); c.beginPath();
        if (o.shape === 'ellipse') c.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); else if (o.shape === 'round' && c.roundRect) c.roundRect(x, y, w, h, md * .22); else c.rect(x, y, w, h);
        c.clip();
        const txt = (s, col) => { let fs = Math.max(9, Math.floor(md * .5)); c.font = `700 ${fs}px Inter,sans-serif`; while (c.measureText(s).width > w - 10 && fs > 7) { fs--; c.font = `700 ${fs}px Inter,sans-serif`; } c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x + w / 2, y + h / 2); };
        if (style === 'pixelate') {
          const k = Math.max(4, md * (.08 + .5 * t)), sw = Math.max(1, Math.round(w / k)), sh = Math.max(1, Math.round(h / k));
          c.imageSmoothingEnabled = false; c.drawImage(shrink(src, x, y, w, h, sw, sh), 0, 0, sw, sh, x, y, w, h); c.imageSmoothingEnabled = true;
        } else if (style === 'blur' || style === 'frost' || style === 'noise') {
          const k = style === 'frost' ? Math.min(1, t * .8 + .2) : style === 'noise' ? .8 : t, p = Math.max(3, md * (.05 + .4 * k)), bw = Math.max(2, Math.round(w / p)), bh = Math.max(2, Math.round(h / p));
          c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(shrink(src, x, y, w, h, bw, bh), 0, 0, bw, bh, x, y, w, h);
          if (style === 'frost') { c.fillStyle = `rgba(226,232,255,${.18 + .32 * t})`; c.fillRect(x, y, w, h); c.globalAlpha = .08 + .14 * t; c.fillStyle = noisePat(c); c.fillRect(x, y, w, h); c.globalAlpha = 1; c.strokeStyle = 'rgba(255,255,255,.45)'; c.strokeRect(x + .5, y + .5, w - 1, h - 1); }
          if (style === 'noise') { c.globalAlpha = Math.min(1, .35 + .65 * t); c.fillStyle = noisePat(c); c.fillRect(x, y, w, h); c.globalAlpha = 1; }
        } else {
          const bg = rgb => { c.fillStyle = `rgba(${rgb},${al})`; c.fillRect(x, y, w, h); };
          if (style === 'stripe') { bg('17,21,34'); c.globalAlpha = al; c.strokeStyle = '#F59E0B'; c.lineWidth = Math.max(4, md * .14); const st = c.lineWidth * 2.2; for (let d = -h; d < w + h; d += st) { c.beginPath(); c.moveTo(x + d, y); c.lineTo(x + d - h, y + h); c.stroke(); } c.globalAlpha = 1; }
          else if (style === 'label') { const L = LABELS[b.kind] || LABELS.pii; bg('12,16,30'); c.fillStyle = L[1]; c.fillRect(x, y, Math.max(4, md * .12), h); txt(L[0], '#F8FAFC'); }
          else if (style === 'dots') { bg('10,12,20'); txt('•'.repeat(Math.min(40, Math.max(4, Math.round(w / (md * .35))))), '#94A3B8'); }
          else if (style === 'emoji') { bg('15,18,28'); const fs = Math.max(16, Math.floor(md * .76)); c.font = `${fs}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(o.emoji || '😎', x + w / 2, y + h / 2 + fs * .05); }
          else { c.fillStyle = SOLID; c.fillRect(x, y, w, h); }
          if (style !== 'black') { c.strokeStyle = 'rgba(255,255,255,.12)'; c.strokeRect(x + .5, y + .5, w - 1, h - 1); }
        }
        c.restore();
      }

      async function processImage(m) {
        const bmp = m.bitmap, W = bmp.width, H = bmp.height, o = m.opts;
        let cv = null, ctx = null;
        try {
          let found = (m.regions || []).filter(r => r && r.w > 0 && r.h > 0).map(r => ({ kind: r.kind, x: r.x, y: r.y, w: r.w, h: r.h }));
          if (o.qr) found = found.concat(await detectQR(bmp));
          const counts = {};
          ['face', 'qr', 'pii'].forEach(k => { counts[k] = mergeBoxes(found.filter(b => b.kind === k)).length; });
          const boxes = mergeBoxes(found.map(b => pad(b, o.padK)).map(b => clampBox(b, W, H)).filter(b => b.w > 2 && b.h > 2));
          cv = new OffscreenCanvas(W, H); ctx = cv.getContext('2d');
          if (o.mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); }
          ctx.drawImage(bmp, 0, 0);
          boxes.forEach(b => maskBox(ctx, bmp, b, o));
          bmp.close(); // đã vẽ xong, không còn dùng bitmap nguồn
          if (o.preview) return { bitmap: cv.transferToImageBitmap(), w: W, h: H, counts, boxes: boxes.length }; // xem thử: không cần mã hóa file
          // convertToBlob mã hóa lại từ điểm ảnh -> không còn EXIF/GPS/ICC/thumbnail; vùng đã che bị ghi đè trước khi mã hóa
          const blob = await cv.convertToBlob({ type: o.mime, quality: o.quality });
          // Trả về Blob (không đọc thành ArrayBuffer): trình duyệt có thể giữ dữ liệu ngoài heap JS
          return { blob, w: W, h: H, counts, boxes: boxes.length };
        } finally {
          // Luôn giải phóng, kể cả khi detectQR / convertToBlob ném lỗi
          try { bmp.close(); } catch (e) { }
          if (cv) { cv.width = 0; cv.height = 0; }
          ctx = null; cv = null;
        }
      }

      // Bộ ghi PDF tối giản: mỗi trang chỉ là 1 ảnh JPEG — không font, không text, không chú thích, không form, không metadata.
      function buildPdf(pages) {
        const enc = new TextEncoder(), parts = []; let off = 0; const xref = [];
        const put = d => { const u = typeof d === 'string' ? enc.encode(d) : d; parts.push(u); off += (u instanceof Blob ? u.size : u.length); };
        const obj = (num, fn) => { xref[num] = off; put(num + ' 0 obj\n'); fn(); put('\nendobj\n'); };
        const n = pages.length, total = 2 + 3 * n;
        put('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
        obj(1, () => put('<< /Type /Catalog /Pages 2 0 R >>'));
        obj(2, () => put('<< /Type /Pages /Kids [' + pages.map((_, i) => (5 + 3 * i) + ' 0 R').join(' ') + '] /Count ' + n + ' >>'));
        pages.forEach((p, i) => {
          const jpg = p.blob, im = 3 + 3 * i, ct = 4 + 3 * i, pg = 5 + 3 * i; // jpg là Blob: chỉ cần .size, không đọc nội dung
          const pw = p.pw.toFixed(2), ph = p.ph.toFixed(2), content = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
          obj(im, () => { put('<< /Type /XObject /Subtype /Image /Width ' + p.w + ' /Height ' + p.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.size + ' >>\nstream\n'); put(jpg); put('\nendstream'); });
          obj(ct, () => put('<< /Length ' + content.length + ' >>\nstream\n' + content + '\nendstream'));
          obj(pg, () => put('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 ' + im + ' 0 R >> >> /Contents ' + ct + ' 0 R >>'));
        });
        const xpos = off; let x = 'xref\n0 ' + (total + 1) + '\n0000000000 65535 f \n';
        for (let i = 1; i <= total; i++) x += String(xref[i]).padStart(10, '0') + ' 00000 n \n';
        put(x + 'trailer\n<< /Size ' + (total + 1) + ' /Root 1 0 R >>\nstartxref\n' + xpos + '\n%%EOF\n');
        return new Blob(parts, { type: 'application/pdf' }); // ghép tham chiếu Blob, không copy toàn bộ vào một buffer
      }

      self.onmessage = async (e) => {
        const m = e.data;
        try {
          if (m.type === 'process') { const r = await processImage(m); self.postMessage(Object.assign({ type: 'done', id: m.id }, r)); }
          else if (m.type === 'pdf') { self.postMessage({ type: 'pdfdone', id: m.id, blob: buildPdf(m.pages) }); }
        } catch (err) { self.postMessage({ type: 'error', id: m.id, message: String((err && err.message) || err) }); }
      };
      self.postMessage({ type: 'ready' });
    }

    // Chạy cùng mã worker ngay trên luồng chính (dự phòng khi trình duyệt/máy chủ chặn Web Worker từ Blob URL)
    function batchInlineWorker() {
      const fake = { onmessage: null, postMessage: d => setTimeout(() => { if (w.onmessage) w.onmessage({ data: d }); }, 0) };
      const w = {
        onmessage: null, onerror: null,
        postMessage(msg) { setTimeout(() => { try { if (fake.onmessage) Promise.resolve(fake.onmessage({ data: msg })).catch(err => { if (w.onerror) w.onerror({ message: String((err && err.message) || err) }); }); } catch (err) { if (w.onerror) w.onerror({ message: String((err && err.message) || err) }); } }, 0); },
        terminate() { w.onmessage = null; fake.onmessage = null; }
      };
      batchWorkerMain(fake, () => { });
      return w;
    }
    class BatchPool {
      constructor(n) {
        this.url = URL.createObjectURL(new Blob(['(' + batchWorkerMain.toString() + ')(self, u => importScripts(u))'], { type: 'text/javascript' }));
        this.seq = 0; this.pending = new Map(); this.closed = false; this.workers = []; this.inline = false;
        this.readyP = this._start(n);
      }
      _wire(w) {
        w.inflight = 0;
        w.onmessage = ev => {
          const d = ev.data || {};
          if (d.type === 'ready') { if (w.onready) w.onready(); return; }
          const p = this.pending.get(d.id); if (!p) return; this.pending.delete(d.id); w.inflight--; d.type === 'error' ? p.rej(new Error(d.message)) : p.res(d);
        };
        w.onerror = ev => {
          if (ev && ev.preventDefault) ev.preventDefault();
          const err = new Error((ev && ev.message) || 'Worker bị lỗi');
          if (w.onfail) w.onfail(err);
          this.pending.forEach((p, id) => { if (p.w === w) { this.pending.delete(id); p.rej(err); } }); w.inflight = 0;
        };
        return w;
      }
      async _start(n) {
        try {
          const ws = Array.from({ length: n }, () => this._wire(new Worker(this.url)));
          this.workers = ws;
          await Promise.all(ws.map(w => new Promise((res, rej) => {
            const t = setTimeout(() => rej(new Error('Worker không phản hồi sau 8 giây')), 8000);
            w.onready = () => { clearTimeout(t); res(); }; w.onfail = e => { clearTimeout(t); rej(e); };
          })));
        } catch (e) {
          console.warn('Web Worker không khởi động được, chuyển sang chạy trên luồng chính:', e);
          this.workers.forEach(w => { try { w.terminate(); } catch (_) { } });
          this.inline = true; this.workers = Array.from({ length: n }, () => this._wire(batchInlineWorker()));
        }
      }
      run(msg, transfer) {
        if (this.closed) return Promise.reject(new Error('Đã hủy'));
        const w = this.workers.reduce((a, b) => (b.inflight < a.inflight ? b : a)), id = ++this.seq; msg.id = id; w.inflight++;
        return new Promise((res, rej) => { this.pending.set(id, { res, rej, w }); w.postMessage(msg, transfer || []); });
      }
      terminate() {
        if (this.closed) return; this.closed = true; // gọi nhiều lần (Hủy + finally) vẫn an toàn
        this.workers.forEach(w => w.terminate()); URL.revokeObjectURL(this.url); this.url = null; // thu hồi ObjectURL của Worker
        this.pending.forEach(p => p.rej(new Error('Đã hủy'))); this.pending.clear();
      }
    }

    // ---------------------------------------------------------------- trạng thái & tiện ích
    const BATCH_LIMITS = { fileBytes: 150 * 1024 * 1024, pdfPages: 400 };
    const batchState = { items: [], running: false, cancel: false, zipBlob: null, zipName: '', pool: null, ocr: null, seq: 0, t0: 0, uiQueued: false, warned: {} };
    function batchFmt(n) { return n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB'; }
    function batchSafeName(s) { return String(s).replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '_').trim().slice(0, 80) || 'file'; }
    function batchCsv(v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; }

    function batchPiiMatches(str) {
      const out = [], low = str.toLowerCase();
      (Array.isArray(vaultItems) ? vaultItems : []).forEach(v => {
        const val = String(v && v.value || '').trim(); if (val.length < 3) return;
        const nd = val.toLowerCase(); let i = 0;
        while ((i = low.indexOf(nd, i)) >= 0) { out.push({ start: i, end: i + nd.length }); i += nd.length; }
      });
      (Array.isArray(PII_RULES) ? PII_RULES : []).filter(r => r.enabled).forEach(r => {
        const re = new RegExp(r.regex.source, r.regex.flags.includes('g') ? r.regex.flags : r.regex.flags + 'g'); let m;
        while ((m = re.exec(str))) { if (!m[0]) { re.lastIndex++; continue; } out.push({ start: m.index, end: m.index + m[0].length }); }
      });
      return out;
    }
    // PDF có lớp text: lấy vị trí chính xác từng đoạn khớp PII (không cần OCR)
    async function batchTextLayerRegions(page, vp) {
      const tc = await page.getTextContent(), regions = [], flat = []; let count = 0;
      for (const it of tc.items) {
        const str = it.str; if (!str || !str.trim()) continue; count++;
        const ms = batchPiiMatches(str);
        const t = pdfjsLib.Util.transform(vp.transform, it.transform), ux = t[0], uy = t[1], hx = t[2], hy = t[3];
        const fh = Math.hypot(hx, hy) || 10, w = (it.width || str.length * fh * .5 / vp.scale) * vp.scale, dl = Math.hypot(ux, uy) || 1, dx = ux / dl * w, dy = uy / dl * w;
        if (Math.abs(uy) < Math.abs(ux) * .05) flat.push({ str, x: t[4], y: t[5] - fh * .8, w, h: fh * .98 });
        ms.forEach(m => {
          const a = m.start / str.length, b = m.end / str.length;
          const p0x = t[4] + dx * a - hx * .2, p0y = t[5] + dy * a - hy * .2, p1x = t[4] + dx * b - hx * .2, p1y = t[5] + dy * b - hy * .2;
          const xs = [p0x, p1x, p0x + hx * 1.3, p1x + hx * 1.3], ys = [p0y, p1y, p0y + hy * 1.3, p1y + hy * 1.3];
          const x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys);
          regions.push({ kind: 'pii', x: x0, y: y0, w: Math.max.apply(null, xs) - x0, h: Math.max.apply(null, ys) - y0 });
        });
      }
      PXR.analyze(PXR.fromPdf(flat), vaultItems).forEach(h => { const b = PXR.boxOf(h.words); regions.push({ kind: 'pii', x: b.x - b.h * .55, y: b.y, w: b.w + b.h * 1.1, h: b.h }); });
      return { regions, count };
    }
    function batchOcrRegions(data) {
      return PXR.analyze(PXR.fromTess(data), vaultItems).map(h => { const b = PXR.boxOf(h.words); return { kind: 'pii', x: b.x, y: b.y, w: b.w, h: b.h }; });
    }
    function batchOcrRegionsOld(data) {
      const out = [], uni = bs => ({ x: Math.min.apply(null, bs.map(b => b.x0)), y: Math.min.apply(null, bs.map(b => b.y0)), x1: Math.max.apply(null, bs.map(b => b.x1)), y1: Math.max.apply(null, bs.map(b => b.y1)) });
      const push = b => out.push({ kind: 'pii', x: b.x, y: b.y, w: b.x1 - b.x, h: b.y1 - b.y });
      (data.lines || []).forEach(line => {
        const txt = (line.text || '').trim(); if (txt.length < 4) return;
        const words = (line.words || []).filter(w => w.text && w.text.trim());
        let str = '', spans = []; words.forEach(w => { if (str) str += ' '; spans.push({ s: str.length, e: str.length + w.text.length, w }); str += w.text; });
        let hit = false;
        batchPiiMatches(str).forEach(m => { const ws = spans.filter(sp => sp.s < m.end && sp.e > m.start).map(sp => sp.w.bbox); if (ws.length) { push(uni(ws)); hit = true; } });
        if (hit) return;
        const cat = classifyText(txt); if (!cat) return; // dòng có nhãn nhạy cảm (SĐT:, CCCD:, STK:…) -> che phần giá trị phía sau
        const ci = words.findIndex(w => /:/.test(w.text)), rest = ci >= 0 ? words.slice(ci + 1) : [];
        if (rest.length) push(uni(rest.map(w => w.bbox))); else if (ci < 0 && line.bbox) push(uni([line.bbox]));
      });
      return out;
    }
    async function batchEnsureOcr(n) {
      if (!window.Tesseract) throw new Error('Tesseract chưa tải');
      if (!batchState.ocr) {
        batchState.ocr = (async () => {
          const tries = ['vie+eng', 'eng'];
          let lastErr = null;
          for (const lang of tries) {
            try {
              const sch = Tesseract.createScheduler();
              for (let i = 0; i < n; i++) sch.addWorker(await Tesseract.createWorker(lang, 1, TESS_OPTS));
              if (lang === 'eng') showToast('Không tải được dữ liệu OCR tiếng Việt — đang dùng OCR tiếng Anh (vẫn che được số, email…).', 'warn');
              return sch;
            } catch (e) { lastErr = e; console.warn('OCR thử lại với nguồn khác:', lang, e); }
          }
          throw lastErr || new Error('Không khởi tạo được OCR');
        })().catch(e => { batchState.ocr = null; throw e; });
      }
      return batchState.ocr;
    }

    // Vùng nhạy cảm đã biết của file mẫu (do bộ tạo mẫu vẽ ra) — đảm bảo ảnh/PDF mẫu luôn được che dù OCR/AI không tải được
    const BATCH_KNOWN = new WeakMap();
    function batchKnownRegions(file, pageIdx, W, H, opts) {
      const k = BATCH_KNOWN.get(file); if (!k) return [];
      const sx = W / k.w, sy = H / k.h;
      return (k.pages[pageIdx] || []).map(r => ({ kind: r.cat === 'face' ? 'face' : r.cat === 'qr' ? 'qr' : 'pii', x: r.x * sx, y: r.y * sy, w: r.w * sx, h: r.h * sy }))
        .filter(r => (r.kind === 'face' && opts.face) || (r.kind === 'qr' && opts.qr) || (r.kind === 'pii' && opts.pii));
    }

    // ---------------------------------------------------------------- giao diện
    function batchDragOver(e) { e.preventDefault(); gE('batch-drop').classList.add('border-indigo-400', 'bg-indigo-500/10'); }
    function batchDragLeave() { gE('batch-drop').classList.remove('border-indigo-400', 'bg-indigo-500/10'); }
    function batchDrop(e) { e.preventDefault(); batchDragLeave(); batchCheckAdd([...((e.dataTransfer && e.dataTransfer.files) || [])]); }
    function batchPick(e) { const l = [...e.target.files]; e.target.value = ''; batchCheckAdd(l); }
    async function batchCheckAdd(l) { const ok = []; for (const f of l) { const bad = await PCF.checkFile(f, true); if (bad) showToast(bad, 'warn'); else ok.push(f); } if (ok.length) batchAddFiles(ok); }

    function batchAddFiles(list) {
      if (batchState.running) { showToast('Đang xử lý, hãy đợi xong hoặc bấm Hủy trước khi thêm file.', 'warn'); return; }
      if (batchState.zipBlob) batchReset(true);
      let skipped = 0, added = 0;
      Array.from(list || []).forEach(f => {
        const pdf = /\.pdf$/i.test(f.name) || f.type === 'application/pdf';
        const img = /^image\/(jpeg|png|webp|bmp|gif)$/i.test(f.type) || /\.(jpe?g|png|webp|bmp|gif)$/i.test(f.name);
        if (!pdf && !img) { skipped++; return; }
        if (f.size > BATCH_LIMITS.fileBytes) { skipped++; showToast(`${f.name}: vượt giới hạn ${batchFmt(BATCH_LIMITS.fileBytes)}.`, 'warn'); return; }
        if (batchState.items.some(i => i.file.name === f.name && i.file.size === f.size && i.file.lastModified === f.lastModified)) return;
        batchState.items.push({ id: ++batchState.seq, file: f, kind: pdf ? 'pdf' : 'image', status: 'queued', progress: 0, pages: pdf ? 0 : 1, counts: { face: 0, qr: 0, pii: 0 }, note: '', failed: false });
        added++;
      });
      if (skipped) showToast(`Bỏ qua ${skipped} file không hỗ trợ (chỉ nhận JPG, PNG, WebP, BMP, GIF, PDF).`, 'warn');
      batchRenderList(); batchUpdateGlobal();
    }
    function batchRemove(id) { if (batchState.running) return; batchState.items = batchState.items.filter(i => i.id !== id); batchRenderList(); batchUpdateGlobal(); }
    const BATCH_STATUS = { queued: ['Đang chờ', 'text-slate-400 bg-white/5'], running: ['Đang xử lý', 'text-indigo-200 bg-indigo-500/20'], done: ['Hoàn tất', 'text-emerald-300 bg-emerald-500/15'], error: ['Lỗi', 'text-rose-300 bg-rose-500/15'], cancelled: ['Đã hủy', 'text-amber-200 bg-amber-500/15'] };

    function batchRenderList() {
      const box = gE('batch-list'); if (!box) return;
      const its = batchState.items;
      gE('batch-empty').classList.toggle('hidden', its.length > 0);
      gE('batch-count').textContent = its.length ? `${its.length} file • ${batchFmt(its.reduce((s, i) => s + i.file.size, 0))}` : '';
      box.innerHTML = its.map(it => `<div id="brow-${it.id}" class="brow"><div class="between"><span class="bname" title="${escapeHtml(it.file.name)}">${escapeHtml(it.file.name)}</span><span class="row"><small>${batchFmt(it.file.size)}</small><span class="b-status"></span><button type="button" data-h-click="h49" data-a="${hA([it.id])}" class="b-rm icon-b" aria-label="Bỏ khỏi danh sách">${svgIcon('x')}</button></span></div><div class="track"><div class="b-bar" style="width:0%"></div></div><div class="b-note hint"></div></div>`).join('');
      its.forEach(batchUpdateRow);
    }
    function batchUpdateRow(it) {
      const row = gE('brow-' + it.id); if (!row) return;
      const [label, cls] = BATCH_STATUS[it.status] || BATCH_STATUS.queued, st = row.querySelector('.b-status');
      st.textContent = label; st.className = 'b-status px-2 py-0.5 rounded-full text-[10px] whitespace-nowrap ' + cls;
      row.querySelector('.b-bar').style.width = Math.round((it.status === 'done' ? 1 : it.progress) * 100) + '%';
      const c = it.counts, nt = row.querySelector('.b-note');
      const cnt = `${c.face} mặt • ▦ ${c.qr} QR • 🔤 ${c.pii} PII`;
      let live = '';
      if (it.status === 'running') {
        const doneU = (it.unitP || []).filter(v => v >= 1).length, pct = Math.round((it.progress || 0) * 100);
        live = (it.kind === 'pdf' && it.pages > 1 ? `Trang ${it.curPage || 1}/${it.pages} (xong ${doneU}) • ` : '') + (it.stage ? it.stage + ' • ' : '') + `${pct}% • `;
      }
      nt.textContent = it.note || (it.status === 'done' || it.status === 'running' ? `${live}${it.status === 'done' && it.pages ? it.pages + ' trang • ' : ''}${cnt}` : '');
      nt.className = 'b-note text-[11px] min-h-[14px] ' + (it.status === 'error' ? 'text-rose-300' : 'text-slate-500');
      row.querySelector('.b-rm').classList.toggle('hidden', batchState.running);
    }
    function batchScheduleUi() {
      if (batchState.uiQueued) return; batchState.uiQueued = true;
      requestAnimationFrame(() => { batchState.uiQueued = false; batchState.items.forEach(batchUpdateRow); batchUpdateGlobal(); });
    }
    function batchUpdateGlobal(label) {
      const its = batchState.items, n = its.length || 1;
      const p = its.reduce((s, i) => s + (i.status === 'done' || i.status === 'error' ? 1 : i.progress), 0) / n;
      const pct = batchState.zipBlob ? 100 : Math.min(99, Math.round(p * 100));
      const bar = gE('batch-bar'); if (bar) bar.style.width = (its.length ? (batchState.zipBlob ? 100 : pct) : 0) + '%';
      const pl = gE('batch-pct'); if (pl) { const fin2 = its.filter(i => i.status === 'done' || i.status === 'error').length; pl.textContent = its.length ? pct + '%' + (batchState.running ? ` • ${fin2}/${its.length} file` : '') : ''; }
      let msg = label;
      if (!msg && batchState.running) {
        const fin = its.filter(i => i.status === 'done' || i.status === 'error').length, el = (Date.now() - batchState.t0) / 1000;
        const c = batchState.cur, ci = c && c.item; msg = (c ? `[File ${c.fi}/${its.length}] ${c.name}${c.kind === 'pdf' && c.total > 1 ? ` • trang ${c.n}/${c.total}` : ''} • ${c.stage}${ci ? ` (${Math.round((ci.progress || 0) * 100)}%)` : ''} — ` : '') + `đã xong ${fin}/${its.length} file`; if (p > .05) msg += ` • còn khoảng ${Math.max(1, Math.round(el * (1 - p) / p))}s`;
      }
      const st = gE('batch-status'); if (st && msg !== undefined) st.textContent = msg || '';
    }
    function batchSetBusyUi(on) {
      ['batch-start'].forEach(id => { const b = gE(id); if (b) { b.disabled = on; b.classList.toggle('opacity-50', on); } });
      gE('batch-cancel').classList.toggle('hidden', !on);
      gE('batch-clear').classList.toggle('hidden', on);
      gE('batch-opts').classList.toggle('pointer-events-none', on); gE('batch-opts').classList.toggle('opacity-60', on);
    }
    function batchReadOpts() {
      return {
        face: gE('batch-opt-face').checked, qr: gE('batch-opt-qr').checked, pii: gE('batch-opt-pii').checked, ocr: gE('batch-opt-ocr').checked,
        style: gE('batch-style').value, styles: gE('batch-style-split').checked ? { face: gE('batch-style-face').value, qr: gE('batch-style-qr').value, pii: gE('batch-style-pii').value } : null,
        intensity: +gE('batch-intensity').value, shape: gE('batch-shape').value, padK: +gE('batch-pad').value, emoji: gE('batch-emoji').value, quality: +gE('batch-quality').value, maxSide: +gE('batch-maxside').value,
        pdfScale: +gE('batch-pdfscale').value, keepPng: gE('batch-keeppng').checked, report: gE('batch-report').checked
      };
    }

    // ---------------------------------------------------------------- vòng xử lý
    function batchStage(it, n, text) {
      const S = batchState; it.stage = text; it.curPage = n; S.cur = { fi: S.items.indexOf(it) + 1, name: it.file.name, n, total: it.pages, kind: it.kind, stage: text, item: it }; batchScheduleUi();
    }
    function batchSetUnitProgress(it, idx, p) {
      if (!it.unitP) it.unitP = new Array(Math.max(1, it.pages)).fill(0);
      it.unitP[idx] = Math.max(it.unitP[idx] || 0, p);
      it.progress = it.unitP.reduce((a, b) => a + b, 0) / it.unitP.length; batchScheduleUi();
    }
    function batchFailItem(it, msg, ctx) {
      if (it.failed) return; it.failed = true; it.stage = ''; it.status = 'error'; it.note = msg; it.progress = 1; it.pageRes = null; it.result = null;
      if (it.pdf) { try { it.pdf.destroy(); } catch { } it.pdf = null; }
      if (ctx) ctx.report.push([it.file.name, it.kind, it.pages, 0, 0, 0, 0, '', '', '', 'LỖI: ' + msg]);
      batchScheduleUi();
    }
    // Giải phóng mọi thứ một item còn giữ (PDF của pdf.js, Blob từng trang, kết quả ảnh)
    function batchReleaseItem(it) {
      if (it.pdf) { try { it.pdf.destroy(); } catch { } it.pdf = null; }
      it.pageRes = null; it.result = null;
    }
    const batchYield = () => new Promise(r => setTimeout(r, 0)); // nhường luồng chính cho GC/UI giữa hai đơn vị

    // Xử lý đúng MỘT đơn vị (1 ảnh hoặc 1 trang PDF). Mọi canvas/bitmap tạm đều được giải phóng trong finally.
    async function batchProcessUnit(u, opts, ctx) {
      const it = u.item, setP = p => batchSetUnitProgress(it, u.idx, p);
      batchStage(it, u.n || 1, u.kind === 'image' ? 'Đọc ảnh' : 'Render trang PDF');
      let bitmap = null, regions = [], textItems = 0, pw = 0, ph = 0;
      try {
        if (u.kind === 'image') {
          bitmap = await createImageBitmap(it.file);
          if (opts.maxSide && Math.max(bitmap.width, bitmap.height) > opts.maxSide) {
            const k = opts.maxSide / Math.max(bitmap.width, bitmap.height);
            const nb = await createImageBitmap(bitmap, { resizeWidth: Math.round(bitmap.width * k), resizeHeight: Math.round(bitmap.height * k), resizeQuality: 'high' });
            bitmap.close(); bitmap = nb;
          }
          if (bitmap.width * bitmap.height > 1.2e8) throw new Error('Ảnh quá lớn (>120 megapixel). Hãy chọn giới hạn cạnh dài nhỏ hơn.');
          regions = regions.concat(batchKnownRegions(it.file, 0, bitmap.width, bitmap.height, opts));
        } else {
          let page = null, cv = null, c2 = null;
          try {
            page = await it.pdf.getPage(u.n); const v1 = page.getViewport({ scale: 1 }); pw = v1.width; ph = v1.height;
            let sc = opts.pdfScale; if (pw * ph * sc * sc > 40e6) sc = Math.sqrt(40e6 / (pw * ph));
            const vp = page.getViewport({ scale: sc });
            cv = document.createElement('canvas'); cv.width = Math.ceil(vp.width); cv.height = Math.ceil(vp.height);
            c2 = cv.getContext('2d'); c2.fillStyle = '#fff'; c2.fillRect(0, 0, cv.width, cv.height);
            const rp = { canvasContext: c2, viewport: vp }; if (window.pdfjsLib && pdfjsLib.AnnotationMode) rp.annotationMode = pdfjsLib.AnnotationMode.ENABLE_STORAGE;
            await page.render(rp).promise;
            if (opts.pii) { batchStage(it, u.n, 'Quét text layer'); const t = await batchTextLayerRegions(page, vp); regions = t.regions; textItems = t.count; }
            regions = regions.concat(batchKnownRegions(it.file, u.n - 1, cv.width, cv.height, opts));
            bitmap = await createImageBitmap(cv);
          } finally {
            if (cv) { cv.width = 0; cv.height = 0; } c2 = null; cv = null; // canvas render PDF: giải phóng kể cả khi lỗi
            if (page) { try { page.cleanup(); } catch { } }
          }
        }
        setP(.15);
        const needOcr = opts.pii && opts.ocr && !ctx.ocrOff && (u.kind === 'image' || textItems < 5);
        if (opts.pii && opts.ocr && ctx.ocrOff && (u.kind === 'image' || textItems < 5) && !BATCH_KNOWN.has(it.file)) it.warn = (/Khuôn mặt/.test(it.warn || '') ? 'Khuôn mặt CHƯA được quét, ' : '') + 'OCR không khả dụng nên chữ nhạy cảm CHƯA được che';
        if (opts.face || needOcr) {
          let ac = null, actx = null;
          try {
            const k = Math.min(1, 2600 / Math.max(bitmap.width, bitmap.height));
            ac = document.createElement('canvas'); ac.width = Math.max(1, Math.round(bitmap.width * k)); ac.height = Math.max(1, Math.round(bitmap.height * k));
            actx = ac.getContext('2d'); actx.drawImage(bitmap, 0, 0, ac.width, ac.height);
            if (opts.face) {
              batchStage(it, u.n || 1, 'Nhận diện khuôn mặt');
              try { const fc = await detectFacesHybrid(ac); if (fc.failed) throw new Error('chưa quét được khuôn mặt'); fc.forEach(b => regions.push({ kind: 'face', x: b.x / k, y: b.y / k, w: b.w / k, h: b.h / k })); }
              catch (e) { console.warn('Batch face', e); if (!BATCH_KNOWN.has(it.file)) it.warn = 'Khuôn mặt CHƯA được quét'; }
            }
            setP(.4);
            if (needOcr) {
              try {
                batchStage(it, u.n || 1, 'OCR (lần đầu có thể lâu do tải dữ liệu)'); const rs = await PXR.detect(ac, { quiet: true }); if (rs.failed) throw new Error('chưa đọc được chữ');
                rs.forEach(r => regions.push({ kind: 'pii', x: r.x / k, y: r.y / k, w: r.w / k, h: r.h / k }));
              } catch (e) { console.warn('Batch OCR', e); if (!batchState.cancel) { ctx.ocrOff = true; if (!BATCH_KNOWN.has(it.file)) it.warn = (/Khuôn mặt/.test(it.warn || '') ? 'Khuôn mặt CHƯA được quét, ' : '') + 'OCR không khả dụng nên chữ nhạy cảm CHƯA được che'; showToast('OCR không khả dụng (kiểm tra mạng để tải dữ liệu ngôn ngữ). Chữ trong ảnh/PDF scan sẽ CHƯA được che — chỉ che mặt và QR.', 'error'); } }
            }
          } finally {
            if (ac) { ac.width = 0; ac.height = 0; } actx = null; ac = null; // canvas phân tích mặt/OCR
          }
        }
        if (batchState.cancel) throw new Error('Đã hủy');
        setP(.7);
        const png = u.kind === 'image' && opts.keepPng && (/png/i.test(it.file.type) || /\.png$/i.test(it.file.name)), mime = png ? 'image/png' : 'image/jpeg';
        batchStage(it, u.n || 1, 'Che vùng & mã hóa ảnh');
        const res = await ctx.pool.run({ type: 'process', bitmap, regions, opts: { qr: opts.qr, style: opts.style, styles: opts.styles, intensity: opts.intensity, shape: opts.shape, padK: opts.padK, emoji: opts.emoji, mime, quality: opts.quality } }, [bitmap]);
        bitmap = null; // quyền sở hữu đã chuyển sang Worker
        ['face', 'qr', 'pii'].forEach(k => { it.counts[k] += res.counts[k]; });
        if (u.kind === 'image') it.result = { blob: res.blob, mime, ext: png ? 'png' : 'jpg' };
        else it.pageRes[u.idx] = { blob: res.blob, w: res.w, h: res.h, pw, ph };
        setP(1);
      } finally {
        if (bitmap) { try { bitmap.close(); } catch { } } bitmap = null; // lỗi/hủy trước khi chuyển cho Worker
      }
    }
    async function batchVerifyFlattened(buf) {
      const doc = await pdfjsLib.getDocument({ isEvalSupported: false, data: buf }).promise; let chars = 0; const pages = doc.numPages;
      try {
        for (let p = 1; p <= pages; p++) { const pg = await doc.getPage(p), tc = await pg.getTextContent(); chars += tc.items.reduce((s, i) => s + (i.str || '').length, 0); pg.cleanup(); }
        let att = 0; try { const a = await doc.getAttachments(); att = a ? Object.keys(a).length : 0; } catch { }
        return { pages, chars, att };
      } finally { await doc.destroy(); }
    }
    function batchUniqueName(ctx, folder, base, ext) {
      let name = `${base}_clean.${ext}`, n = 1; while (ctx.names.has(folder + name)) name = `${base}_clean_${++n}.${ext}`;
      ctx.names.add(folder + name); return name;
    }
    async function batchFinalizeItem(it, opts, ctx) {
      const c = it.counts, total = c.face + c.qr + c.pii, base = batchSafeName(it.file.name);
      batchStage(it, it.pages, it.kind === 'pdf' ? 'Dựng PDF & kiểm chứng' : 'Thêm vào ZIP');
      if (it.kind === 'image') {
        const r = it.result, name = batchUniqueName(ctx, 'anh/', base, r.ext);
        ctx.zip.file('anh/' + name, r.blob, { compression: 'STORE' });
        ctx.saved.push({ blob: r.blob, name, label: it.file.name, kind: 'image', pages: 1, face: c.face, qr: c.qr, pii: c.pii, warn: it.warn || '' });
        ctx.report.push([it.file.name, 'Ảnh', 1, c.face, c.qr, c.pii, total, 'anh/' + name, r.blob.size, 'EXIF/GPS đã loại bỏ (mã hóa lại từ điểm ảnh)', (it.warn ? 'CẢNH BÁO: ' + it.warn : 'OK')]);
        it.result = null;
      } else {
        const pages = it.pageRes.map(p => ({ blob: p.blob, w: p.w, h: p.h, pw: p.pw, ph: p.ph }));
        try { it.pdf.destroy(); } catch { } it.pdf = null; // trả bộ nhớ của pdf.js trước khi dựng PDF đầu ra
        const out = await ctx.pool.run({ type: 'pdf', pages });
        it.pageRes = null;
        const v = await batchVerifyFlattened(await out.blob.arrayBuffer());
        if (v.chars > 0 || v.att > 0) throw new Error(`Kiểm chứng thất bại: PDF đầu ra còn ${v.chars} ký tự text / ${v.att} tệp đính kèm.`);
        const name = batchUniqueName(ctx, 'pdf/', base, 'pdf');
        ctx.zip.file('pdf/' + name, out.blob, { compression: 'STORE' });
        ctx.saved.push({ blob: out.blob, name, label: it.file.name, kind: 'pdf', pages: it.pages, face: c.face, qr: c.qr, pii: c.pii, warn: it.warn || '' });
        ctx.report.push([it.file.name, 'PDF', it.pages, c.face, c.qr, c.pii, total, 'pdf/' + name, out.blob.size, `Đã flatten: ${v.pages} trang ảnh, 0 ký tự text, 0 đính kèm`, (it.warn ? 'CẢNH BÁO: ' + it.warn : 'OK')]);
      }
      if (it.warn) it.note = '⚠ ' + it.warn + ` • 😀 ${c.face} mặt • ▦ ${c.qr} QR • 🔤 ${c.pii} PII`;
      it.status = 'done'; it.progress = 1; it.stage = ''; batchScheduleUi();
    }

    // Xử lý trọn một file: tuần tự từng trang/ảnh, rồi đóng gói vào ZIP
    async function batchRunItem(it, opts, ctx) {
      if (it.kind === 'image') {
        it.pages = 1; it.unitP = [0];
        await batchProcessUnit({ item: it, kind: 'image', idx: 0 }, opts, ctx);
      } else {
        try {
          it.pdf = await pdfjsLib.getDocument({ isEvalSupported: false, data: await it.file.arrayBuffer() }).promise;
          it.pages = it.pdf.numPages;
          if (it.pages > BATCH_LIMITS.pdfPages) throw new Error(`PDF quá dài (${it.pages} trang, tối đa ${BATCH_LIMITS.pdfPages}).`);
        } catch (e) { throw new Error(e && e.name === 'PasswordException' ? 'PDF có mật khẩu — hãy gỡ mật khẩu rồi thêm lại.' : ((e && e.message) || 'Không đọc được PDF')); }
        it.pageRes = new Array(it.pages); it.unitP = new Array(it.pages).fill(0);
        for (let n = 1; n <= it.pages; n++) {
          if (batchState.cancel) return;
          await batchProcessUnit({ item: it, kind: 'page', n, idx: n - 1 }, opts, ctx); // chờ xong trang n mới sang trang n+1
          await batchYield();
        }
      }
      if (batchState.cancel) return;
      await batchFinalizeItem(it, opts, ctx);
    }
    // HÀNG ĐỢI TUẦN TỰ: một file tại một thời điểm, một đơn vị tại một thời điểm (không Promise.all, không nhiều lane)
    async function batchRunQueue(opts, ctx) {
      for (const it of batchState.items) {
        if (batchState.cancel) return;
        it.status = 'running'; batchScheduleUi();
        try { await batchRunItem(it, opts, ctx); }
        catch (e) { if (batchState.cancel) return; batchFailItem(it, (e && e.message) || String(e), ctx); }
        finally { batchReleaseItem(it); }
        await batchYield();
      }
    }

    // ---------------------------------------------------------------- bộ mẫu sẵn cho xử lý hàng loạt
    const BATCH_PRESETS = [
      { id: 'mix', icon: '🎯', name: 'Hỗn hợp 10 thể loại', desc: 'Mỗi bộ mẫu lấy 1 ảnh: CCCD, đơn hàng, chat, biên lai, quảng cáo, hợp đồng, mạng xã hội, lương…' },
      { id: 'pdf', icon: '📕', name: 'Ảnh + PDF scan', desc: '2 file PDF nhiều trang (hồ sơ KYC, tài chính) kèm 2 ảnh — cần bật OCR để che chữ trong PDF scan' },
      { id: 'all', icon: '🧪', name: 'Toàn bộ thư viện', desc: 'Tất cả ảnh mẫu của mọi thể loại, dùng để thử tải nặng' }
    ];
    const bSlug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const bBlob = (cv, mime) => new Promise(r => cv.toBlob(r, mime, 0.92));
    async function batchMakeSamplePdf(canvases) {
      const enc = new TextEncoder(), parts = [], offs = []; let len = 0;
      const push = d => { const u = typeof d === 'string' ? enc.encode(d) : d; parts.push(u); len += u.length; };
      const obj = (id, fn) => { offs[id] = len; push(id + ' 0 obj\n'); fn(); push('\nendobj\n'); };
      const jp = [];
      for (const cv of canvases) { const b = await bBlob(cv, 'image/jpeg'); jp.push({ d: new Uint8Array(await b.arrayBuffer()), w: cv.width, h: cv.height }); }
      const n = jp.length, total = 3 + 3 * n;
      push('%PDF-1.4\n');
      obj(1, () => push('<< /Type /Catalog /Pages 2 0 R >>'));
      obj(2, () => push('<< /Type /Pages /Count ' + n + ' /Kids [' + jp.map((_, i) => (3 + 3 * i) + ' 0 R').join(' ') + '] >>'));
      jp.forEach((j, i) => {
        const pw = 595, ph = Math.round(595 * j.h / j.w), pid = 3 + 3 * i, cid = pid + 1, iid = pid + 2, cs = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
        obj(pid, () => push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 ${iid} 0 R >> >> /Contents ${cid} 0 R >>`));
        obj(cid, () => push(`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`));
        obj(iid, () => { push(`<< /Type /XObject /Subtype /Image /Width ${j.w} /Height ${j.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${j.d.length} >>\nstream\n`); push(j.d); push('\nendstream'); });
      });
      const xref = len; push(`xref\n0 ${total}\n0000000000 65535 f \n`);
      for (let i = 1; i < total; i++) push(String(offs[i]).padStart(10, '0') + ' 00000 n \n');
      push(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
      return new Blob(parts, { type: 'application/pdf' });
    }
    function batchRenderPresets() {
      const box = gE('batch-presets'); if (!box) return;
      const btn = (key, label, tip) => `<button type="button" data-h-click="h50" data-a="${hA([key])}" title="${escapeHtml(tip)}" class="btn btn-sm">${label}</button>`;
      box.innerHTML = Object.entries(SAMPLE_PACKS).map(([k, P]) => btn('pack:' + k, `${P.name} <span class="text-slate-500">(${P.v.length})</span>`, P.note)).join('')
        + BATCH_PRESETS.map(p => btn(p.id, p.name, p.desc)).join('');
    }
    async function batchLoadPreset(key) {
      if (batchState.running) { showToast('Đang xử lý, hãy đợi xong hoặc bấm Hủy trước khi nạp bộ mẫu.', 'warn'); return; }
      const st = gE('batch-preset-status'); if (st) st.textContent = 'Đang tạo mẫu…';
      try {
        const draw = (pid, i) => { const o = drawSample(SAMPLE_PACKS[pid].v[i][1]()); o.canvas._regs = o.regs; return o.canvas; }, stamp = Date.now(); let seq = 0;
        const img = async (cv, name, jpg) => { const f = new File([await bBlob(cv, jpg ? 'image/jpeg' : 'image/png')], name + (jpg ? '.jpg' : '.png'), { type: jpg ? 'image/jpeg' : 'image/png', lastModified: stamp + (seq++) }); BATCH_KNOWN.set(f, { w: cv.width, h: cv.height, pages: [cv._regs || []] }); return f; };
        const files = []; let label = '';
        if (key.startsWith('pack:')) {
          const pid = key.slice(5), P = SAMPLE_PACKS[pid]; label = P.name;
          for (let i = 0; i < P.v.length; i++) files.push(await img(draw(pid, i), `${pid}_${i + 1}_${bSlug(P.v[i][0])}`, i % 2 === 1));
        } else if (key === 'mix') {
          label = 'Hỗn hợp'; let i = 0;
          for (const pid of Object.keys(SAMPLE_PACKS)) { files.push(await img(draw(pid, 0), `${String(++i).padStart(2, '0')}_${pid}_${bSlug(SAMPLE_PACKS[pid].v[0][0])}`, i % 3 === 0)); }
        } else if (key === 'all') {
          label = 'Toàn bộ'; let i = 0;
          for (const [pid, P] of Object.entries(SAMPLE_PACKS)) for (let j = 0; j < P.v.length; j++) files.push(await img(draw(pid, j), `${String(++i).padStart(2, '0')}_${pid}_${bSlug(P.v[j][0])}`, i % 3 === 0));
        } else if (key === 'pdf') {
          label = 'Ảnh + PDF';
          const mk = (arr) => arr.map(([pid, i]) => draw(pid, i));
          const c1 = mk([['kyc_id', 0], ['kyc_id', 1], ['kyc_id', 2]]), c2 = mk([['statement', 1], ['work', 0], ['bank_receipt', 0], ['work', 2]]);
          const pdf1 = await batchMakeSamplePdf(c1), pdf2 = await batchMakeSamplePdf(c2);
          const f1 = new File([pdf1], 'ho_so_kyc_3_trang.pdf', { type: 'application/pdf', lastModified: stamp }), f2 = new File([pdf2], 'tai_lieu_tai_chinh_4_trang.pdf', { type: 'application/pdf', lastModified: stamp + 1 });
          BATCH_KNOWN.set(f1, { w: 920, h: 520, pages: c1.map(c => c._regs || []) }); BATCH_KNOWN.set(f2, { w: 920, h: 520, pages: c2.map(c => c._regs || []) });
          files.push(f1, f2);
          seq = 2;
          files.push(await img(draw('chat_screenshot', 0), 'chat_zalo', false));
          files.push(await img(draw('fb_flex', 0), 'phieu_giao_hang', true));
        }
        if (!files.length) return;
        batchReset(true); batchAddFiles(files);
        if (st) st.textContent = `Đã nạp ${files.length} file mẫu “${label}”. Bấm “Bắt đầu che hàng loạt” để chạy.`;
        showToast(`Đã nạp ${files.length} file mẫu (${label}) vào danh sách.`, 'success');
      } catch (e) { console.error(e); if (st) st.textContent = ''; showToast('Không tạo được bộ mẫu: ' + (e.message || e), 'warn'); }
    }
    async function batchSaveInputZip() {
      const its = batchState.items; if (!its.length) { showToast('Danh sách đang trống — hãy nạp một bộ mẫu trước.', 'warn'); return; }
      try {
        const z = new JSZip(); its.forEach(it => z.file(it.file.name, it.file));
        const blob = await z.generateAsync({ type: 'blob' }), a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = 'bo_mau_dau_vao.zip'; document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      } catch (e) { showToast('Không đóng gói được ZIP: ' + (e.message || e), 'warn'); }
    }
    batchRenderPresets();

    // ---------------------------------------------------------------- tuỳ chỉnh kiểu che + xem thử
    const BATCH_SOLID = ['black', 'stripe', 'label', 'dots', 'emoji'];
    function batchStyleChanged(ev) {
      const split = gE('batch-style-split');
      if (ev && ev.target === split && split.checked) ['face', 'qr', 'pii'].forEach(k => { gE('batch-style-' + k).value = gE('batch-style').value; });
      gE('batch-style-split-box').classList.toggle('hidden', !split.checked);
      gE('batch-intensity-val').textContent = gE('batch-intensity').value + '%';
      const used = split.checked ? ['face', 'qr', 'pii'].map(k => gE('batch-style-' + k).value) : [gE('batch-style').value];
      gE('batch-emoji-wrap').classList.toggle('hidden', !used.includes('emoji'));
      const weak = used.filter(s => !BATCH_SOLID.includes(s)), h = gE('batch-style-hint');
      if (weak.length) { h.className = h.className.replace(/text-(slate-300|emerald-300|amber-200)/, 'text-amber-200'); h.textContent = 'Mờ / Pixelate / Kính mờ / Nhiễu vẫn giữ lại một phần hình dạng nên có thể bị làm rõ lại bằng AI. Với CCCD, OTP, số thẻ hãy dùng kiểu bôi đen, sọc, nhãn, chấm hoặc emoji.'; }
      else { h.className = h.className.replace(/text-(slate-300|emerald-300|amber-200)/, 'text-emerald-300'); h.textContent = '✓ Kiểu che này xóa hẳn dữ liệu bên dưới, không thể khôi phục.'; }
      batchPreviewSoon();
    }
    let _bPrev = { timer: 0, base: null, worker: null, seq: 0, res: new Map() };
    function batchPreviewSoon() { clearTimeout(_bPrev.timer); _bPrev.timer = setTimeout(batchRenderPreview, 120); }
    async function batchRenderPreview() {
      const cv = gE('batch-preview'); if (!cv || !window.OffscreenCanvas || !window.createImageBitmap) return;
      const st = gE('batch-preview-st'); const my = ++_bPrev.seq;
      try {
        if (!_bPrev.base) {
          const o = drawSample({ title: 'MẪU XEM THỬ', theme: '#4338CA', faces: [[300, 235, 140]], qr: 'https://pclip.vn/demo', rows: [['Họ tên', 'Nguyễn Văn An', 'name'], ['Số điện thoại', '0912345678', 'phone']] });
          _bPrev.base = { canvas: o.canvas, regions: o.regs.map(r => ({ kind: r.cat === 'face' ? 'face' : r.cat === 'qr' ? 'qr' : 'pii', x: r.x, y: r.y, w: r.w, h: r.h })) };
        }
        if (!_bPrev.worker) {
          const w = batchInlineWorker(); w.onmessage = ev => { const d = ev.data || {}, f = _bPrev.res.get(d.id); if (!f) return; _bPrev.res.delete(d.id); d.type === 'error' ? f.rej(new Error(d.message)) : f.res(d); }; _bPrev.worker = w;
        }
        const o = batchReadOpts(), bitmap = await createImageBitmap(_bPrev.base.canvas), id = 'p' + my;
        const res = await new Promise((res, rej) => { _bPrev.res.set(id, { res, rej }); _bPrev.worker.postMessage({ type: 'process', id, bitmap, regions: _bPrev.base.regions, opts: { qr: false, style: o.style, styles: o.styles, intensity: o.intensity, shape: o.shape, padK: o.padK, emoji: o.emoji, mime: 'image/png', quality: .9, preview: true } }, [bitmap]); });
        if (my !== _bPrev.seq) return;
        const out = res.bitmap, c = cv.getContext('2d'); c.clearRect(0, 0, cv.width, cv.height); c.drawImage(out, 0, 0, cv.width, cv.height); out.close();
        if (st) st.textContent = '';
      } catch (e) { console.warn('Batch preview', e); if (st) st.textContent = 'Không dựng được xem thử'; }
    }
    batchStyleChanged();

    async function batchStart() {
      if (batchState.running) return;
      const S = batchState; if (!S.items.length) { showToast('Hãy kéo thả ảnh/PDF vào trước.', 'warn'); return; }
      const miss = [['OffscreenCanvas', window.OffscreenCanvas], ['createImageBitmap', window.createImageBitmap], ['JSZip (thư viện ZIP — kiểm tra kết nối mạng/CDN)', window.JSZip], ...(S.items.some(i => i.kind === 'pdf') ? [['pdf.js (thư viện PDF — kiểm tra kết nối mạng/CDN)', window.pdfjsLib]] : [])].filter(x => !x[1]).map(x => x[0]);
      if (miss.length) { showToast('Thiếu: ' + miss.join(', ') + '. Hãy dùng Chrome/Edge/Firefox 105+/Safari 16.4+ và tải lại trang khi có mạng.', 'error'); return; }
      const opts = batchReadOpts();
      if (!opts.face && !opts.qr && !opts.pii) { showToast('Hãy bật ít nhất một loại cần che (Mặt, QR hoặc PII).', 'warn'); return; }
      if (S.zipBlob) { S.zipBlob = null; }
      S.running = true; S.cancel = false; S.t0 = Date.now();
      S.items.forEach(i => Object.assign(i, { warn: '', status: 'queued', progress: 0, counts: { face: 0, qr: 0, pii: 0 }, note: '', failed: false, stage: '', curPage: 0, pages: i.kind === 'pdf' ? 0 : 1, unitP: null, result: null, pageRes: null, pdf: null }));
      batchSetBusyUi(true); gE('batch-download').classList.add('hidden'); batchRenderList(); batchUpdateGlobal('Đang khởi động Worker…');
      const ctx = { pool: new BatchPool(1), zip: new JSZip(), report: [], names: new Set(), ocrOff: false, saved: [] }; // 1 worker duy nhất
      S.pool = ctx.pool;
      try {
        await ctx.pool.readyP;
        if (ctx.pool.inline) showToast('Trình duyệt không cho chạy Web Worker nên đang xử lý trên luồng chính — giao diện có thể khựng nhẹ.', 'warn');
        await batchRunQueue(opts, ctx);
        if (S.cancel) throw new Error('cancel');
        const ok = S.items.filter(i => i.status === 'done');
        if (!ok.length) { showToast('Không có file nào xử lý thành công.', 'error'); batchUpdateGlobal('Không có kết quả để đóng gói.'); return; }
        if (opts.report) {
          const head = ['Tên file', 'Loại', 'Số trang', 'Khuôn mặt', 'QR', 'PII', 'Tổng vùng che', 'Tệp đầu ra', 'Kích thước (byte)', 'Kiểm chứng', 'Trạng thái'];
          ctx.zip.file('bao_cao_xu_ly.csv', '\ufeff' + [head].concat(ctx.report).map(r => r.map(batchCsv).join(',')).join('\r\n'), { compression: 'DEFLATE' });
        }
        S.cur = null; batchUpdateGlobal('Đang đóng gói ZIP…');
        S.zipBlob = await ctx.zip.generateAsync({ type: 'blob', streamFiles: true }, m => { const l = gE('batch-status'); if (l) l.textContent = `Đóng gói ZIP… ${Math.round(m.percent)}%`; });
        S.zipName = `PrivacyClip_Batch_${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.zip`;
        const sum = k => ok.reduce((s, i) => s + i.counts[k], 0), regions = sum('face') + sum('qr') + sum('pii');
        batchUpdateGlobal(`Hoàn tất ${ok.length}/${S.items.length} file • ${regions} vùng đã che • ZIP ${batchFmt(S.zipBlob.size)}`);
        gE('batch-download').classList.remove('hidden');
        showToast(`Đã xử lý ${ok.length}/${S.items.length} file, che ${regions} vùng.`, 'success');
        reviewBatch(ctx.saved.slice());
        incrementUserStats(ok.length, regions);
        const outputs = await histSaveFiles(ctx.saved); ctx.saved = [];
        const errors = S.items.filter(i => i.status === 'error').map(i => ({ name: i.file.name, note: i.note || '' }));
        await addHistoryRecord('Xử lý hàng loạt', `${ok.length}/${S.items.length} file → ZIP (EXIF đã loại bỏ, PDF đã flatten)`, regions,
          { kind: 'image', imageType: 'Hàng loạt (Batch)', action: 'batch-redaction', fileCount: S.items.length, ok: ok.length, faces: sum('face'), qr: sum('qr'), pii: sum('pii'), pages: ok.reduce((s, i) => s + i.pages, 0), style: opts.style, exif: true, outputs, errors });
      } catch (e) {
        if (S.cancel) { S.items.forEach(i => { if (i.status !== 'done' && i.status !== 'error') { i.status = 'cancelled'; i.note = ''; } }); batchUpdateGlobal('Đã hủy xử lý.'); }
        else { console.error(e); showToast('Lỗi xử lý hàng loạt: ' + (e.message || e), 'error'); batchUpdateGlobal('Lỗi: ' + (e.message || e)); }
      } finally {
        try { ctx.pool.terminate(); } catch { }
        if (S.ocr) { const o = S.ocr; S.ocr = null; o.then(s => s.terminate()).catch(() => { }); }
        S.items.forEach(i => { if (i.pdf) { try { i.pdf.destroy(); } catch { } i.pdf = null; } i.pageRes = null; i.result = null; });
        S.cur = null; S.pool = null; S.running = false; batchSetBusyUi(false); S.items.forEach(batchUpdateRow);
      }
    }
    // Cho xem lại kết quả trước khi tải ZIP; file không tìm thấy gì để che được nêu tên
    function reviewBatch(files) {
      const e = escapeHtml, urls = [], none = files.filter(f => !(f.face + f.qr + f.pii)), warned = files.filter(f => f.warn), imgs = files.filter(f => f.kind === 'image').sort((a, b) => (a.face + a.qr + a.pii ? 1 : 0) - (b.face + b.qr + b.pii ? 1 : 0)), pdfs = files.length - imgs.length;
      const names = l => l.slice(0, 5).map(f => e(f.label)).join(', ') + (l.length > 5 ? ` và ${l.length - 5} file khác` : ''), warn = [];
      if (none.length) warn.push(`<b>Không tìm thấy gì để che</b> trong: ${names(none)}.`);
      if (warned.length) warn.push(`<b>Quét chưa đầy đủ</b>: ${names(warned)}.`);
      const done = () => urls.forEach(u => URL.revokeObjectURL(u));
      openCustomModal({
        title: 'Xem lại trước khi tải ZIP',
        body: 'Máy quét có thể bỏ sót. Hãy bấm vào từng ảnh để phóng to và kiểm tra trước khi gửi cho người khác.',
        extraHtml: `${warn.length ? `<div class="mb-3 p-3 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200 space-y-2">${warn.map(w => `<div class="break-all">${w}</div>`).join('')}</div>` : ''}
          <div id="rvb" class="grid grid-cols-3 gap-2"></div>
          <p class="mt-2 text-xs text-slate-400">${imgs.length > 60 ? `Đang hiện 60/${imgs.length} ảnh. ` : ''}${pdfs ? `${pdfs} file PDF: mở ở mục Lịch sử hoặc sau khi giải nén để xem.` : ''}</p>`,
        confirmText: 'Đã xem kỹ, tải ZIP', cancelText: 'Để sau', onConfirm: () => { done(); batchDownload(); }, onCancel: done
      });
      const box = gE('rvb');
      imgs.slice(0, 60).forEach(f => { const u = URL.createObjectURL(f.blob); urls.push(u); const im = new Image(); im.src = u; im.loading = 'lazy'; im.alt = f.label; im.title = f.label; im.style.cssText = 'width:100%;height:84px;object-fit:cover;cursor:zoom-in;border-radius:8px' + (f.face + f.qr + f.pii && !f.warn ? '' : ';outline:2px solid #FBBF24'); im.onclick = () => zoomImage(u); box.appendChild(im); });
    }
    function batchCancel() { if (!batchState.running) return; batchState.cancel = true; if (batchState.pool) batchState.pool.terminate(); batchUpdateGlobal('Đang hủy…'); }
    function batchDownload() {
      if (!batchState.zipBlob) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(batchState.zipBlob); a.download = batchState.zipName; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
    }
    function batchReset(silent) {
      if (batchState.running) { batchState.cancel = true; if (batchState.pool) batchState.pool.terminate(); }
      batchState.items = []; batchState.zipBlob = null; batchState.zipName = '';
      if (gE('batch-list')) { batchRenderList(); batchUpdateGlobal(''); gE('batch-download').classList.add('hidden'); gE('batch-bar').style.width = '0%'; }
      if (!silent) showToast('Đã xóa danh sách xử lý hàng loạt.', 'info');
    }

    async function openImageFileDirectlyInStudio(file) {
      if (!file || !/^image\//i.test(file.type || '')) return;
      try {
        if (!currentUser) await loginDemoAccount();
        navigateTo('app');
        switchAppTab('studio');
        const image = new Image();
        const url = URL.createObjectURL(file);
        await new Promise((resolve, reject) => {
          image.onload = resolve; image.onerror = reject; image.src = url;
        });
        const scale = Math.min(1, 2200 / Math.max(image.naturalWidth, image.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(image.naturalWidth * scale));
        c.height = Math.max(1, Math.round(image.naturalHeight * scale));
        c.getContext('2d', { willReadFrequently: true }).drawImage(image, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        studioState.nextMeta = { origin: 'paste-drop', name: file.name || 'Ảnh dán / kéo thả' };
        loadCanvasIntoStudio(c);
        await runAutoScan('all');
      } catch (err) {
        console.error('Image intake error:', err);
        if (typeof showToast === 'function') showToast('Không thể mở ảnh này trong Studio.', 'error');
      }
    }
    window.addEventListener('paste', event => {
      const items = event.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type && item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) { event.preventDefault(); openImageFileDirectlyInStudio(file); return; }
        }
      }
    });
    window.addEventListener('dragover', event => {
      if ([...(event.dataTransfer?.types || [])].includes('Files')) event.preventDefault();
    });
    window.addEventListener('drop', event => {
      if (event.defaultPrevented) return;
      const files = [...(event.dataTransfer?.files || [])];
      const imageFile = files.find(file => /^image\//i.test(file.type || ''));
      if (imageFile) { event.preventDefault(); openImageFileDirectlyInStudio(imageFile); }
    });

    // ===== Nhận diện khuôn mặt: FaceDetector gốc → MediaPipe BlazeFace (lazy-load, chạy cục bộ) =====
    const FACE_MP_VER = '0.10.14'; // ghim phiên bản
    const FACE_MP_LIB = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${FACE_MP_VER}/vision_bundle.mjs`;
    const FACE_MP_WASM = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${FACE_MP_VER}/wasm`;
    const FACE_MP_MODEL = 'https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite';
    let _faceMpPromise = null, _faceMpFailAt = 0;
    function faceNotify(msg, type) {
      try { showToast(msg, type || 'info'); } catch (_) { }
      try {
        if (window.batchState && batchState.running) batchUpdateGlobal(msg);
        else if (typeof setScanProgress === 'function') setScanProgress(true, msg, 50);
      } catch (_) { }
    }
    function faceLoadMp(cpu) {
      if (_faceMpPromise) return _faceMpPromise;
      _faceMpPromise = (async () => {
        faceNotify('Đang tải mô hình nhận diện khuôn mặt (MediaPipe BlazeFace) — chỉ tải lần đầu, sau đó chạy cục bộ…');
        const mod = await import(FACE_MP_LIB);
        const fileset = await mod.FilesetResolver.forVisionTasks(FACE_MP_WASM);
        let base = { modelAssetPath: FACE_MP_MODEL };
        try { // cache model bằng Cache API để các lần sau không tải lại
          const cache = await caches.open('privacy-clip-models');
          let r = await cache.match(FACE_MP_MODEL);
          if (!r) { r = await fetch(FACE_MP_MODEL); if (!r.ok) throw new Error('HTTP ' + r.status); await cache.put(FACE_MP_MODEL, r.clone()); }
          base = { modelAssetBuffer: new Uint8Array(await r.arrayBuffer()) };
        } catch (_) { }
        const make = delegate => mod.FaceDetector.createFromOptions(fileset, { baseOptions: Object.assign({ delegate }, base), runningMode: 'IMAGE', minDetectionConfidence: 0.5 });
        let det; if (cpu) det = await make('CPU'); else try { det = await make('GPU'); } catch (_) { det = await make('CPU'); }
        faceNotify('Mô hình khuôn mặt đã sẵn sàng (chạy 100% cục bộ).', 'success');
        return det;
      })().catch(err => { _faceMpPromise = null; _faceMpFailAt = Date.now(); throw err; });
      return _faceMpPromise;
    }
    // Chuẩn hóa về đúng định dạng vùng che của Studio/Batch: {label, x, y, w, h} — pixel của canvas nguồn, gốc góc trên-trái, số nguyên, nằm trong ảnh
    function faceBox(b, canvas, i) {
      const x0 = Math.max(0, Math.floor(b.x)), y0 = Math.max(0, Math.floor(b.y));
      const x1 = Math.min(canvas.width, Math.ceil(b.x + b.w)), y1 = Math.min(canvas.height, Math.ceil(b.y + b.h));
      return (isFinite(x0 + y0 + x1 + y1) && x1 - x0 >= 2 && y1 - y0 >= 2) ? { label: `Khuôn mặt #${i + 1}`, x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
    }
    const faceList = (arr, canvas) => arr.map((b, i) => faceBox(b, canvas, i)).filter(Boolean).map((r, i) => Object.assign(r, { label: `Khuôn mặt #${i + 1}` }));
    async function detectFacesHybrid(canvas) {
      // 1. FaceDetector gốc của trình duyệt (nếu có)
      if ('FaceDetector' in window) {
        try {
          const faces = await new FaceDetector({ fastMode: true, maxDetectedFaces: 50 }).detect(canvas);
          return faceList(faces.map(f => ({ x: f.boundingBox.x, y: f.boundingBox.y, w: f.boundingBox.width, h: f.boundingBox.height })), canvas);
        } catch (e) { console.warn('FaceDetector gốc lỗi, chuyển sang MediaPipe.', e); }
      }
      // 2. MediaPipe BlazeFace (Safari, Firefox, Chrome chưa bật FaceDetector)
      if (!_faceMpPromise && Date.now() - _faceMpFailAt < 30000) return Object.assign([], { failed: true }); // vừa lỗi: tạm không thử lại
      try {
        let res; const det = await faceLoadMp();
        try { res = det.detect(canvas); if (!res || !res.detections) throw new Error('không có kết quả'); }
        catch (e) { console.warn('Nhận diện khuôn mặt bằng GPU lỗi, chuyển sang CPU.', e); try { det.close(); } catch { } _faceMpPromise = null; res = (await faceLoadMp(true)).detect(canvas); }
        return faceList(res.detections.map(d => ({ x: d.boundingBox.originX, y: d.boundingBox.originY, w: d.boundingBox.width, h: d.boundingBox.height })), canvas);
      } catch (err) {
        console.warn('Không tải được MediaPipe Face Detection.', err);
        faceNotify('Không tải được mô hình nhận diện khuôn mặt (cần mạng lần đầu). Khuôn mặt CHƯA được quét — hãy kiểm tra kết nối rồi thử lại.', 'error');
        return Object.assign([], { failed: true });
      }
    }

    // Local privacy center: inactivity purge, local storage audit and tab-close wipe.
    let _privacyIdleTimer = null;
    let _privacyAutoPurgeMinutes = Number(localStorage.getItem('pclip_autopurge_min') || 0);
    function purgeStudioMemoryNow(silent = false) {
      try {
        if (typeof studioState !== 'undefined') {
          studioState.img = null;
          studioState.regions = [];
          studioState.overlays = [];
          studioState.selectedId = null;
          studioState.selectedOverlayId = null;
          studioState.history = []; studioState.redoStack = []; studioState.meta = null; studioState.nextMeta = null; studioState.cropRect = null; studioState.typeRules = {};
          studioState.scanned = new Set(); studioState.scanFail = new Set(); studioState.ver++; _cc = { k: '', c: null };
          if (studioState.sourceCanvas) {
            const ctx = studioState.sourceCanvas.getContext('2d');
            ctx.clearRect(0, 0, studioState.sourceCanvas.width, studioState.sourceCanvas.height);
            studioState.sourceCanvas.width = 1; studioState.sourceCanvas.height = 1;
          }
        }
        const scanner = document.getElementById('text-scanner-input'); if (scanner) scanner.value = '';
        const safe = document.getElementById('text-sanitized-output'); if (safe) safe.value = '';
        const hl = document.getElementById('text-highlight-preview'); if (hl) hl.innerHTML = '<span class="text-slate-500 italic">Chưa có nội dung...</span>';
        window._lastText = null; renderRegionsList();
        clearAiRelayMap();
        if (typeof batchState !== 'undefined' && !batchState.running) batchReset(true);
        const response = document.getElementById('ai-relay-response-input'); if (response) response.value = '';
        const canvasIds = ['studio-canvas','studio-preview-canvas'];
        canvasIds.forEach(id => { const cv = document.getElementById(id); if (cv?.getContext) cv.getContext('2d').clearRect(0,0,cv.width,cv.height); });
        if (!silent && typeof showToast === 'function') showToast('Đã xóa ảnh và dữ liệu tạm trong RAM.', 'success');
      } catch (e) { console.warn('Memory purge:', e); }
    }
    function resetPrivacyIdleTimer() {
      clearTimeout(_privacyIdleTimer);
      if (!_privacyAutoPurgeMinutes) return;
      _privacyIdleTimer = setTimeout(() => {
        if (!currentUser || currentUser === 'demo') return;
        lockScreenNow(); // giữ nguyên ảnh đang làm dở
        showToast('Màn hình đã khóa vì một lúc không dùng.', 'info');
      }, _privacyAutoPurgeMinutes * 60 * 1000);
    }
    function updateAutoPurgePolicy(value) {
      _privacyAutoPurgeMinutes = Math.max(0, Number(value) || 0);
      localStorage.setItem('pclip_autopurge_min', String(_privacyAutoPurgeMinutes));
      resetPrivacyIdleTimer();
    }
    async function toggleWipeOnClose(checked) {
      try { await histSetMode(checked); showToast(checked ? 'Lịch sử sẽ tự mất khi đóng tab hoặc đăng xuất.' : 'Lịch sử sẽ được giữ trên máy này. Đừng bật trên máy dùng chung.', checked ? 'success' : 'warn'); }
      catch (err) { console.warn(err); histModeUi(); showToast('Chưa đổi được thiết lập lịch sử.', 'error'); }
      auditLocalPrivacyStorage();
    }
    async function auditLocalPrivacyStorage() {
      const target = document.getElementById('privacy-storage-audit');
      if (!target) return;
      let bytes = 0, vaultCount = Array.isArray(vaultItems) ? vaultItems.length : 0, historyCount = 'Không khả dụng';
      try {
        for (let i=0; i<localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key && (/pclip/i.test(key) || key === 'pclip_pro_users_v2')) {
            const value = localStorage.getItem(key) || '';
            bytes += new Blob([value]).size;
          }
        }
      } catch {}
      try {
        historyCount = (await histStore.all()).length;
      } catch {}
      const hasImage = !!(typeof studioState !== 'undefined' && studioState.sourceCanvas && studioState.sourceCanvas.width > 1 && studioState.sourceCanvas.height > 1);
      target.innerHTML = `<div class="grid grid-cols-2 md:grid-cols-3 gap-2">
        <div class="rounded-lg bg-white/[0.03] p-2"><b class="text-white">${(bytes/1024).toFixed(2)} KB</b><p>Hồ sơ / dữ liệu localStorage</p></div>
        <div class="rounded-lg bg-white/[0.03] p-2"><b class="text-white">${vaultCount}</b><p>Mục trong PII Vault (RAM)</p></div>
        <div class="rounded-lg bg-white/[0.03] p-2"><b class="text-white">${historyCount}</b><p>Bản ghi lịch sử (${_hm.mem ? 'chỉ trong RAM' : 'lưu trên máy'})</p></div>
        <div class="rounded-lg bg-white/[0.03] p-2"><b class="text-white">${hasImage ? 'Có ảnh' : 'Trống'}</b><p>Ảnh trong RAM Studio</p></div>
        <div class="rounded-lg bg-white/[0.03] p-2"><b class="text-emerald-300">0 kết nối</b><p>Kết nối máy chủ telemetry</p></div>
      </div>`;
    }
    function setupPrivacyCenter() {
      const purge = document.getElementById('privacy-autopurge-min');
      if (purge) purge.value = String(_privacyAutoPurgeMinutes);
      _histReady.then(histModeUi);
      auditLocalPrivacyStorage();
      resetPrivacyIdleTimer();
    }
    ['mousemove','keydown','click'].forEach(type => window.addEventListener(type, resetPrivacyIdleTimer, { passive: true }));
    const _v7SwitchAppTab = switchAppTab;
    switchAppTab = function(tabName) {
      _v7SwitchAppTab(tabName);
      if (tabName === 'settings') auditLocalPrivacyStorage();
    };
    document.addEventListener('DOMContentLoaded', setupPrivacyCenter);
    if (document.readyState !== 'loading') setupPrivacyCenter();
