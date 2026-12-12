# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr05-search.spec.ts >> FR-05 Xem danh sách & tìm kiếm sản phẩm >> FR05-AT14 [edge] emoji 4 byte: "📱"
- Location: specs\fr05-search.spec.ts:34:5

# Error details

```
Error: FR-05/FR-24: phải có empty state

expect(locator).toBeVisible() failed

Locator: getByRole('main').getByText(/(không tìm thấy|không có|chưa có).*(sản phẩm|kết quả)/i)
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - FR-05/FR-24: phải có empty state getByRole('main').getByText(/(không tìm thấy|không có|chưa có).*(sản phẩm|kết quả)/i) with timeout 5000ms
  - waiting for getByRole('main').getByText(/(không tìm thấy|không có|chưa có).*(sản phẩm|kết quả)/i)

```

```yaml
- banner:
  - link "EShop":
    - /url: /
  - navigation:
    - link "Giỏ hàng":
      - /url: /cart
    - link "Đăng nhập":
      - /url: /login
    - link "Đăng ký":
      - /url: /register
- main:
  - heading "Danh sách sản phẩm" [level=1]
  - textbox "Tìm kiếm...": 📱
  - button "Tìm"
  - text: "Kết quả tìm kiếm cho: 📱"
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1   | import { test, expect, Page } from '@playwright/test';
  2   | import { HomePage } from '../pages/HomePage';
  3   | import { resetDb, collectDialogs, createProduct, deleteProduct, linkBug, norm } from '../helpers/sut';
  4   | import searchCases from '../data/fr05-search.json';
  5   | import display from '../data/fr05-display.json';
  6   | 
  7   | const S = display.scenarios;
  8   | /** Vùng thông báo lỗi trong <main> (bất kỳ text chứa "lỗi"/"error"). */
  9   | const errorMessage = (page: Page) => page.getByRole('main').getByText(/lỗi|error/i).first();
  10  | 
  11  | test.describe('FR-05 Xem danh sách & tìm kiếm sản phẩm', () => {
  12  |   // Fix review: v1 chỉ reset 1 lần (beforeAll) → sản phẩm tạo ở test giá rò sang test khác.
  13  |   test.beforeEach(() => resetDb());
  14  | 
  15  |   test('FR05-AT00 [positive] trang chủ hiển thị đủ sản phẩm mẫu (ảnh, tên, giá, 1 thẻ h1)', async ({ page }) => {
  16  |     const home = new HomePage(page);
  17  |     await home.open();
  18  |     // Pattern 1 – đếm phần tử (toHaveCount)
  19  |     await expect(home.cards).toHaveCount(display.seed.length);
  20  |     // Pattern 2 – so khớp danh sách text theo thứ tự (toHaveText với mảng)
  21  |     await expect(home.names).toHaveText(display.seed.map((p) => p.name));
  22  |     // Fix review: v1 dừng ở lỗi đầu tiên → dùng soft assertion để thấy hết vi phạm của 1 trang.
  23  |     for (const p of display.seed) {
  24  |       const card = home.card(p.name);
  25  |       // Pattern 3 – thuộc tính (alt mô tả, FR-24)
  26  |       await expect.soft(card.locator('img'), `${p.name}: ảnh phải có alt mô tả`).toHaveAttribute('alt', /\S+/, { timeout: 1_000 });
  27  |       await expect.soft(card, `${p.name}: giá đúng định dạng FR-21`).toContainText(p.price, { timeout: 1_000 });
  28  |     }
  29  |     await expect.soft(page.locator('h1'), 'FR-05/FR-21: đúng 1 thẻ <h1>').toHaveCount(1);
  30  |     linkBug('BUG-FR05-01 (giá "VND"), BUG-FR05-02 (alt rỗng), BUG-FR05-03 (2 thẻ h1)');
  31  |   });
  32  | 
  33  |   for (const tc of searchCases) {
  34  |     test(`${tc.id} [${tc.type}] ${tc.title}: "${tc.keyword}"`, async ({ page }) => {
  35  |       const home = new HomePage(page);
  36  |       await home.open();
  37  |       const sent = await home.search(tc.keyword, tc.via as 'button' | 'enter');
  38  |       // Fix review: v1 không kiểm tra từ khóa thực sự gửi lên server (lỗi không encode URL bị che).
  39  |       expect.soft(sent, 'từ khóa server nhận phải đúng từ khóa người dùng nhập').toBe(tc.keyword);
  40  |       // Pattern 4 – echo từ khóa hiển thị dạng text (toContainText)
  41  |       await expect.soft(home.echo).toContainText(tc.keyword);
  42  |       if (tc.expected.length === 0) {
  43  |         // Fix review: v1 dùng toHaveText([]) → pass "rỗng" cả khi trang chưa tải xong. Thêm 2 kiểm tra dương:
  44  |         await expect(home.cards).toHaveCount(0);
> 45  |         await expect(home.emptyState(), 'FR-05/FR-24: phải có empty state').toBeVisible();
      |                                                                             ^ Error: FR-05/FR-24: phải có empty state
  46  |       } else {
  47  |         await expect(home.names).toHaveText(tc.expected);
  48  |       }
  49  |       if (['FR05-AT05', 'FR05-AT11', 'FR05-AT12', 'FR05-AT13'].includes(tc.id) || tc.expected.length === 0) {
  50  |         linkBug(
  51  |           {
  52  |             'FR05-AT05': 'BUG-FR05-04 (không phân biệt hoa/thường với chữ có dấu)',
  53  |             'FR05-AT11': 'BUG-FR05-05 (SQL Injection)',
  54  |             'FR05-AT12': 'BUG-FR05-06 (% không được escape)',
  55  |             'FR05-AT13': 'BUG-FR05-07 (không encode URL)',
  56  |           }[tc.id] ?? 'BUG-FR05-08 (không có empty state)',
  57  |         );
  58  |       }
  59  |     });
  60  |   }
  61  | 
  62  |   for (const p of display.prices) {
  63  |     test(`${p.id} [${p.type}] giá ${p.price} hiển thị "${p.expected}"`, async ({ page, request }) => {
  64  |       await createProduct(request, { name: p.name, price: p.price });
  65  |       const home = new HomePage(page);
  66  |       await home.open();
  67  |       const priceText = await home.card(p.name).locator('p').first().textContent();
  68  |       // Pattern 5 – so sánh giá trị sau chuẩn hóa (toBe) – tránh NBSP khác nhau giữa trình duyệt
  69  |       expect(norm(priceText)).toBe(p.expected);
  70  |       linkBug('BUG-FR05-01');
  71  |     });
  72  |   }
  73  | 
  74  |   for (const x of display.xss) {
  75  |     test(`${x.id} [${x.type}] từ khóa HTML phải hiển thị an toàn: ${x.keyword}`, async ({ page }) => {
  76  |       const dialogs = collectDialogs(page);
  77  |       const home = new HomePage(page);
  78  |       await home.open();
  79  |       await home.search(x.keyword);
  80  |       await expect.soft(home.echo, 'từ khóa hiển thị nguyên văn').toContainText(x.keyword);
  81  |       await expect.soft(home.main.locator(x.forbiddenSelector), 'không chèn phần tử HTML từ từ khóa').toHaveCount(0);
  82  |       // Fix review: v1 kiểm tra dialog ngay sau khi bấm → alert do onerror bắn trễ (sau khi ảnh "x" lỗi 404)
  83  |       // có thể bị bỏ sót. Chờ mạng rảnh (ảnh đã tải xong/lỗi xong) rồi mới kết luận.
  84  |       await page.waitForLoadState('networkidle');
  85  |       expect(dialogs, 'không có hộp thoại alert (XSS)').toEqual([]);
  86  |       linkBug('BUG-FR05-09 (Reflected XSS)');
  87  |     });
  88  |   }
  89  | 
  90  |   test(`${S.clearSearch.id} [${S.clearSearch.type}] xóa từ khóa rồi Tìm → hiện lại toàn bộ sản phẩm`, async ({ page }) => {
  91  |     const home = new HomePage(page);
  92  |     await home.open();
  93  |     await home.search(S.clearSearch.first);
  94  |     await expect(home.cards).toHaveCount(1);
  95  |     await home.search(S.clearSearch.second);
  96  |     await expect(home.cards).toHaveCount(display.seed.length);
  97  |     await expect(home.echo).toBeHidden();
  98  |   });
  99  | 
  100 |   test(`${S.typingWithoutSubmit.id} [${S.typingWithoutSubmit.type}] gõ thêm nhưng chưa bấm Tìm → dòng kết quả giữ từ khóa đã tìm`, async ({ page }) => {
  101 |     const home = new HomePage(page);
  102 |     await home.open();
  103 |     await home.search(S.typingWithoutSubmit.submitted);
  104 |     await home.input.fill(S.typingWithoutSubmit.typed);
  105 |     await expect(home.cards).toHaveCount(1);
  106 |     // Pattern 6 – regex khớp toàn bộ text
  107 |     await expect(home.echo).toHaveText(new RegExp(`:\\s*${S.typingWithoutSubmit.submitted}$`));
  108 |     linkBug('BUG-FR05-10 (dòng kết quả bám theo ô input)');
  109 |   });
  110 | 
  111 |   test(`${S.apostrophe.id} [${S.apostrophe.type}] từ khóa "'" không làm lộ lỗi CSDL`, async ({ page }) => {
  112 |     const home = new HomePage(page);
  113 |     await home.open();
  114 |     await home.search(S.apostrophe.keyword);
  115 |     for (const leak of S.apostrophe.leakPatterns) {
  116 |       await expect.soft(page.getByText(leak)).toHaveCount(0);
  117 |     }
  118 |     await expect(home.emptyState()).toBeVisible();
  119 |     linkBug('BUG-FR05-05 (SQL Injection / lộ lỗi DB)');
  120 |   });
  121 | 
  122 |   test(`${S.emptyCatalog.id} [${S.emptyCatalog.type}] không có sản phẩm nào → empty state`, async ({ page, request }) => {
  123 |     for (const id of S.emptyCatalog.deleteIds) await deleteProduct(request, id);
  124 |     const home = new HomePage(page);
  125 |     await home.open();
  126 |     await expect(home.cards).toHaveCount(0);
  127 |     await expect(home.emptyState()).toBeVisible();
  128 |     linkBug('BUG-FR05-08');
  129 |   });
  130 | 
  131 |   test(`${S.serverErrorHtml.id} [${S.serverErrorHtml.type}] API trả HTML lỗi 500 → không render HTML, không lộ lỗi DB`, async ({ page }) => {
  132 |     // Fix review (phát hiện khi chạy WebKit): mock thiếu header CORS → WebKit chặn response, trang trống,
  133 |     // và test assert ngay khi thấy tiêu đề → PASS giả. Thêm CORS như server thật (cors()) + chờ response mock.
  134 |     await page.route('**/api/products**', (route) =>
  135 |       route.fulfill({
  136 |         status: S.serverErrorHtml.status,
  137 |         contentType: 'text/html',
  138 |         headers: { 'Access-Control-Allow-Origin': '*' },
  139 |         body: S.serverErrorHtml.body,
  140 |       }),
  141 |     );
  142 |     const mocked = page.waitForResponse((r) => r.url().includes('/api/products'));
  143 |     await page.goto('http://localhost:5173/');
  144 |     await mocked;
  145 |     await expect(page.getByRole('heading', { name: 'Danh sách sản phẩm' })).toBeVisible();
```