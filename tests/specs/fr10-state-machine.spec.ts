import { test, expect } from '@playwright/test';
import { ProfilePage } from '../pages/ProfilePage';
import { AdminOrdersPage } from '../pages/AdminOrdersPage';
import {
  resetDb, login, ADMIN_ACC, USER_ACC, createOrderAt, getStatus, setStatus, userCancel,
  useWebToken, collectDialogs, Status,
} from '../helpers/sut';
import data from '../data/fr10-state-machine.json';

test.describe('FR-10 Order State Machine', () => {
  let adminToken: string;
  let userToken: string;

  test.beforeEach(async ({ request }) => {
    resetDb();
    adminToken = await login(request, ADMIN_ACC);
    userToken = await login(request, USER_ACC);
  });

  for (const tc of data.cancelButtonByState) {
    test(`${tc.id} [${tc.type}] đơn "${tc.state}" – nút Hủy đơn ${tc.cancelVisible ? 'hiển thị' : 'không hiển thị'}`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      await useWebToken(page, userToken);
      const profile = new ProfilePage(page);
      await profile.open();
      await expect(profile.row(id)).toContainText(data.labels[tc.state as Status]);
      if (tc.cancelVisible) await expect(profile.cancelButton(id)).toBeVisible();
      else await expect(profile.cancelButton(id)).toHaveCount(0);
    });
  }

  for (const tc of data.userCancelViaUi) {
    test(`${tc.id} [${tc.type}] user hủy đơn "${tc.state}" trên web`, async ({ page, request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.state as Status);
      const dialogs = collectDialogs(page);
      await useWebToken(page, userToken);
      const profile = new ProfilePage(page);
      await profile.open();
      await profile.cancelButton(id).click();
      expect(dialogs[0]).toBe(tc.alert);
      expect(await getStatus(request, id)).toBe(tc.final);
    });
  }

  test(`${data.adminPathViaUi.id} [${data.adminPathViaUi.type}] admin đi hết luồng pending → delivered trên giao diện`, async ({ page, request }) => {
    const id = await createOrderAt(request, userToken, adminToken, 'pending');
    const admin = new AdminOrdersPage(page);
    await admin.login();
    await admin.openOrdersTab();
    for (const step of data.adminPathViaUi.steps) {
      await admin.click(id, step.button);
      expect(await getStatus(request, id)).toBe(step.to);
    }
  });

  test(`${data.staleCancel.id} [${data.staleCancel.type}] trang Hồ sơ cũ: đơn đã giao xong thì bấm Hủy phải báo lỗi`, async ({ page, request }) => {
    const id = await createOrderAt(request, userToken, adminToken, 'pending');
    const dialogs = collectDialogs(page);
    await useWebToken(page, userToken);
    const profile = new ProfilePage(page);
    await profile.open();
    for (const s of ['confirmed', 'shipping', data.staleCancel.moveTo]) await setStatus(request, adminToken, id, s);
    await profile.cancelButton(id).click();
    expect(dialogs[0]).toContain(data.staleCancel.alertContains);
    expect(await getStatus(request, id)).toBe(data.staleCancel.final);
  });

  for (const tc of data.invalidTransitions) {
    test(`${tc.id} [${tc.type}] ${tc.actor}: ${tc.from} → ${tc.to} phải bị từ chối`, async ({ request }) => {
      const id = await createOrderAt(request, userToken, adminToken, tc.from as Status);
      let res;
      if (tc.actor === 'admin') res = await setStatus(request, adminToken, id, tc.to);
      else if (tc.actor === 'user-cancel') res = await userCancel(request, userToken, id);
      else res = await setStatus(request, userToken, id, tc.to);
      expect(res.status()).toBe(400);
      expect(await getStatus(request, id)).toBe(tc.from);
    });
  }
});
