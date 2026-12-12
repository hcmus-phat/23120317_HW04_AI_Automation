import { test, expect } from '@playwright/test';
import { AdminOrdersPage } from '../pages/AdminOrdersPage';
import {
  resetDb, login, register, ADMIN_ACC, USER_ACC, createOrderAt, checkout, getStatus, userCancel,
  collectDialogs, useAdminToken, linkBug, markObservation, norm, Status,
} from '../helpers/sut';
import data from '../data/fr18-admin-orders.json';

const BUGS: Record<string, string> = {
  'FR18-AT06': 'BUG-FR18-01 (đơn Đã hủy có nút "Đánh dấu Đã giao")',
  'FR18-AT17': 'BUG-FR18-02 (Stored XSS ở cột Địa chỉ)',
  'FR18-AT18': 'BUG-FR18-02 (Stored XSS ở cột Địa chỉ)',
  'FR18-AT21': 'BUG-FR18-03 (role chỉ kiểm tra ở client / API admin không kiểm tra role)',
  'FR18-AT22': 'BUG-FR18-04 (định dạng tiền phụ thuộc locale trình duyệt)',
};

test.describe('FR-18 Quản lý đơn hàng (Admin)', () => {
  let adminToken: string;
  let userToken: string;

  test.beforeEach(async ({ request }) => {
    resetDb();
    adminToken = await login(request, ADMIN_ACC);
    userToken = await login(request, USER_ACC);
    const bug = BUGS[test.info().title.split(' ')[0]];
    if (bug) linkBug(bug);
  });

  test(`${data.listing.id} [${data.listing.type}] admin xem đơn của tất cả user: người đặt, tổng tiền, địa chỉ, trạng thái`, async ({ page, request }) => {
    await register(request, data.users.second);
    const user2Token = await login(request, data.users.second);
    const ids: number[] = [];
    for (const o of data.listing.orders) {
      const token = o.owner === 'test' ? userToken : user2Token;
      ids.push(await createOrderAt(request, token, adminToken, o.state as Status, { total_amount: o.total_amount, shipping_address: o.shipping_address }));
    }
    const admin = new AdminOrdersPage(page);
    await admin.gotoOrders();
    await expect(admin.rows()).toHaveCount(data.listing.orders.length);
    // Fix review: v1 dùng toContainText trên cả dòng → "6.000.000 ₫" có thể khớp nhầm cột khác. Kiểm tra theo từng ô.
    for (const [i, o] of data.listing.orders.entries()) {
      await expect.soft(admin.cell(ids[i], 'user')).toHaveText(o.userName);
      await expect.soft(admin.cell(ids[i], 'total')).toHaveText(o.total);
      await expect.soft(admin.cell(ids[i], 'address')).toHaveText(o.shipping_address);
      await expect.soft(admin.cell(ids[i], 'status')).toHaveText(o.label);
    }
  });

  for (const tc of data.buttonsByState) {
    test(`${tc.id} [${tc.type}] đơn "${tc.state}" chỉ có nút hợp lệ: ${tc.buttons.join(', ') || '(không có nút)'}`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      // Fix review: neo vào ô trạng thái trước → toHaveText([]) không còn pass giả khi dòng chưa render.
      await expect(admin.row(id)).toBeVisible();
      await expect(admin.actionButtons(id)).toHaveText(tc.buttons);
    });
  }

  for (const tc of data.actions) {
    test(`${tc.id} [${tc.type}] bấm "${tc.button}" ở đơn "${tc.state}" → "${tc.label}"`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      const put = await admin.act(id, tc.button);
      expect(put.ok(), 'PUT status thành công').toBeTruthy();
      await expect(admin.cell(id, 'status')).toHaveText(tc.label);
      // Fix review: v1 chỉ xem nhãn UI; bổ sung kiểm tra trạng thái lưu ở backend.
      expect(await getStatus(request, id)).toBe(tc.to);
    });
  }

  for (const tc of data.money) {
    test(`${tc.id} [${tc.type}] BVA tổng tiền ${tc.amount} hiển thị "${tc.expected}"`, async ({ page, request }) => {
      const id = await checkout(request, userToken, { total_amount: tc.amount });
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      // Fix review: so sánh sau chuẩn hóa NBSP (WebKit/Firefox có thể chèn khoảng trắng đặc biệt).
      await expect.poll(async () => norm(await admin.cell(id, 'total').textContent())).toBe(tc.expected);
    });
  }

  for (const tc of data.addresses) {
    test(`${tc.id} [${tc.type}] địa chỉ ${JSON.stringify(tc.address)} hiển thị "${tc.expectedText}" (an toàn)`, async ({ page, request }) => {
      const dialogs = collectDialogs(page);
      const body: Record<string, unknown> = { total_amount: 100000 };
      if (tc.address !== null) body.shipping_address = tc.address;
      const id = await checkout(request, userToken, body);
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      await expect.soft(admin.cell(id, 'address')).toHaveText(tc.expectedText);
      if (tc.forbiddenSelector) {
        // Fix review: v1 không dùng forbiddenSelector trong data → không phát hiện phần tử bị chèn.
        await expect.soft(admin.cell(id, 'address').locator(tc.forbiddenSelector)).toHaveCount(0);
      }
      await page.waitForLoadState('networkidle');
      expect(dialogs, 'không có alert do XSS').toEqual([]);
    });
  }

  test(`${data.access.nonAdminLogin.id} [${data.access.nonAdminLogin.type}] user thường đăng nhập Web Admin bị từ chối`, async ({ page }) => {
    const dialogs = collectDialogs(page);
    const admin = new AdminOrdersPage(page);
    await admin.login(USER_ACC);
    // Fix review: v1 đọc dialogs[0] đồng bộ → undefined (race), giống lỗi đã sửa ở FR-10.
    await expect.poll(() => dialogs[0]).toBe(data.access.nonAdminLogin.alert);
    await expect(page.getByPlaceholder('Email')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'EShop Admin' })).toHaveCount(0);
  });

  // Fix review: case có sẵn trong data nhưng v1 không sinh test.
  test(`${data.access.userTokenInjected.id} [${data.access.userTokenInjected.type}] token user đặt vào adminToken không được xem danh sách đơn`, async ({ page, request }) => {
    await createOrderAt(request, userToken, adminToken, 'pending', { total_amount: 100000, shipping_address: 'Bí mật' });
    await useAdminToken(page, userToken);
    await page.goto('http://localhost:5174/');
    await page.waitForLoadState('networkidle');
    // Mong đợi: bị đẩy về form đăng nhập; không thấy dữ liệu đơn hàng.
    await expect(page.getByPlaceholder('Email')).toBeVisible();
  });

  test.describe(() => {
    test.use({ locale: data.englishLocale.locale });
    test(`${data.englishLocale.id} [${data.englishLocale.type}] locale en-US vẫn hiển thị "${data.englishLocale.expected}"`, async ({ page, request }) => {
      const id = await checkout(request, userToken, { total_amount: data.englishLocale.amount });
      const admin = new AdminOrdersPage(page);
      await admin.gotoOrders();
      expect(norm(await admin.cell(id, 'total').textContent())).toBe(data.englishLocale.expected);
    });
  });

  test(`${data.htmlUserName.id} [${data.htmlUserName.type}] tên người đặt chứa HTML hiển thị nguyên văn`, async ({ page, request }) => {
    const h = data.htmlUserName;
    await register(request, h.user);
    const token = await login(request, h.user);
    const id = await checkout(request, token, { total_amount: 100000, shipping_address: 'x' });
    const admin = new AdminOrdersPage(page);
    await admin.gotoOrders();
    await expect(admin.cell(id, 'user')).toHaveText(h.expectedText);
    await expect(admin.cell(id, 'user').locator('i')).toHaveCount(0);
  });

  test(`${data.staleAction.id} [${data.staleAction.type}] danh sách cũ: user đã tự hủy, admin bấm "${data.staleAction.button}" → báo lỗi, đơn hiển thị Đã hủy`, async ({ page, request }) => {
    const id = await createOrderAt(request, userToken, adminToken, 'pending');
    const dialogs = collectDialogs(page);
    const admin = new AdminOrdersPage(page);
    await admin.gotoOrders();
    expect((await userCancel(request, userToken, id)).ok()).toBeTruthy();
    const put = await admin.act(id, data.staleAction.button);
    expect(put.status()).toBe(400);
    await expect.poll(() => dialogs[0] ?? '').toContain(data.staleAction.alertPrefix);
    expect(await getStatus(request, id)).toBe('canceled');
    // Quan sát A-06 (không phải yêu cầu bắt buộc): ghi lại việc giao diện không tự làm mới sau lỗi.
    const shown = norm(await admin.cell(id, 'status').textContent());
    if (shown !== data.staleAction.finalLabel) {
      markObservation(`Sau lỗi, UI vẫn hiển thị "${shown}" thay vì "${data.staleAction.finalLabel}" (không tự làm mới)`);
    }
  });
});
