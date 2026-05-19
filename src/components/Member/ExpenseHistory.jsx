import React, { useState } from 'react';
import toast from 'react-hot-toast';

const ExpenseHistory = () => {
  const [filter, setFilter] = useState('all');

  const [transactions] = useState([
    { id: 1, date: '2024-03-01', description: 'رسم الصيانة الشهرية - مارس 2024', amount: -500, type: 'debit' },
    { id: 2, date: '2024-02-28', description: 'سداد نقدي - إدارة القرية', amount: 2000, type: 'credit' },
    { id: 3, date: '2024-02-01', description: 'رسم الصيانة الشهرية - فبراير 2024', amount: -500, type: 'debit' },
    { id: 4, date: '2024-01-15', description: 'غرامة مخالفة - إنذار رقم 5', amount: -300, type: 'debit' },
    { id: 5, date: '2024-01-10', description: 'اشتراك النادي الاجتماعي', amount: -750, type: 'debit' },
    { id: 6, date: '2024-01-05', description: 'سداد إلكتروني - فودافون كاش', amount: 1000, type: 'credit' },
  ]);

  const filtered = filter === 'all' ? transactions : filter === 'debit' ? transactions.filter(t => t.type === 'debit') : transactions.filter(t => t.type === 'credit');

  let balance = 0;
  const withBalance = filtered.map(t => { balance += t.amount; return { ...t, balance }; });

  const totalDebit = transactions.filter(t => t.type === 'debit').reduce((s, t) => s + Math.abs(t.amount), 0);
  const totalCredit = transactions.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0);
  const currentBalance = totalCredit - totalDebit;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">💰 سجل المصروفات</h1>

      {/* ملخص */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-sm">المطلوب</p>
          <p className="text-2xl font-bold text-rose-500">{totalDebit.toLocaleString()} ج.م</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-sm">المدفوع</p>
          <p className="text-2xl font-bold text-emerald-600">{totalCredit.toLocaleString()} ج.م</p>
        </div>
        <div className={`bg-white rounded-2xl p-5 shadow-sm text-center border-2 ${currentBalance >= 0 ? 'border-emerald-200' : 'border-rose-200'}`}>
          <p className="text-gray-400 text-sm">الرصيد</p>
          <p className={`text-2xl font-bold ${currentBalance >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
            {currentBalance.toLocaleString()} ج.م
          </p>
        </div>
      </div>

      {/* فلتر وأزرار */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {[{ v: 'all', l: 'الكل' }, { v: 'debit', l: 'مدين' }, { v: 'credit', l: 'دائن' }].map(b => (
            <button key={b.v} onClick={() => setFilter(b.v)} className={`px-5 py-2 rounded-xl text-sm font-medium transition ${filter === b.v ? 'bg-gray-800 text-white' : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'}`}>
              {b.l}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => toast.success('جاري تحميل PDF')} className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm hover:bg-gray-50">PDF</button>
          <button onClick={() => toast.success('جاري تحميل Excel')} className="bg-white border border-gray-200 text-gray-600 px-4 py-2 rounded-xl text-sm hover:bg-gray-50">Excel</button>
        </div>
      </div>

      {/* جدول */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">التاريخ</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">البيان</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">المبلغ</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">الرصيد</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {withBalance.map(t => (
              <tr key={t.id} className="hover:bg-gray-50 transition">
                <td className="px-5 py-4 text-sm text-gray-500">{t.date}</td>
                <td className="px-5 py-4 text-sm text-gray-700">{t.description}</td>
                <td className={`px-5 py-4 text-sm font-bold ${t.type === 'credit' ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {t.type === 'credit' ? '+' : '-'}{Math.abs(t.amount).toLocaleString()} ج.م
                </td>
                <td className={`px-5 py-4 text-sm font-bold ${t.balance >= 0 ? 'text-gray-700' : 'text-rose-500'}`}>
                  {t.balance.toLocaleString()} ج.م
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ExpenseHistory;