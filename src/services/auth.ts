import { api, isDemo } from './api';
import { AuthResult, User } from '../types/user';
// Real mode: calls your backend. Demo mode: NO password is checked and nothing is secure \u2013 it only previews the logged-in UI.
export const authService = {
  async login(email: string, password: string): Promise<AuthResult> {
    if (!isDemo) return api<AuthResult>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    return { user: { id: 'demo', name: email.split('@')[0] || 'Guest', email, mobile: '', demo: true } };
  },
  async register(data: { name: string; email: string; mobile: string; password: string }): Promise<AuthResult> {
    if (!isDemo) return api<AuthResult>('/auth/register', { method: 'POST', body: JSON.stringify(data) });
    return { user: { id: 'demo', name: data.name, email: data.email, mobile: data.mobile, demo: true } };
  },
  async forgotPassword(email: string): Promise<void> { if (!isDemo) await api('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }); },
  async me(): Promise<User | null> { if (isDemo) return null; try { return (await api<{ user: User }>('/auth/me')).user; } catch { return null; } },
  async logout(): Promise<void> { if (!isDemo) await api('/auth/logout', { method: 'POST' }).catch(() => undefined); }
};
