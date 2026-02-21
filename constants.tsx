
import { StockItem, User, Category } from './types';

export const DEFAULT_ITEMS: StockItem[] = [
  { id: '1', name: 'BIG RED', category: 'Red', kds: 54, labelindo: 8, paperOne: 0, unit: 'PCS', updatedAt: '2026-02-17T14:58:00' },
  { id: '2', name: 'SMALL RED', category: 'Red', kds: 30, labelindo: 0, paperOne: 0, unit: 'PCS', updatedAt: '2026-02-17T14:58:00' },
  { id: '3', name: 'BIG YELLOW', category: 'Yellow', kds: 31, labelindo: 0, paperOne: 0, unit: 'PCS', updatedAt: '2026-02-17T14:58:00' },
  { id: '4', name: 'SMALL YELLOW', category: 'Yellow', kds: 0, labelindo: 9, paperOne: 0, unit: 'PCS', updatedAt: '2026-02-17T14:58:00' },
  { id: '5', name: 'TONER BIG', category: 'Blue', kds: 12, labelindo: 3, paperOne: 0, unit: 'PCS', updatedAt: '2026-02-17T14:58:00' },
  { id: '6', name: 'TONER SMALL', category: 'Blue', kds: 3, labelindo: 5, paperOne: 0, unit: 'PCS', updatedAt: '2026-02-17T14:58:00' },
  { id: '7', name: 'HVS (A4)', category: 'Grey', kds: 0, labelindo: 0, paperOne: 25, unit: 'BOX', updatedAt: '2026-02-17T14:58:00' },
];

export const DEFAULT_USERS: User[] = [
  { id: 'u1', username: 'admin', role: 'Admin', email: 'admin@inventory.com' },
  { id: 'u2', username: 'staff1', role: 'Staff', email: 'staff@inventory.com' },
];

export const CATEGORY_COLORS: Record<Category, string> = {
  Red: 'bg-red-600',
  Yellow: 'bg-yellow-400',
  Blue: 'bg-blue-700',
  Grey: 'bg-gray-600',
};
