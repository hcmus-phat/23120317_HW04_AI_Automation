import { Page, Locator, Response } from '@playwright/test';
import { WEB } from '../helpers/sut';

const isProductsCall = (r: Response) => r.url().includes('/api/products') && r.request().method() === 'GET';

/** Page object – trang chủ web (FR-05). */
export class HomePage {
  readonly main: Locator;
  readonly input: Locator;
  readonly searchBtn: Locator;
  readonly cards: Locator;
  readonly names: Locator;
  readonly echo: Locator;

  constructor(readonly page: Page) {
    this.main = page.getByRole('main');
    this.input = page.getByPlaceholder('Tìm kiếm...');
    this.searchBtn = page.getByRole('button', { name: 'Tìm', exact: true });
    // Thẻ sản phẩm = khối chứa trực tiếp tiêu đề <h2> (không phụ thuộc class Tailwind như ".grid > div").
    this.cards = this.main.locator('div:has(> h2)');
    this.names = this.main.getByRole('heading', { level: 2 });
    this.echo = this.main.getByText('Kết quả tìm kiếm cho:');
  }

  /** Mở trang chủ và CHỜ response /api/products đầu tiên (thay cho waitForTimeout). */
  async open() {
    const loaded = this.page.waitForResponse(isProductsCall);
    await this.page.goto(WEB + '/');
    await loaded;
  }

  /** Nhập + gửi tìm kiếm; trả về giá trị tham số `search` mà server thực sự nhận. */
  async search(keyword: string, via: 'button' | 'enter' = 'button') {
    await this.input.fill(keyword);
    const resp = this.page.waitForResponse(isProductsCall);
    if (via === 'enter') await this.input.press('Enter');
    else await this.searchBtn.click();
    const r = await resp;
    return new URL(r.url()).searchParams.get('search');
  }

  card(name: string) {
    return this.cards.filter({ has: this.page.getByRole('heading', { level: 2, name, exact: true }) });
  }

  /** Empty state theo FR-05/FR-24: thông báo thân thiện khi không có sản phẩm. */
  emptyState() {
    return this.main.getByText(/(không tìm thấy|không có|chưa có).*(sản phẩm|kết quả)/i);
  }
}
