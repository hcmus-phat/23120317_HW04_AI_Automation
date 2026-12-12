import { test, expect, APIResponse } from '@playwright/test';
import { ProfilePage } from '../pages/ProfilePage';
import { AdminOrdersPage } from '../pages/AdminOrdersPage';
import {
  resetDb, login, ADMIN_ACC, USER_ACC, createOrderAt, getStatus, setStatus, userCancel,
  useWebToken, collectDialogs, linkBug, Status, API,
} from '../helpers/sut';
import data from '../data/fr10-state-machine.json';

const label = (s: string) => data.labels[s as Status];

const BUGS: Record<string, string> = {
  'FR10-AT03': 'BUG-FR10-01 (web hiện nút Hủy cho đơn đang giao)',
  'FR10-AT11': 'BUG-FR10-02 (canceled → delivered được chấp nhận)',
  'FR10-AT16': 'BUG-FR10-03 (user hủy được đơn shipping)',
  'FR10-AT17': 'BUG-FR10-04 (API admin không kiểm tra role)',
};

test.describe('FR-10 Order State Machine', () => {
  let adminToken: string;
  let userToken: string;

  test.beforeEach(async ({ request }) => {
    resetDb();
    adminToken = await login(request, ADMIN_ACC);
    userToken = await login(request, USER_ACC);
    const bug = BUGS[test.info().title.split(' ')[0]];
    if (bug) linkBug(bug);
  });

  for (const tc of data.cancelButtonByState) {
    test(`${tc.id} [${tc.type}] đơn "${tc.state}" – nút Hủy đơn ${tc.cancelVisible ? 'hiển thị' : 'KHÔNG hiển thị'} trên trang Hồ sơ`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      await useWebToken(page, userToken);
      const profile = new ProfilePage(page);
      await profile.open();
      // Neo trước: dòng phải hiển thị đúng nhãn → tránh "toHaveCount(0)" pass giả khi bảng chưa render.
      await expect(profile.status(id)).toHaveText(label(tc.state));
      if (tc.cancelVisible) await expect(profile.cancelButton(id)).toBeEnabled();
      else await expect(profile.cancelButton(id)).toHaveCount(0);
    });
  }

  for (const tc of data.userCancelViaUi) {
    test(`${tc.id} [${tc.type}] user bấm "Hủy đơn" với đơn "${tc.state}" → đơn thành Đã hủy`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      const dialogs = collectDialogs(page);
      await useWebToken(page, userToken);
      const profile = new ProfilePage(page);
      await profile.open();
      await profile.cancelButton(id).click();
      // Fix review: v1 đọc dialogs[0] ngay sau click → undefined vì alert bắn sau khi API trả về (race).
      await expect.poll(() => dialogs[0], { message: 'alert kết quả' }).toBe(tc.alert);
      await expect(profile.status(id)).toHaveText(label(tc.final));
      await expect(profile.cancelButton(id)).toHaveCount(0);
      expect(await getStatus(request, id)).toBe(tc.final);
    });
  }

  test(`${data.adminPathViaUi.id} [${data.adminPathViaUi.type}] admin chuyển pending → confirmed → shipping → delivered trên giao diện, user thấy "Đã giao"`, async ({ page, request, browser }) => {
    const id = await createOrderAt(request, userToken, adminToken, 'pending');
    const admin = new AdminOrdersPage(page);
    await admin.gotoOrders();
    for (const step of data.adminPathViaUi.steps) {
      const put = await admin.act(id, step.button);
      expect(put.status(), `PUT ${step.to}`).toBe(200);
      // Fix review: v1 chỉ kiểm tra DB qua API; bổ sung kiểm tra UI admin cập nhật nhãn.
      await expect(admin.cell(id, 'status')).toHaveText(step.label);
      expect(await getStatus(request, id)).toBe(step.to);
    }
    await expect(admin.actionButtons(id)).toHaveCount(0);
    // Phía user (context riêng): trang Hồ sơ phản ánh trạng thái cuối.
    const userCtx = await browser.newContext({ locale: 'vi-VN' });
    const userPage = await userCtx.newPage();
    await useWebToken(userPage, userToken);
    const profile = new ProfilePage(userPage);
    await profile.open();
    await expect(profile.status(id)).toHaveText(data.adminPathViaUi.userSeesFinal);
    await userCtx.close();
  });

  test(`${data.staleCancel.id} [${data.staleCancel.type}] trang Hồ sơ mở sẵn, đơn đã sang delivered → bấm Hủy phải báo lỗi, trạng thái giữ nguyên`, async ({ page, request }) => {
    const id = await createOrderAt(request, userToken, adminToken, 'pending');
    const dialogs = collectDialogs(page);
    await useWebToken(page, userToken);
    const profile = new ProfilePage(page);
    await profile.open();
    await expect(profile.cancelButton(id)).toBeVisible();
    for (const s of ['confirmed', 'shipping', data.staleCancel.moveTo]) {
      expect((await setStatus(request, adminToken, id, s)).ok()).toBeTruthy();
    }
    await profile.cancelButton(id).click();
    await expect.poll(() => dialogs[0] ?? '').toContain(data.staleCancel.alertContains);
    expect(await getStatus(request, id)).toBe(data.staleCancel.final);
  });

  for (const tc of data.authGuards) {
    test(`${tc.id} [${tc.type}] ${tc.call} với token "${tc.token}" → ${tc.expectStatus}, trạng thái giữ pending`, async ({ request }) => {
      const id = await createOrderAt(request, userToken, adminToken, 'pending');
      const headers: Record<string, string> = tc.token === 'none' ? {} : { Authorization: tc.token };
      const res = tc.call === 'user-cancel'
        ? await request.put(`${API}/orders/${id}/cancel`, { headers, data: {} })
        : await request.put(`${API}/admin/orders/${id}/status`, { headers, data: { status: 'confirmed' } });
      expect(res.status()).toBe(tc.expectStatus);
      expect(await getStatus(request, id)).toBe('pending');
    });
  }

  for (const tc of data.invalidTransitions) {
    test(`${tc.id} [${tc.type}] ${tc.actor}: ${tc.from} → ${tc.to} phải bị từ chối, trạng thái giữ nguyên`, async ({ request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.from as Status);
      let res: APIResponse;
      if (tc.actor === 'admin') res = await setStatus(request, adminToken, id, tc.to);
      else if (tc.actor === 'user-cancel') res = await userCancel(request, userToken, id);
      else res = await setStatus(request, userToken, id, tc.to);
      // Fix review: v1 ép đúng 400; đặc tả chỉ yêu cầu "trả lỗi" → chấp nhận dải 4xx (riêng phân quyền phải 403).
      const [lo, hi] = tc.expectStatus;
      expect(res.status(), `HTTP status trong [${lo}, ${hi}]`).toBeGreaterThanOrEqual(lo);
      expect(res.status()).toBeLessThanOrEqual(hi);
      if (tc.errorPattern) expect(await res.json()).toMatchObject({ error: expect.stringContaining(tc.errorPattern) });
      expect(await getStatus(request, id), 'trạng thái không đổi').toBe(tc.from);
    });
  }
});
