import { Page, Locator } from '@playwright/test';
import { WEB } from '../helpers/sut';

/** Page object – trang chủ web (FR-05). */
export class HomePage {
  readonly input: Locator;
  readonly searchBtn: Locator;
  readonly cards: Locator;
  readonly names: Locator;
  readonly echo: Locator;

  constructor(readonly page: Page) {
    this.input = page.getByPlaceholder('Tìm kiếm...');
    this.searchBtn = page.getByRole('button', { name: 'Tìm' });
    this.cards = page.locator('.grid > div');
    this.names = page.locator('.grid h2');
    this.echo = page.getByText('Kết quả tìm kiếm cho:');
  }

  async open() {
    await this.page.goto(WEB + '/');
  }

  async search(keyword: string, via: string = 'button') {
    await this.input.fill(keyword);
    if (via === 'enter') await this.input.press('Enter');
    else await this.searchBtn.click();
    await this.page.waitForTimeout(500);
  }

  card(name: string) {
    return this.cards.filter({ hasText: name });
  }
}
