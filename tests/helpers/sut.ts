import { execSync } from 'node:child_process';
import path from 'node:path';
import { APIRequestContext, Page, expect, test } from '@playwright/test';

export const API = 'http://localhost:3000/api';
export const WEB = 'http://localhost:5173';
export const ADMIN = 'http://localhost:5174';

export const ADMIN_ACC = { email: 'admin@eshop.com', password: 'Admin123!' };
export const USER_ACC = { email: 'test@eshop.com', password: 'Test1234!' };

const BACKEND_DIR = path.resolve(__dirname, '../../eshop-sut/backend');

/** Reset DB về dữ liệu mẫu (5 SP, 2 user, 0 đơn) bằng script của SUT. */
export function resetDb() {
  execSync('node database.js', { cwd: BACKEND_DIR, stdio: 'ignore' });
}

/** Ghi chú test dựa trên giả định (fail = quan sát, không tự động kết luận bug). */
export function markObservation(reason: string) {
  test.info().annotations.push({ type: 'observation', description: reason });
}

/** Gắn mã bug (GitHub issue) vào test để HTML report hiển thị liên kết. */
export function linkBug(id: string) {
  test.info().annotations.push({ type: 'bug', description: id });
}

export const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

export async function login(request: APIRequestContext, acc: { email: string; password: string }) {
  const res = await request.post(`${API}/login`, { data: acc });
  expect(res.ok(), `precondition: login ${acc.email}`).toBeTruthy();
  return (await res.json()).token as string;
}

export async function register(request: APIRequestContext, acc: { name: string; email: string; password: string }) {
  const res = await request.post(`${API}/register`, { data: acc });
  expect(res.ok(), `precondition: register ${acc.email}`).toBeTruthy();
}

export async function createProduct(request: APIRequestContext, p: { name: string; price: unknown }) {
  const res = await request.post(`${API}/products`, {
    data: { description: 'hw04', imageUrl: 'https://placehold.co/300x300/png?text=HW04', category_id: 1, ...p },
  });
  expect(res.ok(), `precondition: create product ${p.name}`).toBeTruthy();
  return (await res.json()).id as number;
}

export async function deleteProduct(request: APIRequestContext, id: number) {
  const res = await request.delete(`${API}/products/${id}`);
  expect(res.ok(), `precondition: delete product ${id}`).toBeTruthy();
}

// ---------- Orders ----------
export type Status = 'pending' | 'confirmed' | 'shipping' | 'delivered' | 'canceled';

export async function checkout(request: APIRequestContext, token: string, body: Record<string, unknown>) {
  const res = await request.post(`${API}/checkout`, { headers: auth(token), data: body });
  expect(res.ok(), 'precondition: checkout').toBeTruthy();
  return (await res.json()).orderId as number;
}

export function setStatus(request: APIRequestContext, token: string, id: number | string, status: unknown) {
  return request.put(`${API}/admin/orders/${id}/status`, { headers: auth(token), data: { status } });
}

export function userCancel(request: APIRequestContext, token: string, id: number) {
  return request.put(`${API}/orders/${id}/cancel`, { headers: auth(token), data: {} });
}

export async function getStatus(request: APIRequestContext, id: number) {
  const res = await request.get(`${API}/orders/${id}`);
  expect(res.ok(), `GET order ${id}`).toBeTruthy();
  return (await res.json()).status as string;
}

/** Đường hợp lệ từ pending tới trạng thái đích (theo sơ đồ FR-10). */
const PATH: Record<Status, Status[]> = {
  pending: [],
  confirmed: ['confirmed'],
  shipping: ['confirmed', 'shipping'],
  delivered: ['confirmed', 'shipping', 'delivered'],
  canceled: ['canceled'],
};

/** Tạo đơn (của user) rồi đưa về trạng thái đích qua API admin – dùng làm precondition. */
export async function createOrderAt(
  request: APIRequestContext,
  userToken: string,
  adminToken: string,
  target: Status,
  body: Record<string, unknown> = { total_amount: 100000, shipping_address: '1 Le Loi' },
) {
  const id = await checkout(request, userToken, body);
  for (const s of PATH[target]) {
    const r = await setStatus(request, adminToken, id, s);
    expect(r.ok(), `precondition: move order ${id} to ${s}`).toBeTruthy();
  }
  expect(await getStatus(request, id)).toBe(target);
  return id;
}

// ---------- UI ----------
export async function useWebToken(page: Page, token: string) {
  await page.addInitScript((t) => localStorage.setItem('token', t), token);
}

export async function useAdminToken(page: Page, token: string) {
  await page.addInitScript((t) => localStorage.setItem('adminToken', t), token);
}

/** Thu thập mọi dialog (alert/confirm) và tự đóng để test không bị treo. */
export function collectDialogs(page: Page) {
  const messages: string[] = [];
  page.on('dialog', async (d) => {
    messages.push(d.message());
    await d.accept();
  });
  return messages;
}

/** Chuẩn hóa khoảng trắng (NBSP, narrow NBSP) để so sánh chuỗi tiền giữa các trình duyệt. */
export const norm = (s: string | null) => (s ?? '').replace(/[  ]/g, ' ').replace(/\s+/g, ' ').trim();
