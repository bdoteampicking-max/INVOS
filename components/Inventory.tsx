
import React, { useState } from 'react';
import { StockItem, Category, Language } from '../types';
import { CATEGORY_COLORS } from '../constants';
import { 
  Edit2, 
  Trash2, 
  Plus, 
  ArrowUpDown, 
  Filter, 
  RefreshCw,
  ArrowUpRight,
  ArrowDownLeft,
  X,
  PackagePlus,
  PackageMinus
} from 'lucide-react';
import { translations } from '../i18n';

interface InventoryProps {
  items: StockItem[];
  lang: Language;
  onAdd: (item: Omit<StockItem, 'id' | 'updatedAt'>) => void;
  onUpdate: (item: StockItem) => void;
  onDelete: (id: string) => void;
  onTransaction: (id: string, vendor: 'kds' | 'labelindo' | 'paperOne', amount: number, type: 'IN' | 'OUT') => void;
}

const Inventory: React.FC<InventoryProps> = ({ items, lang, onAdd, onUpdate, onDelete, onTransaction }) => {
  const t = translations[lang];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StockItem | null>(null);
  const [transactionItem, setTransactionItem] = useState<StockItem | null>(null);
  const [transactionType, setTransactionType] = useState<'IN' | 'OUT'>('IN');
  
  const [formData, setFormData] = useState<Omit<StockItem, 'id' | 'updatedAt'>>({
    name: '',
    category: 'Red',
    kds: 0,
    labelindo: 0,
    paperOne: 0,
    unit: 'PCS'
  });

  const [transactionData, setTransactionData] = useState<{
    vendor: 'kds' | 'labelindo' | 'paperOne';
    amount: number;
  }>({
    vendor: 'kds',
    amount: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
      onUpdate({ ...editingItem, ...formData, updatedAt: new Date().toISOString() });
    } else {
      onAdd(formData);
    }
    closeModal();
  };

  const handleTransactionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (transactionItem && transactionData.amount > 0) {
      onTransaction(transactionItem.id, transactionData.vendor, transactionData.amount, transactionType);
    }
    closeTransactionModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({ name: '', category: 'Red', kds: 0, labelindo: 0, paperOne: 0, unit: 'PCS' });
  };

  const closeTransactionModal = () => {
    setIsTransactionModalOpen(false);
    setTransactionItem(null);
    setTransactionData({ vendor: 'kds', amount: 0 });
  };

  const openEdit = (item: StockItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      kds: item.kds,
      labelindo: item.labelindo,
      paperOne: item.paperOne,
      unit: item.unit
    });
    setIsModalOpen(true);
  };

  const openTransaction = (item: StockItem, type: 'IN' | 'OUT') => {
    setTransactionItem(item);
    setTransactionType(type);
    setIsTransactionModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t.inventory}</h1>
          <p className="text-slate-500">{lang === 'id' ? 'Kelola barang dan level stok Anda' : 'Manage your items and stock levels'}</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 border border-slate-200 rounded-lg hover:bg-white text-slate-600 transition-colors">
            <RefreshCw size={20} />
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 flex items-center gap-2 transition-all active:scale-95"
          >
            <Plus size={20} />
            {t.addItem}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
             <button className="flex items-center gap-2 text-sm font-medium text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
               <Filter size={14} /> Filter
             </button>
             <button className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600 whitespace-nowrap">
               {t.allStocks}
             </button>
          </div>
          <div className="text-sm text-slate-400 font-medium">
             {items.length} {lang === 'id' ? 'barang terdaftar' : 'items listed'}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2">{t.itemName} <ArrowUpDown size={12} /></div>
                </th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">KDS</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Labelindo</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Paper One</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">{lang === 'id' ? 'Kontrol Keluar/Masuk' : 'In/Out Control'}</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">{t.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-10 rounded-full ${CATEGORY_COLORS[item.category]}`}></div>
                      <div>
                        <p className="font-bold text-slate-900 uppercase">{item.name}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{t.updated} {new Date(item.updatedAt).toLocaleTimeString()}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-md font-bold text-sm ${item.kds > 0 ? 'bg-indigo-50 text-indigo-700' : 'text-slate-300'}`}>
                      {item.kds > 0 ? `${item.kds} ${item.unit}` : '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-md font-bold text-sm ${item.labelindo > 0 ? 'bg-amber-50 text-amber-700' : 'text-slate-300'}`}>
                      {item.labelindo > 0 ? `${item.labelindo} ${item.unit}` : '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 rounded-md font-bold text-sm ${item.paperOne > 0 ? 'bg-emerald-50 text-emerald-700' : 'text-slate-300'}`}>
                      {item.paperOne > 0 ? `${item.paperOne} ${item.unit}` : '-'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => openTransaction(item, 'IN')} className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg transition-all flex items-center gap-1 text-[10px] font-black uppercase">
                        <ArrowUpRight size={14} /> {lang === 'id' ? 'Masuk' : 'In'}
                      </button>
                      <button onClick={() => openTransaction(item, 'OUT')} className="p-1.5 bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-lg transition-all flex items-center gap-1 text-[10px] font-black uppercase">
                        <ArrowDownLeft size={14} /> {lang === 'id' ? 'Keluar' : 'Out'}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEdit(item)} className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => onDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Item Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="text-xl font-bold text-slate-900">{editingItem ? t.editItem : t.addItem}</h3>
              <button onClick={closeModal} className="p-2 text-slate-400 hover:bg-slate-200 rounded-full transition-colors"><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 space-y-2">
                  <label className="text-sm font-semibold text-slate-700">{t.itemName}</label>
                  <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">{t.category}</label>
                  <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value as Category})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none">
                    <option value="Red">Red</option><option value="Yellow">Yellow</option><option value="Blue">Blue</option><option value="Grey">Grey</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">{t.unit}</label>
                  <select value={formData.unit} onChange={(e) => setFormData({...formData, unit: e.target.value as 'PCS' | 'BOX'})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none">
                    <option value="PCS">PCS</option><option value="BOX">BOX</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={closeModal} className="flex-1 px-6 py-3.5 rounded-xl border border-slate-200 font-bold text-slate-600">{t.cancel}</button>
                <button type="submit" className="flex-1 px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-bold">{t.submit}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transaction Modal */}
      {isTransactionModalOpen && transactionItem && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
            <div className={`px-8 py-6 border-b border-slate-100 flex justify-between items-center ${transactionType === 'IN' ? 'bg-emerald-50/50' : 'bg-rose-50/50'}`}>
               <h3 className="text-xl font-bold text-slate-900">{transactionType === 'IN' ? t.stockIn : t.stockOut}</h3>
               <button onClick={closeTransactionModal} className="p-2 text-slate-400 hover:bg-slate-200 rounded-full"><X size={20} /></button>
            </div>
            <form onSubmit={handleTransactionSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <label className="text-sm font-semibold text-slate-700">{t.stockPile}</label>
                <div className="grid grid-cols-3 gap-2">
                  {['kds', 'labelindo', 'paperOne'].map((v) => (
                    <button key={v} type="button" onClick={() => setTransactionData({...transactionData, vendor: v as any})} className={`py-2 px-1 rounded-lg text-[10px] font-bold uppercase transition-all border-2 ${transactionData.vendor === v ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-100 text-slate-400'}`}>
                      {v === 'paperOne' ? 'Paper One' : v}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">{t.qty}</label>
                  <input type="number" min="1" required value={transactionData.amount || ''} onChange={(e) => setTransactionData({...transactionData, amount: parseInt(e.target.value) || 0})} className="w-full px-4 py-4 rounded-xl border-2 border-slate-100 outline-none text-2xl font-bold" />
                </div>
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{t.currentStock}</p>
                    <p className="text-lg font-bold text-slate-500">{transactionItem[transactionData.vendor]} {transactionItem.unit}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{t.resultStock}</p>
                    <p className={`text-lg font-black ${transactionType === 'IN' ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {transactionType === 'IN' ? transactionItem[transactionData.vendor] + transactionData.amount : Math.max(0, transactionItem[transactionData.vendor] - transactionData.amount)} {transactionItem.unit}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex gap-4">
                <button type="button" onClick={closeTransactionModal} className="flex-1 px-6 py-3.5 rounded-xl border border-slate-200 font-bold">{t.cancel}</button>
                <button type="submit" className={`flex-1 px-6 py-3.5 rounded-xl text-white font-bold shadow-lg ${transactionType === 'IN' ? 'bg-emerald-600' : 'bg-rose-600'}`}>
                  {transactionType === 'IN' ? t.submitReceipt : t.confirmUsage}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;
