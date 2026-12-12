# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fr05-search.spec.ts >> FR-05 Xem danh sách & tìm kiếm sản phẩm >> FR05-AT10 [negative] từ khóa chỉ có trong mô tả (không tìm theo mô tả): "Apple"
- Location: specs\fr05-search.spec.ts:32:5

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
  - textbox "Tìm kiếm...": Apple
  - button "Tìm"
  - text: "Kết quả tìm kiếm cho: Apple"
- contentinfo: © 2026 EShop SUT. Dành cho mục đích kiểm thử.
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import { HomePage } from '../pages/HomePage';
  3   | import { resetDb, collectDialogs, createProduct, deleteProduct, linkBug, norm } from '../helpers/sut';
  4   | import searchCases from '../data/fr05-search.json';
  5   | import display from '../data/fr05-display.json';
  6   | 
  7   | const S = display.scenarios;
  8   | 
  9   | test.describe('FR-05 Xem danh sách & tìm kiếm sản phẩm', () => {
  10  |   // Fix review: v1 chỉ reset 1 lần (beforeAll) → sản phẩm tạo ở test giá rò sang test khác.
  11  |   test.beforeEach(() => resetDb());
  12  | 
  13  |   test('FR05-AT00 [positive] trang chủ hiển thị đủ sản phẩm mẫu (ảnh, tên, giá, 1 thẻ h1)', async ({ page }) => {
  14  |     const home = new HomePage(page);
  15  |     await home.open();
  16  |     // Pattern 1 – đếm phần tử (toHaveCount)
  17  |     await expect(home.cards).toHaveCount(display.seed.length);
  18  |     // Pattern 2 – so khớp danh sách text theo thứ tự (toHaveText với mảng)
  19  |     await expect(home.names).toHaveText(display.seed.map((p) => p.name));
  20  |     // Fix review: v1 dừng ở lỗi đầu tiên → dùng soft assertion để thấy hết vi phạm của 1 trang.
  21  |     for (const p of display.seed) {
  22  |       const card = home.card(p.name);
  23  |       // Pattern 3 – thuộc tính (alt mô tả, FR-24)
  24  |       await expect.soft(card.locator('img'), `${p.name}: ảnh phải có alt mô tả`).toHaveAttribute('alt', /\S+/, { timeout: 1_000 });
  25  |       await expect.soft(card, `${p.name}: giá đúng định dạng FR-21`).toContainText(p.price, { timeout: 1_000 });
  26  |     }
  27  |     await expect.soft(page.locator('h1'), 'FR-05/FR-21: đúng 1 thẻ <h1>').toHaveCount(1);
  28  |     linkBug('BUG-FR05-01 (giá "VND"), BUG-FR05-02 (alt rỗng), BUG-FR05-03 (2 thẻ h1)');
  29  |   });
  30  | 
  31  |   for (const tc of searchCases) {
  32  |     test(`${tc.id} [${tc.type}] ${tc.title}: "${tc.keyword}"`, async ({ page }) => {
  33  |       const home = new HomePage(page);
  34  |       await home.open();
  35  |       const sent = await home.search(tc.keyword, tc.via as 'button' | 'enter');
  36  |       // Fix review: v1 không kiểm tra từ khóa thực sự gửi lên server (lỗi không encode URL bị che).
  37  |       expect.soft(sent, 'từ khóa server nhận phải đúng từ khóa người dùng nhập').toBe(tc.keyword);
  38  |       // Pattern 4 – echo từ khóa hiển thị dạng text (toContainText)
  39  |       await expect.soft(home.echo).toContainText(tc.keyword);
  40  |       if (tc.expected.length === 0) {
  41  |         // Fix review: v1 dùng toHaveText([]) → pass "rỗng" cả khi trang chưa tải xong. Thêm 2 kiểm tra dương:
  42  |         await expect(home.cards).toHaveCount(0);
> 43  |         await expect(home.emptyState(), 'FR-05/FR-24: phải có empty state').toBeVisible();
      |                                                                             ^ Error: FR-05/FR-24: phải có empty state
  44  |       } else {
  45  |         await expect(home.names).toHaveText(tc.expected);
  46  |       }
  47  |       if (['FR05-AT05', 'FR05-AT11', 'FR05-AT12', 'FR05-AT13'].includes(tc.id) || tc.expected.length === 0) {
  48  |         linkBug(
  49  |           {
  50  |             'FR05-AT05': 'BUG-FR05-04 (không phân biệt hoa/thường với chữ có dấu)',
  51  |             'FR05-AT11': 'BUG-FR05-05 (SQL Injection)',
  52  |             'FR05-AT12': 'BUG-FR05-06 (% không được escape)',
  53  |             'FR05-AT13': 'BUG-FR05-07 (không encode URL)',
  54  |           }[tc.id] ?? 'BUG-FR05-08 (không có empty state)',
  55  |         );
  56  |       }
  57  |     });
  58  |   }
  59  | 
  60  |   for (const p of display.prices) {
  61  |     test(`${p.id} [${p.type}] giá ${p.price} hiển thị "${p.expected}"`, async ({ page, request }) => {
  62  |       await createProduct(request, { name: p.name, price: p.price });
  63  |       const home = new HomePage(page);
  64  |       await home.open();
  65  |       const priceText = await home.card(p.name).locator('p').first().textContent();
  66  |       // Pattern 5 – so sánh giá trị sau chuẩn hóa (toBe) – tránh NBSP khác nhau giữa trình duyệt
  67  |       expect(norm(priceText)).toBe(p.expected);
  68  |       linkBug('BUG-FR05-01');
  69  |     });
  70  |   }
  71  | 
  72  |   for (const x of display.xss) {
  73  |     test(`${x.id} [${x.type}] từ khóa HTML phải hiển thị an toàn: ${x.keyword}`, async ({ page }) => {
  74  |       const dialogs = collectDialogs(page);
  75  |       const home = new HomePage(page);
  76  |       await home.open();
  77  |       await home.search(x.keyword);
  78  |       await expect.soft(home.echo, 'từ khóa hiển thị nguyên văn').toContainText(x.keyword);
  79  |       await expect.soft(home.main.locator(x.forbiddenSelector), 'không chèn phần tử HTML từ từ khóa').toHaveCount(0);
  80  |       // Fix review: v1 kiểm tra dialog ngay sau khi bấm → alert do onerror bắn trễ (sau khi ảnh "x" lỗi 404)
  81  |       // có thể bị bỏ sót. Chờ mạng rảnh (ảnh đã tải xong/lỗi xong) rồi mới kết luận.
  82  |       await page.waitForLoadState('networkidle');
  83  |       expect(dialogs, 'không có hộp thoại alert (XSS)').toEqual([]);
  84  |       linkBug('BUG-FR05-09 (Reflected XSS)');
  85  |     });
  86  |   }
  87  | 
  88  |   test(`${S.clearSearch.id} [${S.clearSearch.type}] xóa từ khóa rồi Tìm → hiện lại toàn bộ sản phẩm`, async ({ page }) => {
  89  |     const home = new HomePage(page);
  90  |     await home.open();
  91  |     await home.search(S.clearSearch.first);
  92  |     await expect(home.cards).toHaveCount(1);
  93  |     await home.search(S.clearSearch.second);
  94  |     await expect(home.cards).toHaveCount(display.seed.length);
  95  |     await expect(home.echo).toBeHidden();
  96  |   });
  97  | 
  98  |   test(`${S.typingWithoutSubmit.id} [${S.typingWithoutSubmit.type}] gõ thêm nhưng chưa bấm Tìm → dòng kết quả giữ từ khóa đã tìm`, async ({ page }) => {
  99  |     const home = new HomePage(page);
  100 |     await home.open();
  101 |     await home.search(S.typingWithoutSubmit.submitted);
  102 |     await home.input.fill(S.typingWithoutSubmit.typed);
  103 |     await expect(home.cards).toHaveCount(1);
  104 |     // Pattern 6 – regex khớp toàn bộ text
  105 |     await expect(home.echo).toHaveText(new RegExp(`:\\s*${S.typingWithoutSubmit.submitted}$`));
  106 |     linkBug('BUG-FR05-10 (dòng kết quả bám theo ô input)');
  107 |   });
  108 | 
  109 |   test(`${S.apostrophe.id} [${S.apostrophe.type}] từ khóa "'" không làm lộ lỗi CSDL`, async ({ page }) => {
  110 |     const home = new HomePage(page);
  111 |     await home.open();
  112 |     await home.search(S.apostrophe.keyword);
  113 |     for (const leak of S.apostrophe.leakPatterns) {
  114 |       await expect.soft(page.getByText(leak)).toHaveCount(0);
  115 |     }
  116 |     await expect(home.emptyState()).toBeVisible();
  117 |     linkBug('BUG-FR05-05 (SQL Injection / lộ lỗi DB)');
  118 |   });
  119 | 
  120 |   test(`${S.emptyCatalog.id} [${S.emptyCatalog.type}] không có sản phẩm nào → empty state`, async ({ page, request }) => {
  121 |     for (const id of S.emptyCatalog.deleteIds) await deleteProduct(request, id);
  122 |     const home = new HomePage(page);
  123 |     await home.open();
  124 |     await expect(home.cards).toHaveCount(0);
  125 |     await expect(home.emptyState()).toBeVisible();
  126 |     linkBug('BUG-FR05-08');
  127 |   });
  128 | 
  129 |   test(`${S.serverErrorHtml.id} [${S.serverErrorHtml.type}] API trả HTML lỗi 500 → không render HTML, không lộ lỗi DB`, async ({ page }) => {
  130 |     await page.route('**/api/products**', (route) =>
  131 |       route.fulfill({ status: S.serverErrorHtml.status, contentType: 'text/html', body: S.serverErrorHtml.body }),
  132 |     );
  133 |     await page.goto('http://localhost:5173/');
  134 |     await expect(page.getByRole('heading', { name: 'Danh sách sản phẩm' })).toBeVisible();
  135 |     await expect.soft(page.locator('h1')).toHaveCount(1);
  136 |     await expect(page.getByText('SQLITE_ERROR')).toHaveCount(0);
  137 |     linkBug('BUG-FR05-11 (render HTML lỗi từ server)');
  138 |   });
  139 | 
  140 |   test.describe(() => {
  141 |     test.use({ locale: S.englishLocale.locale });
  142 |     test(`${S.englishLocale.id} [${S.englishLocale.type}] locale en-US vẫn hiển thị giá kiểu Việt Nam`, async ({ page }) => {
  143 |       const home = new HomePage(page);
```