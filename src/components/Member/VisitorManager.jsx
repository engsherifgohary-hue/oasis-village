import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';

const VisitorManager = () => {
  const [visitors] = useState([
    { id: 1, name: 'خالد عبدالله', phone: '01001234567', date: '2024-03-20', time: '14:00', status: 'pending' },
    { id: 2, name: 'سارة أحمد', phone: '01007654321', date: '2024-03-18', time: '10:00', status: 'visited' },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '' });
  const [generatedQR, setGeneratedQR] = useState(null);

  const handleAdd = () => {
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast.error('الرجاء ملء جميع الحقول');
      return;
    }
    const qrValue = `VISITOR:${Date.now()}:${form.name}:${form.date}:${form.time}`;
    setGeneratedQR(qrValue);
    setForm({ name: '', phone: '', date: '', time: '' });
    setShowForm(false);
    toast.success('تم إنشاء رمز الدخول');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">👥 إدارة الزوار</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-gray-800 text-white px-5 py-3 rounded-xl text-sm font-medium hover:bg-gray-700 transition">
          + إضافة زائر
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4">بيانات الزائر</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-500 mb-1">الاسم *</label>
              <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" placeholder="اسم الزائر" />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">الهاتف *</label>
              <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" placeholder="01xxxxxxxxx" />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">التاريخ *</label>
              <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" />
            </div>
            <div>
              <label className="block text-sm text-gray-500 mb-1">الوقت *</label>
              <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-right outline-none focus:border-emerald-500" />
            </div>
          </div>
          <div className="flex gap-3 mt-4 justify-end">
            <button onClick={handleAdd} className="bg-gray-800 text-white px-6 py-3 rounded-xl text-sm hover:bg-gray-700">حفظ</button>
            <button onClick={() => setShowForm(false)} className="bg-white border border-gray-200 text-gray-600 px-6 py-3 rounded-xl text-sm hover:bg-gray-50">إلغاء</button>
          </div>
        </div>
      )}

      {generatedQR && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
          <h3 className="font-bold text-gray-700 mb-4">✅ تم إنشاء رمز الدخول</h3>
          <div className="inline-block bg-gray-50 p-4 rounded-2xl">
            <QRCodeSVG value={generatedQR} size={160} level="M" />
          </div>
          <button onClick={() => setGeneratedQR(null)} className="mt-4 bg-gray-800 text-white px-6 py-3 rounded-xl text-sm hover:bg-gray-700">تم</button>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <h3 className="font-bold text-gray-700 p-4 border-b">سجل الزوار</h3>
        {visitors.map(v => (
          <div key={v.id} className="p-4 flex items-center justify-between hover:bg-gray-50 border-b border-gray-50">
            <div>
              <p className="font-medium text-gray-700">{v.name}</p>
              <p className="text-sm text-gray-400">{v.phone} | {v.date} - {v.time}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${v.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
              {v.status === 'pending' ? 'قيد الانتظار' : 'تمت الزيارة'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VisitorManager;