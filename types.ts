
export type Category = 'Red' | 'Yellow' | 'Blue' | 'Grey';
export type Language = 'en' | 'id';

export interface StockItem {
  id: string;
  name: string;
  category: Category;
  kds: number;
  labelindo: number;
  paperOne: number;
  unit: 'PCS' | 'BOX';
  updatedAt: string;
}

export interface User {
  id: string;
  username: string;
  role: 'Admin' | 'Staff';
  email: string;
}

export interface AppState {
  items: StockItem[];
  users: User[];
  currentUser: User | null;
  lastGlobalUpdate: string;
}
