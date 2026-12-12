import { test, expect } from '@playwright/test';
import { AdminOrdersPage } from '../pages/AdminOrdersPage';
import {
  resetDb, login, register, ADMIN_ACC, USER_ACC, createOrderAt, checkout, getStatus, collectDialogs, Status,
} from '../helpers/sut';
import data from '../data/fr18-admin-orders.json';

test.describe('FR-18 Quản lý đơn hàng (Admin)', () => {
  let adminToken: string;
  let userToken: string;

  test.beforeEach(async ({ request }) => {
    resetDb();
    adminToken = await login(request, ADMIN_ACC);
    userToken = await login(request, USER_ACC);
  });

  test(`${data.listing.id} admin xem đơn của tất cả user`, async ({ page, request }) => {
    await register(request, data.users.second);
    const user2Token = await login(request, data.users.second);
    const ids: number[] = [];
    for (const o of data.listing.orders) {
      const token = o.owner === 'test' ? userToken : user2Token;
      ids.push(await createOrderAt(request, token, adminToken, o.state as Status, { total_amount: o.total_amount, shipping_address: o.shipping_address }));
    }
    const admin = new AdminOrdersPage(page);
    await admin.gotoOrders();
    await expect(admin.rows()).toHaveCount(2);
    for (const [i, o] of data.listing.orders.entries()) {
      await expect(admin.row(ids[i])).toContainText(o.userName);
      await expect(admin.row(ids[i])).toContainText(o.total);
    }
  });

  for (const tc of data.buttonsByState) {
    test(`${tc.id} đơn ${tc.state} có nút ${tc.buttons.join(', ') || '(không)'}`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      await expect(admin.actionButtons(id)).toHaveText(tc.buttons);
    });
  }

  for (const tc of data.actions) {
    test(`${tc.id} bấm ${tc.button} ở đơn ${tc.state}`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      await admin.act(id, tc.button);
      await expect(admin.cell(id, 'status')).toHaveText(tc.label);
    });
  }

  for (const tc of data.money) {
    test(`${tc.id} tổng tiền ${tc.amount}`, async ({ page, request }) => {
      const id = await checkout(request, userToken, { total_amount: tc.amount });
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      await expect(admin.cell(id, 'total')).toHaveText(tc.expected);
    });
  }

  for (const tc of data.addresses) {
    test(`${tc.id} địa chỉ ${tc.address}`, async ({ page, request }) => {
      const dialogs = collectDialogs(page);
      const id = await checkout(request, userToken, { total_amount: 100000, shipping_address: tc.address });
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      await expect(admin.cell(id, 'address')).toHaveText(tc.expectedText);
      expect(dialogs).toHaveLength(0);
    });
  }

  test(`${data.access.nonAdminLogin.id} user thường đăng nhập admin bị từ chối`, async ({ page }) => {
    const dialogs = collectDialogs(page);
    const admin = new AdminOrdersPage(page);
    await admin.login(USER_ACC);
    expect(dialogs[0]).toBe(data.access.nonAdminLogin.alert);
  });

  test(`${data.staleAction.id} admin thao tác trên đơn user vừa hủy`, async ({ page, request }) => {
    const id = await createOrderAt(request, userToken, adminToken, 'pending');
    const dialogs = collectDialogs(page);
    const admin = new AdminOrdersPage(page);
    await admin.gotoOrders();
    await request.put(`http://localhost:3000/api/orders/${id}/cancel`, { headers: { Authorization: `Bearer ${userToken}` } });
    await admin.act(id, data.staleAction.button);
    expect(dialogs[0]).toContain(data.staleAction.alertPrefix);
    expect(await getStatus(request, id)).toBe('canceled');
  });
});
