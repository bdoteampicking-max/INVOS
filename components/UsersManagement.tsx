
import React, { useState } from 'react';
import { User, Language } from '../types';
import { Mail, Shield, Trash2, Plus, UserPlus, X } from 'lucide-react';
import { translations } from '../i18n';

interface UsersManagementProps {
  users: User[];
  lang: Language;
  onAdd: (user: Omit<User, 'id'>) => void;
  onDelete: (id: string) => void;
}

const UsersManagement: React.FC<UsersManagementProps> = ({ users, lang, onAdd, onDelete }) => {
  const t = translations[lang];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<Omit<User, 'id'>>({
    username: '',
    role: 'Staff',
    email: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(formData);
    setIsModalOpen(false);
    setFormData({ username: '', role: 'Staff', email: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{t.userMgmt}</h1>
          <p className="text-slate-500">{lang === 'id' ? 'Konfigurasi akses dan anggota tim' : 'Configure access and team members'}</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-200 flex items-center gap-2">
          <UserPlus size={20} />
          {t.inviteUser}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div key={user.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xl">
                {user.username[0].toUpperCase()}
              </div>
              <div className="flex items-center gap-1">
                <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${user.role === 'Admin' ? 'bg-amber-50 text-amber-600' : 'bg-slate-50 text-slate-500'}`}>
                  {user.role}
                </span>
                <button onClick={() => onDelete(user.id)} className="p-1.5 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">{user.username}</h3>
            <div className="space-y-2 mt-4">
              <div className="flex items-center gap-3 text-slate-500">
                <Mail size={16} className="text-slate-400" />
                <span className="text-sm truncate">{user.email}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden">
             <div className="px-8 py-6 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">{t.inviteUser}</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
             </div>
             <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Username</label>
                  <input type="text" required value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">{t.email}</label>
                  <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">{t.role}</label>
                  <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value as 'Admin' | 'Staff'})} className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none">
                    <option value="Staff">{lang === 'id' ? 'Staf' : 'Staff'}</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>
                <div className="flex gap-4 pt-2">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 px-6 py-3.5 rounded-xl border border-slate-200 font-bold text-slate-600">{t.cancel}</button>
                  <button type="submit" className="flex-1 px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-bold">{lang === 'id' ? 'Buat Akun' : 'Create Account'}</button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManagement;
