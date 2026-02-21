
import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  LogOut, 
  Menu, 
  X, 
  Bell,
  Search,
  PlusCircle,
  Globe
} from 'lucide-react';
import { User, Language } from '../types';
import { translations } from '../i18n';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: User | null;
  onLogout: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, currentUser, onLogout, lang, setLang }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const t = translations[lang];

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'stock', label: t.inventory, icon: Package },
    { id: 'users', label: t.users, icon: Users },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Header */}
      <div className="md:hidden bg-indigo-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="bg-white p-1 rounded">
            <Package className="text-indigo-900 w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">StockMaster</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 fixed md:static inset-y-0 left-0 z-40 w-64 
        bg-indigo-900 text-white transition-transform duration-300 ease-in-out
        flex flex-col shadow-2xl
      `}>
        <div className="p-6 hidden md:flex items-center gap-3">
          <div className="bg-white p-1.5 rounded-lg">
            <Package className="text-indigo-900 w-6 h-6" />
          </div>
          <span className="font-bold text-2xl tracking-tight">StockMaster</span>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all
                ${activeTab === item.id 
                  ? 'bg-indigo-700 text-white shadow-lg shadow-indigo-950/20' 
                  : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'}
              `}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-800">
          <div className="flex items-center gap-3 p-3 bg-indigo-950/40 rounded-xl mb-4">
            <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-lg">
              {currentUser?.username[0].toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">{currentUser?.username}</p>
              <p className="text-xs text-indigo-400 truncate">{currentUser?.role}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-300 hover:bg-red-500/10 hover:text-red-400 rounded-xl transition-colors"
          >
            <LogOut size={20} />
            <span className="font-medium">{t.logout}</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="hidden md:flex bg-white h-20 items-center justify-between px-8 border-b border-slate-200 sticky top-0 z-30">
          <div className="flex items-center bg-slate-100 rounded-full px-4 py-2 w-96">
            <Search className="text-slate-400 w-4 h-4 mr-2" />
            <input 
              type="text" 
              placeholder={t.search}
              className="bg-transparent border-none focus:ring-0 text-sm w-full"
            />
          </div>
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center bg-slate-100 rounded-lg p-1 mr-4">
               <button 
                 onClick={() => setLang('en')}
                 className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${lang === 'en' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 EN
               </button>
               <button 
                 onClick={() => setLang('id')}
                 className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${lang === 'id' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400 hover:text-slate-600'}`}
               >
                 ID
               </button>
            </div>

            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button 
               onClick={() => setActiveTab('stock')}
               className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-md shadow-indigo-600/20 flex items-center gap-2"
            >
              <PlusCircle size={18} />
              {t.quickUpdate}
            </button>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;
