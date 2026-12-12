import { test, expect, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { resetDb, collectDialogs, createProduct, deleteProduct, linkBug, norm } from '../helpers/sut';
import searchCases from '../data/fr05-search.json';
import display from '../data/fr05-display.json';

const S = display.scenarios;
/** Vùng thông báo lỗi trong <main> (bất kỳ text chứa "lỗi"/"error"). */
const errorMessage = (page: Page) => page.getByRole('main').getByText(/lỗi|error/i).first();

test.describe('FR-05 Xem danh sách & tìm kiếm sản phẩm', () => {
  // Fix review: v1 chỉ reset 1 lần (beforeAll) → sản phẩm tạo ở test giá rò sang test khác.
  test.beforeEach(() => resetDb());

  test('FR05-AT00 [positive] trang chủ hiển thị đủ sản phẩm mẫu (ảnh, tên, giá, 1 thẻ h1)', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    // Pattern 1 – đếm phần tử (toHaveCount)
    await expect(home.cards).toHaveCount(display.seed.length);
    // Pattern 2 – so khớp danh sách text theo thứ tự (toHaveText với mảng)
    await expect(home.names).toHaveText(display.seed.map((p) => p.name));
    // Fix review: v1 dừng ở lỗi đầu tiên → dùng soft assertion để thấy hết vi phạm của 1 trang.
    for (const p of display.seed) {
      const card = home.card(p.name);
      // Pattern 3 – thuộc tính (alt mô tả, FR-24)
      await expect.soft(card.locator('img'), `${p.name}: ảnh phải có alt mô tả`).toHaveAttribute('alt', /\S+/, { timeout: 1_000 });
      await expect.soft(card, `${p.name}: giá đúng định dạng FR-21`).toContainText(p.price, { timeout: 1_000 });
    }
    await expect.soft(page.locator('h1'), 'FR-05/FR-21: đúng 1 thẻ <h1>').toHaveCount(1);
    linkBug('BUG-FR05-01 (giá "VND"), BUG-FR05-02 (alt rỗng), BUG-FR05-03 (2 thẻ h1)');
  });

  for (const tc of searchCases) {
    test(`${tc.id} [${tc.type}] ${tc.title}: "${tc.keyword}"`, async ({ page }) => {
      const home = new HomePage(page);
      await home.open();
      const sent = await home.search(tc.keyword, tc.via as 'button' | 'enter');
      // Fix review: v1 không kiểm tra từ khóa thực sự gửi lên server (lỗi không encode URL bị che).
      expect.soft(sent, 'từ khóa server nhận phải đúng từ khóa người dùng nhập').toBe(tc.keyword);
      // Pattern 4 – echo từ khóa hiển thị dạng text (toContainText)
      await expect.soft(home.echo).toContainText(tc.keyword);
      if (tc.expected.length === 0) {
        // Fix review: v1 dùng toHaveText([]) → pass "rỗng" cả khi trang chưa tải xong. Thêm 2 kiểm tra dương:
        await expect(home.cards).toHaveCount(0);
        await expect(home.emptyState(), 'FR-05/FR-24: phải có empty state').toBeVisible();
      } else {
        await expect(home.names).toHaveText(tc.expected);
      }
      if (['FR05-AT05', 'FR05-AT11', 'FR05-AT12', 'FR05-AT13'].includes(tc.id) || tc.expected.length === 0) {
        linkBug(
          {
            'FR05-AT05': 'BUG-FR05-04 (không phân biệt hoa/thường với chữ có dấu)',
            'FR05-AT11': 'BUG-FR05-05 (SQL Injection)',
            'FR05-AT12': 'BUG-FR05-06 (% không được escape)',
            'FR05-AT13': 'BUG-FR05-07 (không encode URL)',
          }[tc.id] ?? 'BUG-FR05-08 (không có empty state)',
        );
      }
    });
  }

  for (const p of display.prices) {
    test(`${p.id} [${p.type}] giá ${p.price} hiển thị "${p.expected}"`, async ({ page, request }) => {
      await createProduct(request, { name: p.name, price: p.price });
      const home = new HomePage(page);
      await home.open();
      const priceText = await home.card(p.name).locator('p').first().textContent();
      // Pattern 5 – so sánh giá trị sau chuẩn hóa (toBe) – tránh NBSP khác nhau giữa trình duyệt
      expect(norm(priceText)).toBe(p.expected);
      linkBug('BUG-FR05-01');
    });
  }

  for (const x of display.xss) {
    test(`${x.id} [${x.type}] từ khóa HTML phải hiển thị an toàn: ${x.keyword}`, async ({ page }) => {
      const dialogs = collectDialogs(page);
      const home = new HomePage(page);
      await home.open();
      await home.search(x.keyword);
      await expect.soft(home.echo, 'từ khóa hiển thị nguyên văn').toContainText(x.keyword);
      await expect.soft(home.main.locator(x.forbiddenSelector), 'không chèn phần tử HTML từ từ khóa').toHaveCount(0);
      // Fix review: v1 kiểm tra dialog ngay sau khi bấm → alert do onerror bắn trễ (sau khi ảnh "x" lỗi 404)
      // có thể bị bỏ sót. Chờ mạng rảnh (ảnh đã tải xong/lỗi xong) rồi mới kết luận.
      await page.waitForLoadState('networkidle');
      expect(dialogs, 'không có hộp thoại alert (XSS)').toEqual([]);
      linkBug('BUG-FR05-09 (Reflected XSS)');
    });
  }

  test(`${S.clearSearch.id} [${S.clearSearch.type}] xóa từ khóa rồi Tìm → hiện lại toàn bộ sản phẩm`, async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.search(S.clearSearch.first);
    await expect(home.cards).toHaveCount(1);
    await home.search(S.clearSearch.second);
    await expect(home.cards).toHaveCount(display.seed.length);
    await expect(home.echo).toBeHidden();
  });

  test(`${S.typingWithoutSubmit.id} [${S.typingWithoutSubmit.type}] gõ thêm nhưng chưa bấm Tìm → dòng kết quả giữ từ khóa đã tìm`, async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.search(S.typingWithoutSubmit.submitted);
    await home.input.fill(S.typingWithoutSubmit.typed);
    await expect(home.cards).toHaveCount(1);
    // Pattern 6 – regex khớp toàn bộ text
    await expect(home.echo).toHaveText(new RegExp(`:\\s*${S.typingWithoutSubmit.submitted}$`));
    linkBug('BUG-FR05-10 (dòng kết quả bám theo ô input)');
  });

  test(`${S.apostrophe.id} [${S.apostrophe.type}] từ khóa "'" không làm lộ lỗi CSDL`, async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.search(S.apostrophe.keyword);
    for (const leak of S.apostrophe.leakPatterns) {
      await expect.soft(page.getByText(leak)).toHaveCount(0);
    }
    await expect(home.emptyState()).toBeVisible();
    linkBug('BUG-FR05-05 (SQL Injection / lộ lỗi DB)');
  });

  test(`${S.emptyCatalog.id} [${S.emptyCatalog.type}] không có sản phẩm nào → empty state`, async ({ page, request }) => {
    for (const id of S.emptyCatalog.deleteIds) await deleteProduct(request, id);
    const home = new HomePage(page);
    await home.open();
    await expect(home.cards).toHaveCount(0);
    await expect(home.emptyState()).toBeVisible();
    linkBug('BUG-FR05-08');
  });

  test(`${S.serverErrorHtml.id} [${S.serverErrorHtml.type}] API trả HTML lỗi 500 → không render HTML, không lộ lỗi DB`, async ({ page }) => {
    // Fix review (phát hiện khi chạy WebKit): mock thiếu header CORS → WebKit chặn response, trang trống,
    // và test assert ngay khi thấy tiêu đề → PASS giả. Thêm CORS như server thật (cors()) + chờ response mock.
    await page.route('**/api/products**', (route) =>
      route.fulfill({
        status: S.serverErrorHtml.status,
        contentType: 'text/html',
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: S.serverErrorHtml.body,
      }),
    );
    const mocked = page.waitForResponse((r) => r.url().includes('/api/products'));
    await page.goto('http://localhost:5173/');
    await mocked;
    await expect(page.getByRole('heading', { name: 'Danh sách sản phẩm' })).toBeVisible();
    // Neo dương: trang phải phản ứng với lỗi (hiển thị thông báo lỗi nào đó), không được im lặng.
    await expect(errorMessage(page), 'phải có thông báo lỗi cho người dùng').toBeVisible();
    await expect.soft(page.locator('h1')).toHaveCount(1);
    await expect(page.getByText('SQLITE_ERROR')).toHaveCount(0);
    linkBug('BUG-FR05-11 (render HTML lỗi từ server)');
  });

  test(`${S.slowNetwork.id} [${S.slowNetwork.type}] API chậm ${S.slowNetwork.delayMs} ms → có chỉ báo loading trong lúc chờ`, async ({ page }) => {
    await page.route('**/api/products**', async (route) => {
      await new Promise((r) => setTimeout(r, S.slowNetwork.delayMs));
      await route.continue();
    });
    const home = new HomePage(page);
    await page.goto('http://localhost:5173/');
    // Trong thời gian chờ: chưa có thẻ nào, phải thấy chỉ báo loading (FR-05 "trạng thái loading").
    await expect(home.cards).toHaveCount(0);
    const loading = home.main
      .getByText(new RegExp(S.slowNetwork.loadingPattern, 'i'))
      .or(home.main.locator('[role="status"], [aria-busy="true"], .animate-spin'));
    await expect(loading.first(), 'chỉ báo loading').toBeVisible({ timeout: S.slowNetwork.delayMs - 1000 });
    linkBug('BUG-FR05-12 (không có trạng thái loading)');
  });

  test.describe(() => {
    test.use({ locale: S.englishLocale.locale });
    test(`${S.englishLocale.id} [${S.englishLocale.type}] locale en-US vẫn hiển thị giá kiểu Việt Nam`, async ({ page }) => {
      const home = new HomePage(page);
      await home.open();
      const priceText = await home.card(S.englishLocale.name).locator('p').first().textContent();
      expect(norm(priceText)).toBe(S.englishLocale.expected);
      linkBug('BUG-FR05-01');
    });
  });
});
