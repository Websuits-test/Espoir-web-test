import { api, isDemo } from './api';
import { Order, OrderDraft } from '../types/order';

const KEY = 'shcare:orders';
const readLocal = (): Order[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };

// Demo mode (no backend): the order is saved on THIS device only, so you can test the whole flow.
// Real mode: POST /orders to your backend, which should recalculate prices and store the order.
export const orderService = {
  async place(draft: OrderDraft): Promise<Order> {
    if (isDemo) {
      const o: Order = { id: 'SH' + Date.now().toString().slice(-8), placedAt: new Date().toISOString(), status: 'Processing', total: draft.total, items: draft.items, local: true };
      localStorage.setItem(KEY, JSON.stringify([o, ...readLocal()]));
      return o;
    }
    return api<Order>('/orders', { method: 'POST', body: JSON.stringify(draft) });
  },
  async list(): Promise<Order[]> { return isDemo ? readLocal() : api<Order[]>('/orders'); }
};
