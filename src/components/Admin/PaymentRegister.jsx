import React, { useState } from 'react';
import toast from 'react-hot-toast';

const PaymentRegister = () => {
  const [payments] = useState([
    { id: 1, memberName: 'أحمد محمد', unit: 'A-25', amount: 2000, method: 'نقدي', date: '2024-03-15', receiver: 'محمد علي' },
    { id: 2, memberName: 'سارة علي', unit: 'B-12', amount: 1500, method: 'فودافون كاش', date: '2024-03-14', receiver: 'أميرة حسن' },
    { id: 3, memberName: 'نورا حسن', unit: 'A-30', amount: 3000, method: 'تحويل بنكي', date: '2024-03-13', receiver: 'محمد علي' },
  ]);

  const [form, setForm] = useState({ member: '', amount: '', method: 'نقدي', note: '' });
  const [showForm, setShowForm] = useState(false);

  const totalToday = payments.reduce((sum, p) => sum + p.amount, 0);

  const handleSubmit = () => {
    if (!form.member || !form.amount) {
      toast.error('الرجاء اختيار العضو وإدخال المبلغ');
      return;
    }
    toast.success('تم تسجيل المدفوعات بنجاح');
    setShowForm(false);
    setForm({ member: '', amount: '', method: 'نقدي', note: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 text-right">تسجيل المدفوعات</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-emerald-600 text-white px-5 py-3 rounded-xl hover:bg-emerald-700 transition">
          + تسجيل دفع جديد
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <p className="text-gray-500 text-sm">إجمالي اليوم</p>
          <p className="text-2xl font-bold text-green-600">{totalToday.toLocaleString()} ج.م</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <p className="text-gray-500 text-sm">عدد العمليات</p>
          <p className="text-2xl font-bold text-blue-600">{payments.length}</p>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm text-center">
          <p className="text-gray-500 text-sm">الشهر الحالي</p>
          <p className="text-2xl font-bold text-purple-600">{totalToday.toLocaleString()} ج.م</p>
        </div>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-right">تسجيل دفع جديد</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1 text-right">العضو *</label>
              <select value={form.member} onChange={(e) => setForm({...form, member: e.target.value})} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500">
                <option value="">اختر العضو</option>
                <option value="1">أحمد محمد - A-25</option>
                <option value="2">سارة علي - B-12</option>
                <option value="3">نورا حسن - A-30</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1 text-right">المبلغ *</label>
              <input type="number" value={form.amount} onChange={(e) => setForm({...form, amount: e.target.value})} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" placeholder="0 ج.م" />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1 text-right">طريقة الدفع</label>
              <select value={form.method} onChange={(e) => setForm({...form, method: e.target.value})} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500">
                <option value="نقدي">نقدي</option>
                <option value="فودافون كاش">فودافون كاش</option>
                <option value="تحويل بنكي">تحويل بنكي</option>
                <option value="بطاقة ائتمان">بطاقة ائتمان</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1 text-right">ملاحظات</label>
              <input type="text" value={form.note} onChange={(e) => setForm({...form, note: e.target.value})} className="w-full border border-gray-300 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" placeholder="ملاحظات" />
            </div>
          </div>
          <div className="flex gap-3 mt-4 justify-end">
            <button onClick={handleSubmit} className="bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700">حفظ</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-100 text-gray-600 px-6 py-3 rounded-xl hover:bg-gray-200">إلغاء</button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <h3 className="font-bold text-gray-800 p-4 border-b text-right">آخر المدفوعات</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">العضو</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">الوحدة</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">المبلغ</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">الطريقة</th>
                <th className="px-4 py-3 text-sm font-bold text-gray-600">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {payments.map(p => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{p.memberName}</td>
                  <td className="px-4 py-3 text-gray-600">{p.unit}</td>
                  <td className="px-4 py-3 font-bold text-green-600">{p.amount.toLocaleString()} ج.م</td>
                  <td className="px-4 py-3 text-gray-600">{p.method}</td>
                  <td className="px-4 py-3 text-gray-600">{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PaymentRegister;