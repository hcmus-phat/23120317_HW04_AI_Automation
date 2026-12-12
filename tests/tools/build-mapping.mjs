// In bảng mapping AT-ID ↔ TC nguồn HW02 từ các file data (để đưa vào báo cáo, tránh chép tay sai).
import fs from 'node:fs';
const j = (f) => JSON.parse(fs.readFileSync(`data/${f}`, 'utf8'));
const esc = (s) => String(s).replace(/\|/g, '\\|');
const rows = { 'FR-05': [], 'FR-10': [], 'FR-18': [] };

const d05 = j('fr05-display.json');
rows['FR-05'].push(['FR05-AT00', 'HW02 FR05-DT01', 'positive', 'UI', 'Trang chủ, 5 SP mẫu', 'đủ 5 thẻ, tên/giá "x.xxx ₫", alt mô tả, đúng 1 `<h1>`']);
for (const t of j('fr05-search.json')) rows['FR-05'].push([t.id, t.ref, t.type, 'UI', `tìm \`${t.keyword}\` (${t.via})`, t.expected.length ? t.expected.join(', ') : '0 SP + empty state']);
for (const t of d05.prices) rows['FR-05'].push([t.id, t.ref, t.type, 'UI', `SP giá ${t.price}`, `"${t.expected}"`]);
for (const t of d05.xss) rows['FR-05'].push([t.id, t.ref, t.type, 'UI', `tìm \`${t.keyword}\``, 'hiển thị nguyên văn, không chèn phần tử, không alert']);
const S = d05.scenarios;
rows['FR-05'].push([S.clearSearch.id, S.clearSearch.ref, S.clearSearch.type, 'UI', `tìm \`${S.clearSearch.first}\` rồi xóa trống`, '5 SP, dòng kết quả ẩn']);
rows['FR-05'].push([S.typingWithoutSubmit.id, S.typingWithoutSubmit.ref, S.typingWithoutSubmit.type, 'UI', `tìm \`${S.typingWithoutSubmit.submitted}\`, gõ \`${S.typingWithoutSubmit.typed}\``, 'dòng kết quả giữ từ khóa đã tìm']);
rows['FR-05'].push([S.apostrophe.id, S.apostrophe.ref, S.apostrophe.type, 'UI', "tìm `'`", 'không lộ lỗi DB, empty state']);
rows['FR-05'].push([S.emptyCatalog.id, S.emptyCatalog.ref, S.emptyCatalog.type, 'UI+API', 'xóa 5 SP', 'empty state']);
rows['FR-05'].push([S.serverErrorHtml.id, S.serverErrorHtml.ref, S.serverErrorHtml.type, 'UI (mock)', 'API trả 500 + HTML', 'không render HTML, 1 `<h1>`, không lộ SQLITE_ERROR']);
rows['FR-05'].push([S.slowNetwork.id, S.slowNetwork.ref, S.slowNetwork.type, 'UI (mock delay)', `API chậm ${S.slowNetwork.delayMs} ms`, 'có chỉ báo loading']);
rows['FR-05'].push([S.englishLocale.id, S.englishLocale.ref, S.englishLocale.type, 'UI', 'locale en-US', `"${S.englishLocale.expected}"`]);

const d10 = j('fr10-state-machine.json');
for (const t of d10.cancelButtonByState) rows['FR-10'].push([t.id, t.ref, t.type, 'UI (Hồ sơ)', `đơn ${t.state}`, t.cancelVisible ? 'có nút Hủy đơn' : 'không có nút Hủy đơn']);
for (const t of d10.userCancelViaUi) rows['FR-10'].push([t.id, t.ref, t.type, 'UI (Hồ sơ)', `bấm Hủy đơn ở đơn ${t.state}`, `alert "${t.alert}", nhãn Đã hủy, DB ${t.final}`]);
const a = d10.adminPathViaUi;
rows['FR-10'].push([a.id, a.ref, a.type, 'UI (Admin + Hồ sơ)', a.steps.map((s) => s.button).join(' → '), 'nhãn cập nhật từng bước; user thấy "Đã giao"']);
const st = d10.staleCancel;
rows['FR-10'].push([st.id, st.ref, st.type, 'UI (Hồ sơ)', 'trang mở sẵn, đơn đã sang delivered, bấm Hủy', `alert chứa "${st.alertContains}", giữ ${st.final}`]);
for (const t of d10.authGuards) rows['FR-10'].push([t.id, t.ref, t.type, 'API', `${t.call}, token ${t.token}`, `HTTP ${t.expectStatus}, giữ pending`]);
for (const t of d10.invalidTransitions) rows['FR-10'].push([t.id, t.ref, t.type, 'API', `${t.actor}: ${t.from} → ${t.to}`, `HTTP ${t.expectStatus[0] === t.expectStatus[1] ? t.expectStatus[0] : '4xx'}${t.errorPattern ? ` "${t.errorPattern}…"` : ''}, giữ ${t.from}`]);

const d18 = j('fr18-admin-orders.json');
rows['FR-18'].push([d18.listing.id, d18.listing.ref, d18.listing.type, 'UI (Admin)', '2 đơn của 2 user', 'đúng người đặt / tổng tiền / địa chỉ / nhãn từng ô']);
for (const t of d18.buttonsByState) rows['FR-18'].push([t.id, t.ref, t.type, 'UI (Admin)', `đơn ${t.state}`, t.buttons.length ? `nút: ${t.buttons.join(', ')}` : 'không có nút']);
for (const t of d18.actions) rows['FR-18'].push([t.id, t.ref, t.type, 'UI (Admin)', `bấm "${t.button}" ở đơn ${t.state}`, `"${t.label}", DB ${t.to}`]);
for (const t of d18.money) rows['FR-18'].push([t.id, t.ref, t.type, 'UI (Admin)', `tổng tiền ${t.amount}`, `"${t.expected}"`]);
for (const t of d18.addresses) rows['FR-18'].push([t.id, t.ref, t.type, 'UI (Admin)', `địa chỉ ${t.address === null ? '(không gửi)' : '`' + t.address + '`'}`, `"${t.expectedText}"${t.forbiddenSelector ? ', không chèn phần tử, không alert' : ''}`]);
rows['FR-18'].push([d18.access.nonAdminLogin.id, d18.access.nonAdminLogin.ref, d18.access.nonAdminLogin.type, 'UI (Admin)', 'đăng nhập bằng test@eshop.com', `alert "${d18.access.nonAdminLogin.alert}", ở lại form`]);
rows['FR-18'].push([d18.access.userTokenInjected.id, d18.access.userTokenInjected.ref, d18.access.userTokenInjected.type, 'UI (Admin)', 'token user đặt vào adminToken', 'bị đẩy về form đăng nhập']);
rows['FR-18'].push([d18.englishLocale.id, d18.englishLocale.ref, d18.englishLocale.type, 'UI (Admin)', 'locale en-US', `"${d18.englishLocale.expected}"`]);
rows['FR-18'].push([d18.htmlUserName.id, d18.htmlUserName.ref, d18.htmlUserName.type, 'UI (Admin)', `user tên \`${d18.htmlUserName.user.name}\` đặt hàng`, `"${d18.htmlUserName.expectedText}" nguyên văn`]);
rows['FR-18'].push([d18.staleAction.id, d18.staleAction.ref, d18.staleAction.type, 'UI (Admin)', `user đã hủy, admin bấm "${d18.staleAction.button}"`, 'HTTP 400 + alert "Lỗi: …", DB canceled']);

let md = '## 3. Test case được tự động hóa (mapping với HW02)\n\n';
for (const [fr, list] of Object.entries(rows)) {
  const cnt = (t) => list.filter((r) => r[2] === t).length;
  md += `### ${fr} – ${list.length} test (positive ${cnt('positive')} · negative ${cnt('negative')} · edge ${cnt('edge')})\n\n| AT-ID | TC nguồn | Loại | Tầng | Dữ liệu | Kỳ vọng (theo đặc tả) |\n|---|---|---|---|---|---|\n`;
  for (const r of list) md += `| ${r.map(esc).join(' | ')} |\n`;
  md += '\n';
}
fs.writeFileSync('results/mapping.md', md);
console.log(Object.fromEntries(Object.entries(rows).map(([k, v]) => [k, v.length])));
