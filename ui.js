// Privex: khung giao diện, điều hướng, hình Mực
// ---- Trang giới thiệu: phiếu mẫu bấm để che ----
const DEMO = { on: new Set(), order: ['name', 'phone', 'address', 'order'], auto: true };
function demoPaint() {
  const doc = gE('demo-doc'); doc.querySelectorAll('.hl').forEach(b => { const k = DEMO.on.has(b.dataset.k); b.classList.toggle('ink', k); b.setAttribute('aria-pressed', k); b.setAttribute('aria-label', k ? 'Đã che, bấm để mở' : b.textContent + ', bấm để che'); });
  const full = DEMO.on.size === 4; doc.classList.toggle('full', full); gE('demo-all').textContent = full ? 'Mở lại' : 'Che hết';
  const all = new Set(DEMO.order), open = new Set(DEMO.order.filter(k => !DEMO.on.has(k)));
  const pick = PCF.lens(all, open).filter(l => ['Giả người giao hàng, đọc đúng tên và đơn', 'Gọi đúng tên bạn, tự xưng ngân hàng hay công an', 'Gửi hàng thu tiền bạn không hề đặt', 'Tìm tới tận nhà'].includes(l.t));
  const o = ['Giả người', 'Gọi đúng', 'Gửi hàng', 'Tìm tới']; pick.sort((a, b) => o.findIndex(x => a.t.startsWith(x)) - o.findIndex(x => b.t.startsWith(x)));
  gE('demo-lens').innerHTML = pick.map(l => `<li class="${l.live ? 'live' : 'cut'}"><b>${l.t}</b><small>${l.live ? l.d : 'Không làm được nữa'}</small></li>`).join('');
}
function demoRun() { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; DEMO.order.forEach((k, i) => setTimeout(() => { if (!DEMO.auto) return; DEMO.on.add(k); demoPaint(); }, 1500 + i * 650)); }

// ---- Điều hướng ----
const AREAS = {
  anh: { title: 'Che', tabs: [['studio', 'Ảnh'], ['text', 'Văn bản'], ['history', 'Lịch sử']] },
  chu: { title: 'Lừa đảo', tabs: [['scam', 'Hỏi Mực'], ['call', 'Đang có người gọi'], ['rescue', 'Lỡ lộ thông tin']] },
  ket: { title: 'Két', tabs: [['vault', 'Giấy tờ'], ['sent', 'Ai làm lộ'], ['pass', 'Mật khẩu']] },
  tk: { title: 'Tài khoản', tabs: [['settings', 'Hồ sơ'], ['security', 'Bảo mật']] }
};
const UNDER = { batch: 'studio', relay: 'text', link: 'text', refuse: 'scam' }; // mục phụ, mở từ bên trong mục chính
const areaOf = t => Object.keys(AREAS).find(k => AREAS[k].tabs.some(x => x[0] === (UNDER[t] || t))) || 'anh', lastTab = {};
let curTab = 'studio';
document.addEventListener('pc:tab', e => {
  const t = curTab = e.detail, a = areaOf(t); lastTab[a] = t; gE('area-title').textContent = AREAS[a].title;
  document.querySelectorAll('.nav-b[data-area]').forEach(b => { const on = b.dataset.area === a; b.classList.toggle('on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
  gE('subnav').innerHTML = AREAS[a].tabs.filter(([k]) => !PXM.isEasy() || k !== 'history').map(([k, n]) => `<button data-h-click="tab" data-a="${hA([k])}" class="${k === (UNDER[t] || t) ? 'on' : ''}">${n}</button>`).join('');
  if (t === 'sent') PCF.renderSent(); if (t === 'security') { if (window.renderMfa) renderMfa(); auditLocalPrivacyStorage(); } if (t === 'scam') PCF.renderScam(gE('scam-in').value);
  window.scrollTo(0, 0);
});
// ---- Két hỏi lại mật khẩu mỗi lần vào; chuyển qua lại giữa các mục trong Két thì không hỏi ----
let ketOk = false, ketFails = 0, ketWait = 0, hiddenAt = 0;
function ketGate() {
  const inKet = areaOf(curTab) === 'ket'; if (!inKet) ketOk = false;
  const locked = inKet && !ketOk && !!currentUser && currentUser !== 'demo';
  document.querySelector('main.stage').classList.toggle('ket-locked', locked); gE('ket-lock').classList.toggle('hidden', !locked);
  gE('ket-pass').value = ''; authErr('ket-err', ''); if (locked) setTimeout(() => gE('ket-pass').focus(), 50);
}
function ketOpen() {
  if (Date.now() < ketWait) return authErr('ket-err', 'Nhập sai nhiều lần. Đợi nửa phút rồi thử lại.');
  const v = gE('ket-pass').value; if (!v) return authErr('ket-err', 'Hãy nhập mật khẩu.');
  if (v !== currentMasterPassword) { if (++ketFails >= 5) { ketFails = 0; ketWait = Date.now() + 30000; } return authErr('ket-err', 'Mật khẩu không đúng.'); }
  ketFails = 0; ketOk = true; ketGate();
}
// rời ứng dụng quá 30 giây thì khóa lại (chọn tệp hay chụp ảnh nhanh thì không bị hỏi giữa chừng)
document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = Date.now(); else if (ketOk && Date.now() - hiddenAt > 30000) { ketOk = false; ketGate(); } });
document.addEventListener('pc:tab', ketGate);
document.addEventListener('pc:view', e => {
  if (e.detail !== 'app') ketOk = false;
  else if (window.droppedAiKey && currentUser !== 'demo') { window.droppedAiKey = false; setTimeout(() => persistVaultToStorage().then(() => PXD.sync()).catch(() => { }), 1500); }
});
function forgotPw() {
  const typed = normGmail(gE('login-user').value), email = typed.includes('@') ? typed : normGmail((getUsersDB()[typed] || {}).gmail);
  if (!isGmail(email)) { gE('login-user').focus(); return authErr('login-err', 'Hãy gõ Gmail đã đăng ký vào ô Gmail trước.'); }
  if (FP.user && FP.user !== email) fpReset();
  const justSent = FP.user === email && Date.now() - FP.lastSent < 60000;
  switchAuthMode('recover'); gE('fp-user').value = email; if (!justSent) fpSend();
}
document.addEventListener('pc:view', e => { document.body.dataset.view = e.detail; if (e.detail !== 'app') gE('muc-panel').hidden = true; });

// ---- Che ảnh: 3 bước ----
function setStep(s) { gE('tab-studio').dataset.step = s; if (s === 'edit') gE('sample-gallery').classList.add('hidden'); }
function purposeUi() {
  const p = PCF.byId(PCF.st.purpose);
  gE('purpose-grid').innerHTML = PCF.PURPOSES.map(x => `<button role="radio" aria-checked="${x.id === p.id}" class="${x.id === p.id ? 'on' : ''}" data-h-click="purpose" data-a="${hA([x.id])}"><b>${x.name}</b><small>${x.to}</small></button>`).join('');
  gE('purpose-select').innerHTML = PCF.PURPOSES.map(x => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${x.name}</option>`).join(''); gE('purpose-note').textContent = p.note;
}
function lensUi() { gE('lens-box').innerHTML = PCF.lensHtml(PCF.lensNow()); const n = PCF.lensNow().filter(l => l.live).length, b = document.querySelector('.ptabs [data-p="soi"]'); b.innerHTML = 'Soi như kẻ xấu' + (n ? ` <span class="count bad">${n}</span>` : ''); }
async function takeFiles(l) { // một ảnh thì mở ngay, nhiều ảnh hoặc PDF thì sang chế độ che hàng loạt
  if (!l.length) return; if (l.length === 1 && !/\.pdf$/i.test(l[0].name) && l[0].type !== 'application/pdf') return takeImage(l[0]);
  if (!currentUser) await loginDemoAccount(); navigateTo('app'); switchAppTab('batch'); batchCheckAdd(l);
}
async function takeImage(file, origin) {
  if (!file) return; if (!currentUser) await loginDemoAccount(); if (!await PCF.openImage(file, origin)) return;
  navigateTo('app'); switchAppTab('studio'); setStep('edit'); await runAutoScan('all');
}
document.addEventListener('pc:regions', lensUi); document.addEventListener('pc:purpose', purposeUi);
window.openImageFileDirectlyInStudio = f => { if (PXH.inline && document.body.dataset.view === 'app') return MUC.takeFile(f); return takeImage(f, 'paste-drop'); };
// ---- Khách dùng thử: hỏi tên để gọi, không bắt buộc, chỉ lưu trên máy này ----
function askGuestName() {
  if (currentUser !== 'demo') return;
  const p = getProfile('demo'), cur = p.display === 'Khách' ? '' : p.display;
  const save = v => { const db = getUsersDB(); if (!db.demo) return; const n = v.replace(/\s+/g, ' ').trim().slice(0, 30); db.demo.profile = Object.assign(getProfile('demo'), { asked: 1 }, n ? { display: n } : {}); saveUsersDB(db); applyProfile(); return n; };
  openCustomModal({
    title: 'Mực gọi bạn là gì?', body: 'Gõ tên hoặc biệt danh cũng được. Tên chỉ lưu trên máy này.',
    extraHtml: `<input id="guest-name" class="pf-in" type="text" maxlength="30" autocomplete="nickname" aria-label="Tên của bạn" placeholder="Ví dụ: Lan" value="${escapeHtml(cur)}" data-h-keydown="guestKey" />`,
    confirmText: cur ? 'Lưu tên' : 'Vào dùng', cancelText: cur ? 'Thôi' : 'Bỏ qua',
    onConfirm() { const n = save(gE('guest-name').value); if (n) showToast(`Chào ${n}! Chọn một tấm ảnh để bắt đầu nhé.`, 'success'); },
    onCancel() { save(''); }
  });
  setTimeout(() => { const i = gE('guest-name'); if (i) i.focus(); }, 60);
}
function resetStart() { PCF.st.user = false; setStep('start'); gE('studio-file-input').value = ''; }

// ---- Hàm cho các nút trong khung mới ----
Object.assign(H, {
  noop() { },
  bDragOver(e) { e.preventDefault(); this.classList.add('over'); }, bDragLeave() { this.classList.remove('over'); }, bDrop(e) { this.classList.remove('over'); batchDrop(e); }, batchPickH(e) { batchPick({ target: this }); }, batchStartH() { batchStart(); }, batchCancelH() { batchCancel(); }, batchClearH() { batchReset(); }, batchDownloadH() { batchDownload(); }, batchSaveIn() { batchSaveInputZip(); }, batchStyleH(e) { batchStyleChanged({ target: this }); },
  relayTpl() { onRelayTemplateChange(); }, relayPrefs() { saveAiRelayPrefs(); }, aiOpen(e, a) { openAiWithRelay(a[0]); }, aiBack() { restoreFromAiRelay(); }, aiPaste() { restoreFromAiRelay(true); }, aiClear() { clearAiRelayMap(); }, aiRaw() { toggleRelayRaw(); }, aiCopy() { copyRelayResult(); },
  histExport() { exportHistoryJSON(); }, histQ() { _hist.q = this.value; renderHistoryRows(); }, histBg(e) { if (e.target === this) closeHistoryDetail(); },
  pfPrev(e, a) { pfPreview(a[0]); }, pfInt(e, a) { pfSet(a[0], 'intensity', +this.value); }, pfReset() { resetProfileForm(); }, pfSave() { saveSettingsProfile(); },
  nav(e, a) { navigateTo(a[0]); },
  auth(e, a) { navigateTo('auth', a[0]); },
  authMode(e, a) { switchAuthMode(a[0]); },
  async tryNow() { if (currentUser) { navigateTo('app'); return; } await loginDemoAccount(); if (!getProfile('demo').asked) askGuestName(); },
  guestName() { askGuestName(); }, guestKey(e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); gE('modal-confirm').click(); } },
  demoInk() { DEMO.auto = false; const k = this.dataset.k; DEMO.on.has(k) ? DEMO.on.delete(k) : DEMO.on.add(k); demoPaint(); },
  demoAll() { DEMO.auto = false; const full = DEMO.on.size === 4; DEMO.on = new Set(full ? [] : DEMO.order); demoPaint(); },
  area(e, a) { switchAppTab(lastTab[a[0]] || AREAS[a[0]].tabs[0][0]); },
  tab(e, a) { switchAppTab(a[0]); },
  login(e) { handleLogin(e); }, register(e) { handleRegister(e); }, recover(e) { handleRecover(e); },
  capsLogin(e) { authCaps(e, 'login-caps'); }, showPw(e, a) { togglePw(a[0], this); }, regUser() { regUserCheck(this); }, regPass() { updatePasswordStrength(this.value); }, genPw() { genPassword(); },
  forgot() { forgotPw(); }, ketOpen() { ketOpen(); }, ketKey(e) { if (e.key === 'Enter') ketOpen(); },
  recTab(e, a) { recoverTab(a[0]); }, fpSend(e) { fpSend(e); }, fpReset() { fpReset(); },
  fpVerify(e) { e.preventDefault(); if (!gE('fp-ack').checked) return authErr('fp-err-2', 'Hãy tích ô xác nhận trước khi đặt lại mật khẩu.'); fpVerify(e); },
  gateKey(e) { if (e.key === 'Enter') saveGateGmail(); }, gateSave() { saveGateGmail(); }, gateOut() { gE('gmail-gate').classList.add('hidden'); logoutUser(); },
  unlockKey(e) { if (e.key === 'Enter') unlockScreen(); }, unlock() { unlockScreen(); },
  lockNow() { if (currentUser === 'demo') return showToast('Đang dùng thử nên không có mật khẩu để khóa. Tạo tài khoản để dùng.', 'info'); lockScreenNow(); gE('unlock-pass-input').focus(); }, wipe() { triggerEmergencyWipe(); }, logout() { logoutUser(); },
  purpose(e, a) { PCF.applyPurpose(a[0]); }, purposeSel() { PCF.applyPurpose(this.value); showToast(PCF.byId(this.value).note, 'info'); },
  pickImage() { const l = [...(this.files || [])]; this.value = ''; takeFiles(l); },
  async sample() { generateSampleTestImage(true); PCF.st.user = true; setStep('edit'); await runAutoScan('all'); },
  gallery() { const g = gE('sample-gallery'); if (g.classList.contains('hidden')) { toggleSampleGallery(); } else g.classList.add('hidden'); },
  newImage() { resetStart(); }, scan(e, a) { runAutoScan(a[0]); }, undo() { studioUndo(); }, redo() { studioRedo(); },
  ptab(e, a) { document.querySelectorAll('.ptabs button').forEach(b => b.classList.toggle('on', b.dataset.p === a[0])); document.querySelectorAll('.pbody').forEach(b => { b.hidden = b.dataset.p !== a[0]; }); },
  strengthen() { strengthenWeak(); },
  pickRegion(e, a) { studioState.selectedId = studioState.selectedId === a[0] ? null : a[0]; renderRegionsList(); },
  toggleRegion(e, a) { e.stopPropagation(); const r = studioState.regions.find(x => x.id === a[0]); if (!r) return; pushStudioHistory(); r.off = !r.off; r.user = true; studioState.selectedId = r.id; renderRegionsList(); },
  delRegion(e, a) { e.stopPropagation(); deleteRegion(a[0]); },
  overlayUp(e) { handleStudioOverlayUpload(e); }, exportOne() { exportCleanJPG(); }, copies() { PCF.copiesFlow(); }, tpl(e, a) { PCF.applyTpl(a[0]); },
  docUp(e) { const f = this.files[0], ev = { target: this }; if (f && f.size > 40 * 1048576) return showToast('File quá lớn (tối đa 40 MB).', 'error'); handleDocumentFileUpload(ev); }, textIn() { analyzeTextRealtime(); }, nerT() { nerToggle(); }, textCopy() { copySanitizedText(); }, textRewrite() { generateSafeRewrite(); }, relayCopy() { copyForAiSafeRelay(); },
  scamIn() { PCF.renderScam(this.value); }, scamSample(e, a) { gE('scam-in').value = PCF.SCAM_SAMPLES[a[0]][1]; PCF.renderScam(gE('scam-in').value); }, urlIn() { cleanTrackingUrl(); }, urlCopy() { copyCleanedUrl(); },
  vaultAdd(e) { addVaultItem(e); }, rulesAll() { toggleAllPiiRules(true); }, traceUp() { const f = this.files[0]; this.value = ''; if (f) PCF.traceFile(f); },
  async delSent(e, a) { await PXD.dropSent(a[0]); PCF.renderSent(); },
  changePw() { if (currentUser === 'demo') return showToast('Dùng thử không có mật khẩu. Tạo tài khoản để đặt mật khẩu riêng.', 'info'); changeMasterPassword(); }, changeGmailB() { changeGmail(); }, delAcc() { deleteMyAccount(); }, backup() { exportEncryptedBackup(); }, restore(e) { importEncryptedBackup(e); },
  wipeClose() { toggleWipeOnClose(this.checked); }, autoPurge() { if (currentUser === 'demo') { this.value = '0'; return showToast('Dùng thử không có mật khẩu nên không khóa. Tạo tài khoản để dùng.', 'info'); } updateAutoPurgePolicy(this.value); }, purgeRam() { purgeStudioMemoryNow(); resetStart(); }, histClear() { clearHistoryDB(); }, audit() { auditLocalPrivacyStorage(); }
});

// ---- Khởi động ----
function uiInit() {
  demoPaint(); demoRun(); purposeUi();
  gE('purpose-table').innerHTML = `<table><thead><tr><th>Bạn gửi cho</th><th>App để hở</th><th>App che</th></tr></thead><tbody>${PCF.PURPOSES.map(p => `<tr><td><b>${p.name}</b><small>${p.to}</small></td><td><span class="keep">${p.show}</span></td><td><span class="hid">${p.hide}</span></td></tr>`).join('')}</tbody></table>`;
  gE('tpl-list').innerHTML = Object.entries(PCF.TPL).map(([k, v]) => `<button class="btn btn-sm" data-h-click="tpl" data-a="${hA([k])}">${v[0]}</button>`).join('');
  gE('scam-samples').innerHTML = PCF.SCAM_SAMPLES.map((s, i) => `<button class="btn btn-sm" data-h-click="scamSample" data-a="${hA([i])}">${s[0]}</button>`).join('');
  H.ptab(null, ['vung']); toggleManualDrawMode(!matchMedia('(pointer: coarse)').matches);
  const d = gE('studio-drop'); ['dragover', 'dragenter'].forEach(t => d.addEventListener(t, e => { e.preventDefault(); d.classList.add('over'); })); ['dragleave', 'drop'].forEach(t => d.addEventListener(t, () => d.classList.remove('over')));
  document.body.dataset.view = 'landing';
}
window.addEventListener('DOMContentLoaded', uiInit);
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const m = gE('custom-modal'); if (!m.classList.contains('hidden')) gE('modal-cancel').click(); else if (!gE('muc-panel').hidden) H.mucToggle(); });
// đăng xuất: quay về bước đầu để người sau không thấy ảnh cũ
document.addEventListener('pc:view', e => { if (e.detail === 'landing' && !currentUser) resetStart(); });
const _loadSample = loadSample; loadSample = function (p, i) { _loadSample(p, i); PCF.st.user = true; setStep('edit'); renderRegionsList(); };

// Mực đổi trạng thái theo việc đang làm; hỏi nhắc xóa ảnh sau khi tải ảnh giấy tờ
{ const _scan = runAutoScan; runAutoScan = async function () { mucMood('think', true); try { return await _scan.apply(this, arguments); } finally { if (gE('muc-face').dataset.s === 'think') mucMood('idle'); } }; document.addEventListener('pc:image', () => mucMood('sniff', true)); }
{ const _hist = addHistoryRecord; addHistoryRecord = function (m) { const r = _hist.apply(this, arguments); if (/^Xuất (ảnh|gói)|^Bản riêng/.test(m)) setTimeout(() => MUC.afterExport(), 700); return r; }; }
document.addEventListener('pc:view', e => { if (e.detail !== 'app') return; gE('seal-vault').textContent = currentUser === 'demo' ? 'Két thử, chỉ trên máy này' : 'Két khóa bằng mật khẩu'; setTimeout(() => MUC.reminders(), 900); });
