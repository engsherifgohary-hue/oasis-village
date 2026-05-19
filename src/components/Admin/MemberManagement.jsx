import React, { useState } from 'react';
import toast from 'react-hot-toast';

const MemberManagement = () => {
  const [members] = useState([
    { id: 1, name: 'أحمد محمد', unit: 'A-25', membership: 'ELM-2024-001', phone: '01001234567', status: 'active', balance: -1500 },
    { id: 2, name: 'سارة علي', unit: 'B-12', membership: 'ELM-2024-002', phone: '01007654321', status: 'active', balance: 500 },
    { id: 3, name: 'محمود خالد', unit: 'C-05', membership: 'ELM-2024-003', phone: '01009988776', status: 'suspended', balance: -3500 },
    { id: 4, name: 'نورا حسن', unit: 'A-30', membership: 'ELM-2024-004', phone: '01005544332', status: 'active', balance: 0 },
    { id: 5, name: 'عمرو سامي', unit: 'D-18', membership: 'ELM-2024-005', phone: '01002345678', status: 'active', balance: -800 },
  ]);

  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = members.filter(m => {
    const match = m.name.includes(search) || m.unit.includes(search) || m.phone.includes(search);
    const statusMatch = filterStatus === 'all' || m.status === filterStatus;
    return match && statusMatch;
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">👥 إدارة الأعضاء والوحدات</h1>

      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-xs">الإجمالي</p>
          <p className="text-xl font-bold text-gray-800">{members.length}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-xs">فعالين</p>
          <p className="text-xl font-bold text-emerald-600">{members.filter(m => m.status === 'active').length}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-xs">موقوفين</p>
          <p className="text-xl font-bold text-rose-500">{members.filter(m => m.status === 'suspended').length}</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-xs">مدينين</p>
          <p className="text-xl font-bold text-amber-600">{members.filter(m => m.balance < 0).length}</p>
        </div>
      </div>

      {/* بحث وفلتر */}
      <div className="flex gap-3">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍 بحث بالاسم أو الوحدة أو الهاتف..."
          className="flex-1 bg-white border border-gray-200 rounded-2xl px-5 py-3 text-right outline-none focus:border-gray-400"
        />
        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
          className="bg-white border border-gray-200 rounded-2xl px-5 py-3 outline-none focus:border-gray-400"
        >
          <option value="all">الكل</option>
          <option value="active">فعال</option>
          <option value="suspended">موقوف</option>
        </select>
      </div>

      {/* جدول الأعضاء */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">الاسم</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">الوحدة</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">العضوية</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">الهاتف</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">الرصيد</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">الحالة</th>
              <th className="px-5 py-4 text-sm font-bold text-gray-500">إجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map(m => (
              <tr key={m.id} className="hover:bg-gray-50 transition">
                <td className="px-5 py-4 font-medium text-gray-800">{m.name}</td>
                <td className="px-5 py-4 text-gray-500">{m.unit}</td>
                <td className="px-5 py-4 text-gray-400 text-sm">{m.membership}</td>
                <td className="px-5 py-4 text-gray-500">{m.phone}</td>
                <td className={`px-5 py-4 font-bold ${m.balance >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {m.balance.toLocaleString()} ج.م
                </td>
                <td className="px-5 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${m.status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-500'}`}>
                    {m.status === 'active' ? 'فعال' : 'موقوف'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => toast.success('تم تغيير الحالة')}
                    className={`px-3 py-1 rounded-lg text-xs font-medium ${m.status === 'active' ? 'bg-rose-50 text-rose-500 hover:bg-rose-100' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'}`}
                  >
                    {m.status === 'active' ? 'إيقاف' : 'تفعيل'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MemberManagement;