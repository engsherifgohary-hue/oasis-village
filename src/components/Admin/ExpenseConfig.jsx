import React, { useState } from 'react';
import toast from 'react-hot-toast';

const ExpenseConfig = () => {
  const [items, setItems] = useState([
    { id: 1, name: 'رسوم الصيانة والأمن', amount: 500, period: 'شهري', required: true, active: true },
    { id: 2, name: 'اشتراك النادي والمسابح', amount: 750, period: 'ربع سنوي', required: false, active: true },
    { id: 3, name: 'وديعة صيانة تأمينية', amount: 5000, period: 'مرة واحدة', required: true, active: true },
    { id: 4, name: 'رسوم النظافة', amount: 200, period: 'شهري', required: true, active: false },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', amount: '', period: 'شهري', required: false });

  const handleAdd = () => {
    if (!form.name || !form.amount) {
      toast.error('الرجاء إدخال اسم البند والمبلغ');
      return;
    }
    setItems([...items, { id: Date.now(), ...form, active: true }]);
    setForm({ name: '', amount: '', period: 'شهري', required: false });
    setShowForm(false);
    toast.success('تم إضافة البند بنجاح');
  };

  const toggleActive = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, active: !item.active } : item));
    toast.success('تم تحديث حالة البند');
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
    toast.success('تم حذف البند');
  };

  const handleGenerate = () => {
    toast.success('تم توليد المصروفات لجميع الأعضاء');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 text-right">بنود المصروفات</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-emerald-600 text-white px-5 py-3 rounded-xl hover:bg-emerald-700 transition">
          + إضافة بند جديد
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-right">بند مصروفات جديد</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1 text-right">اسم البند *</label>
              <input type="text" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" placeholder="مثال: رسوم الصيانة" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1 text-right">المبلغ *</label>
              <input type="number" value={form.amount} onChange={(e) => setForm({...form, amount: e.target.value})} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" placeholder="0 ج.م" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1 text-right">الدورية</label>
              <select value={form.period} onChange={(e) => setForm({...form, period: e.target.value})} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500">
                <option value="شهري">شهري</option>
                <option value="ربع سنوي">ربع سنوي</option>
                <option value="سنوي">سنوي</option>
                <option value="مرة واحدة">مرة واحدة</option>
              </select>
            </div>
            <div className="flex items-center gap-2 pt-6">
              <input type="checkbox" checked={form.required} onChange={(e) => setForm({...form, required: e.target.checked})} className="w-5 h-5 text-emerald-600" />
              <label className="text-sm text-gray-600">إجباري</label>
            </div>
          </div>
          <div className="flex gap-3 mt-4 justify-end">
            <button onClick={handleAdd} className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700">حفظ</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-100 text-gray-600 px-6 py-3 rounded-xl hover:bg-gray-200">إلغاء</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">البند</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">المبلغ</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">الدورية</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">النوع</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">الحالة</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {items.map(item => (
                <tr key={item.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3 font-medium">{item.name}</td>
                  <td className="px-4 py-3 font-bold text-gray-800">{Number(item.amount).toLocaleString()} ج.م</td>
                  <td className="px-4 py-3 text-gray-600">{item.period}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${item.required ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                      {item.required ? 'إجباري' : 'اختياري'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => toggleActive(item.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold ${item.active ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}
                    >
                      {item.active ? 'مفعل' : 'معطل'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 text-sm">حذف</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center">
        <button onClick={handleGenerate} className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition shadow-lg">
          ⚡ توليد المصروفات لجميع الأعضاء
        </button>
        <p className="text-sm text-gray-500 mt-2">سيتم إضافة المصروفات الإجبارية المفعلة على جميع الأعضاء تلقائياً</p>
      </div>
    </div>
  );
};

export default ExpenseConfig;