import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { resetDb, API, collectDialogs } from '../helpers/sut';
import searchCases from '../data/fr05-search.json';
import display from '../data/fr05-display.json';

test.describe('FR-05 Xem danh sách & tìm kiếm sản phẩm', () => {
  test.beforeAll(() => resetDb());

  test('FR05-AT00 trang chủ hiển thị đủ sản phẩm mẫu', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(home.cards).toHaveCount(display.seed.length);
    for (const p of display.seed) {
      await expect(home.card(p.name)).toContainText(p.price);
    }
    await expect(page.locator('h1')).toHaveCount(1);
  });

  for (const tc of searchCases) {
    test(`${tc.id} [${tc.type}] ${tc.title}: "${tc.keyword}"`, async ({ page }) => {
      const home = new HomePage(page);
      await home.open();
      await home.search(tc.keyword, tc.via);
      await expect(home.names).toHaveText(tc.expected);
    });
  }

  for (const p of display.prices) {
    test(`${p.id} [${p.type}] giá ${p.price} hiển thị "${p.expected}"`, async ({ page, request }) => {
      await request.post(`${API}/products`, { data: { name: p.name, price: p.price, category_id: 1 } });
      const home = new HomePage(page);
      await home.open();
      await expect(home.card(p.name)).toContainText(p.expected);
    });
  }

  for (const x of display.xss) {
    test(`${x.id} [${x.type}] từ khóa HTML hiển thị an toàn: ${x.keyword}`, async ({ page }) => {
      const dialogs = collectDialogs(page);
      const home = new HomePage(page);
      await home.open();
      await home.search(x.keyword);
      await expect(page.locator(x.forbiddenSelector)).toHaveCount(0);
      expect(dialogs).toHaveLength(0);
    });
  }
});
