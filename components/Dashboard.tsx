
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { StockItem, Language } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { TrendingUp, Package, AlertTriangle, Users } from 'lucide-react';
import { translations } from '../i18n';

interface DashboardProps {
  items: StockItem[];
  lang: Language;
}

const Dashboard: React.FC<DashboardProps> = ({ items, lang }) => {
  const t = translations[lang];

  const chartData = items.map(item => ({
    name: item.name,
    KDS: item.kds,
    Labelindo: item.labelindo,
    PaperOne: item.paperOne,
  }));

  const categoryData = Object.keys(CATEGORY_COLORS).map(cat => ({
    name: cat,
    value: items.filter(i => i.category === cat).length
  }));

  const COLORS = ['#dc2626', '#facc15', '#1d4ed8', '#4b5563'];

  const stats = [
    { label: t.totalItems, value: items.length, icon: Package, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: t.lowStock, value: items.filter(i => (i.kds + i.labelindo + i.paperOne) < 10).length, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: t.totalStock, value: items.reduce((acc, i) => acc + i.kds + i.labelindo + i.paperOne, 0), icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: t.suppliers, value: 3, icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t.dashboard}</h1>
          <p className="text-slate-500">{lang === 'id' ? 'Tinjauan kinerja inventaris Anda' : 'Overview of your inventory performance'}</p>
        </div>
        <div className="bg-indigo-50 px-4 py-2 rounded-lg border border-indigo-100 flex items-center gap-2">
          <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
          <span className="text-sm font-medium text-indigo-700">{lang === 'id' ? 'Pemantauan Status Langsung' : 'Live Status Tracking'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="text-2xl font-bold mt-1 text-slate-900">{stat.value}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                <stat.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold mb-6 text-slate-900">{t.stockLevels}</h2>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Legend />
                <Bar dataKey="KDS" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Labelindo" fill="#fbbf24" radius={[4, 4, 0, 0]} />
                <Bar dataKey="PaperOne" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col">
          <h2 className="text-lg font-bold mb-6 text-slate-900">{t.categoryDist}</h2>
          <div className="flex-1 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
