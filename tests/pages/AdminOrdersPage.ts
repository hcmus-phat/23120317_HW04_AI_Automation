import { Page, Locator, expect } from '@playwright/test';
import { ADMIN, ADMIN_ACC } from '../helpers/sut';

const isAdminOrders = (url: string) => url.includes('/api/admin/orders');

/** Page object – Web Admin, tab Đơn hàng (FR-18, dùng lại ở FR-10). */
export class AdminOrdersPage {
  readonly table: Locator;

  constructor(readonly page: Page) {
    this.table = page.getByRole('table');
  }

  /** Đăng nhập qua form (v1: page.click('button') – bấm "nút đầu tiên", dễ vỡ khi form đổi). */
  async login(acc = ADMIN_ACC) {
    await this.page.goto(ADMIN);
    await this.page.getByPlaceholder('Email').fill(acc.email);
    await this.page.getByPlaceholder('Password').fill(acc.password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  /** Mở tab Đơn hàng: dùng <li> có text đúng "Đơn hàng" (v1 'text=Đơn hàng' khớp cả "Tổng số đơn hàng"). */
  async openOrdersTab() {
    await this.page.getByRole('listitem').filter({ hasText: /^Đơn hàng$/ }).click();
    await expect(this.page.getByRole('heading', { name: 'Quản lý Đơn hàng' })).toBeVisible();
  }

  /** Đăng nhập admin + mở tab Đơn hàng, chờ /api/admin/orders trả về. */
  async gotoOrders(acc = ADMIN_ACC) {
    const loaded = this.page.waitForResponse((r) => isAdminOrders(r.url()) && r.request().method() === 'GET');
    await this.login(acc);
    await loaded;
    await this.openOrdersTab();
  }

  rows() {
    return this.table.locator('tbody').getByRole('row');
  }

  row(orderId: number): Locator {
    return this.rows().filter({ has: this.page.getByRole('cell', { name: `#${orderId}`, exact: true }) });
  }

  cell(orderId: number, col: 'user' | 'total' | 'address' | 'status' | 'actions') {
    const idx = { user: 1, total: 2, address: 3, status: 4, actions: 5 }[col];
    return this.row(orderId).getByRole('cell').nth(idx);
  }

  actionButtons(orderId: number) {
    return this.cell(orderId, 'actions').getByRole('button');
  }

  /** Bấm nút hành động và chờ PUT status + GET danh sách mới (v1: waitForTimeout(1000)). */
  async act(orderId: number, button: string) {
    const put = this.page.waitForResponse((r) => isAdminOrders(r.url()) && r.request().method() === 'PUT');
    await this.row(orderId).getByRole('button', { name: button, exact: true }).click();
    return put;
  }
}
