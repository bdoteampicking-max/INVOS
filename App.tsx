
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import UsersManagement from './components/UsersManagement';
import { StockItem, User, Language } from './types';
import { DEFAULT_ITEMS, DEFAULT_USERS } from './constants';
import { Package } from 'lucide-react';
import { translations } from './i18n';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('app_lang');
    return (saved as Language) || 'en';
  });

  const t = translations[lang];

  const [items, setItems] = useState<StockItem[]>(() => {
    const saved = localStorage.getItem('inventory_items');
    return saved ? JSON.parse(saved) : DEFAULT_ITEMS;
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('inventory_users');
    return saved ? JSON.parse(saved) : DEFAULT_USERS;
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('current_user');
    return saved ? JSON.parse(saved) : DEFAULT_USERS[0];
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(!!currentUser);

  useEffect(() => {
    localStorage.setItem('inventory_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('inventory_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('current_user', JSON.stringify(currentUser));
    localStorage.setItem('app_lang', lang);
  }, [currentUser, lang]);

  const handleAddItem = (newItem: Omit<StockItem, 'id' | 'updatedAt'>) => {
    const item: StockItem = {
      ...newItem,
      id: Math.random().toString(36).substr(2, 9),
      updatedAt: new Date().toISOString()
    };
    setItems(prev => [...prev, item]);
  };

  const handleUpdateItem = (updatedItem: StockItem) => {
    setItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
  };

  const handleStockTransaction = (id: string, vendor: 'kds' | 'labelindo' | 'paperOne', amount: number, type: 'IN' | 'OUT') => {
    setItems(prev => prev.map(item => {
      if (item.id !== id) return item;
      const currentVal = item[vendor];
      const newVal = type === 'IN' ? currentVal + amount : Math.max(0, currentVal - amount);
      return {
        ...item,
        [vendor]: newVal,
        updatedAt: new Date().toISOString()
      };
    }));
  };

  const handleDeleteItem = (id: string) => {
    if (confirm(t.confirmDelete)) {
      setItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleAddUser = (newUser: Omit<User, 'id'>) => {
    const user: User = {
      ...newUser,
      id: Math.random().toString(36).substr(2, 9)
    };
    setUsers(prev => [...prev, user]);
  };

  const handleDeleteUser = (id: string) => {
    if (users.length <= 1) {
      alert(lang === 'id' ? "Tidak bisa menghapus pengguna terakhir." : "Cannot delete the last user.");
      return;
    }
    if (confirm(lang === 'id' ? "Hapus pengguna ini?" : "Delete this user?")) {
      setUsers(prev => prev.filter(user => user.id !== id));
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsLoggedIn(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUser(users[0]);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-indigo-950 flex items-center justify-center p-6">
        <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 space-y-8">
          <div className="flex flex-col items-center gap-4">
             <div className="bg-indigo-600 p-4 rounded-3xl shadow-xl shadow-indigo-200">
               <Package className="text-white w-10 h-10" />
             </div>
             <div className="text-center">
               <h1 className="text-3xl font-black text-slate-900 tracking-tight">{t.welcome}</h1>
               <p className="text-slate-500 mt-2 font-medium">{t.loginSub}</p>
             </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Username</label>
              <input type="text" defaultValue="admin" className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 outline-none" placeholder="Username" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
              <input type="password" defaultValue="password" className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 outline-none" placeholder="••••••••" />
            </div>
            <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-100 transition-all active:scale-[0.97]">
              {t.signIn}
            </button>
          </form>

          <div className="flex justify-center gap-2">
             <button onClick={() => setLang('en')} className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${lang === 'en' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>EN</button>
             <button onClick={() => setLang('id')} className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${lang === 'id' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>ID</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      lang={lang}
      setLang={setLang}
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      currentUser={currentUser}
      onLogout={handleLogout}
    >
      {activeTab === 'dashboard' && <Dashboard lang={lang} items={items} />}
      {activeTab === 'stock' && (
        <Inventory 
          lang={lang}
          items={items} 
          onAdd={handleAddItem} 
          onUpdate={handleUpdateItem} 
          onDelete={handleDeleteItem}
          onTransaction={handleStockTransaction}
        />
      )}
      {activeTab === 'users' && (
        <UsersManagement 
          lang={lang}
          users={users} 
          onAdd={handleAddUser} 
          onDelete={handleDeleteUser} 
        />
      )}
    </Layout>
  );
};

export default App;
