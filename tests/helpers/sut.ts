import { execSync } from 'node:child_process';
import path from 'node:path';
import { APIRequestContext, Page, expect } from '@playwright/test';

export const API = 'http://localhost:3000/api';
export const WEB = 'http://localhost:5173';
export const ADMIN = 'http://localhost:5174';

export const ADMIN_ACC = { email: 'admin@eshop.com', password: 'Admin123!' };
export const USER_ACC = { email: 'test@eshop.com', password: 'Test1234!' };

const BACKEND_DIR = path.resolve(__dirname, '../../eshop-sut/backend');

/** Reset DB về dữ liệu mẫu bằng script của SUT. */
export function resetDb() {
  execSync('node database.js', { cwd: BACKEND_DIR, stdio: 'ignore' });
}

export const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

export async function login(request: APIRequestContext, acc: { email: string; password: string }) {
  const res = await request.post(`${API}/login`, { data: acc });
  return (await res.json()).token as string;
}

export async function checkout(request: APIRequestContext, token: string, body: Record<string, unknown>) {
  const res = await request.post(`${API}/checkout`, { headers: auth(token), data: body });
  return (await res.json()).orderId as number;
}

export async function setStatus(request: APIRequestContext, token: string, id: number, status: string) {
  return request.put(`${API}/admin/orders/${id}/status`, { headers: auth(token), data: { status } });
}

export async function getStatus(request: APIRequestContext, id: number) {
  const res = await request.get(`${API}/orders/${id}`);
  return (await res.json()).status as string;
}

export async function useWebToken(page: Page, token: string) {
  await page.addInitScript((t) => localStorage.setItem('token', t), token);
}

export function collectDialogs(page: Page) {
  const messages: string[] = [];
  page.on('dialog', (d) => {
    messages.push(d.message());
    d.accept();
  });
  return messages;
}
