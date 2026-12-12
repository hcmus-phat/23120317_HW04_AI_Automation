import { Page, Locator } from '@playwright/test';
import { WEB } from '../helpers/sut';

/** Page object – trang Hồ sơ / Lịch sử đơn hàng của user (FR-10, FR-11). */
export class ProfilePage {
  readonly table: Locator;

  constructor(readonly page: Page) {
    this.table = page.getByRole('table');
  }

  /** Mở /profile và chờ API my-orders trả về (thay cho waitForTimeout cố định của v1). */
  async open() {
    const loaded = this.page.waitForResponse((r) => r.url().includes('/api/orders/my-orders'));
    await this.page.goto(WEB + '/profile');
    await loaded;
  }

  /** Dòng của đơn: ô đầu tiên khớp CHÍNH XÁC "#id" (v1 dùng hasText → "#1" khớp nhầm "#10", "#11"). */
  row(orderId: number): Locator {
    return this.table.getByRole('row').filter({ has: this.page.getByRole('cell', { name: `#${orderId}`, exact: true }) });
  }

  status(orderId: number) {
    return this.row(orderId).getByRole('cell').nth(3);
  }

  cancelButton(orderId: number) {
    return this.row(orderId).getByRole('button', { name: 'Hủy đơn' });
  }
}
