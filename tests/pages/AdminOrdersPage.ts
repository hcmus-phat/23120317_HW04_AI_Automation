import { Page } from '@playwright/test';
import { ADMIN, ADMIN_ACC } from '../helpers/sut';

/** Page object – Web Admin, tab Đơn hàng (FR-18, dùng lại ở FR-10). */
export class AdminOrdersPage {
  constructor(readonly page: Page) {}

  async login(acc = ADMIN_ACC) {
    await this.page.goto(ADMIN);
    await this.page.fill('input[placeholder="Email"]', acc.email);
    await this.page.fill('input[placeholder="Password"]', acc.password);
    await this.page.click('button');
  }

  async openOrdersTab() {
    await this.page.click('text=Đơn hàng');
  }

  row(orderId: number) {
    return this.page.locator('tr', { hasText: `#${orderId}` });
  }

  async click(orderId: number, button: string) {
    await this.row(orderId).locator(`button:has-text("${button}")`).click();
    await this.page.waitForTimeout(1000);
  }
}
