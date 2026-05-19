import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const stats = {
    totalMembers: 150,
    activeMembers: 135,
    suspendedMembers: 15,
    pending: 23000,
  };

  const alerts = [
    { id: 1, text: 'العضو أحمد محمد متأخر 3 أشهر', type: 'danger' },
    { id: 2, text: 'محاولة دخول برمز منتهي - وحدة B-12', type: 'warning' },
    { id: 3, text: 'تم تحصيل 95% من مستحقات الشهر', type: 'success' },
  ];

  const menuLinks = [
    { to: '/admin/members', icon: '👥', label: 'الأعضاء والوحدات', color: 'border-blue-200 hover:border-blue-400' },
    { to: '/admin/expenses-config', icon: '⚙️', label: 'بنود المصروفات', color: 'border-purple-200 hover:border-purple-400' },
    { to: '/admin/payments', icon: '💵', label: 'تسجيل المدفوعات', color: 'border-emerald-200 hover:border-emerald-400' },
    { to: '/admin/reports', icon: '📈', label: 'التقارير', color: 'border-amber-200 hover:border-amber-400' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">📊 لوحة التحكم</h1>

      {/* إحصائيات */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-sm">إجمالي الأعضاء</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalMembers}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-sm">فعالين</p>
          <p className="text-3xl font-bold text-emerald-600 mt-2">{stats.activeMembers}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-sm">موقوفين</p>
          <p className="text-3xl font-bold text-rose-500 mt-2">{stats.suspendedMembers}</p>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
          <p className="text-gray-400 text-sm">المتأخرات</p>
          <p className="text-3xl font-bold text-amber-600 mt-2">{stats.pending.toLocaleString()} ج.م</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* روابط سريعة */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4">⚡ وصول سريع</h3>
          <div className="grid grid-cols-2 gap-3">
            {menuLinks.map((link, i) => (
              <Link key={i} to={link.to} className={`bg-white border-2 ${link.color} rounded-2xl p-5 transition-all duration-300 hover:shadow-md`}>
                <span className="text-3xl block mb-2">{link.icon}</span>
                <p className="font-bold text-gray-700">{link.label}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* تنبيهات */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4">🔔 تنبيهات</h3>
          <div className="space-y-3">
            {alerts.map(a => (
              <div key={a.id} className={`p-3 rounded-xl text-sm border-r-4 ${
                a.type === 'danger' ? 'bg-rose-50 border-rose-400 text-rose-700' :
                a.type === 'warning' ? 'bg-amber-50 border-amber-400 text-amber-700' :
                'bg-emerald-50 border-emerald-400 text-emerald-700'
              }`}>
                {a.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;