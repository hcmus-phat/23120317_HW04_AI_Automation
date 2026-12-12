import { Page } from '@playwright/test';
import { WEB } from '../helpers/sut';

/** Page object – trang Hồ sơ / Lịch sử đơn hàng của user (FR-10, FR-11). */
export class ProfilePage {
  constructor(readonly page: Page) {}

  async open() {
    await this.page.goto(WEB + '/profile');
    await this.page.waitForTimeout(1000);
  }

  row(orderId: number) {
    return this.page.locator('tr', { hasText: `#${orderId}` });
  }

  cancelButton(orderId: number) {
    return this.row(orderId).locator('button');
  }
}
