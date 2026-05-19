import React from 'react';
import { useAuth } from '../../AuthContext';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';

const MemberDashboard = () => {
  const { user } = useAuth();

  const quickActions = [
    { to: '/member/expenses', icon: '💰', title: 'المصروفات', desc: 'كشف حساب مفصل' },
    { to: '/member/visitors', icon: '👥', title: 'الزوار', desc: 'إضافة وإدارة' },
    { to: '/member/card', icon: '💳', title: 'البطاقة', desc: 'بطاقتي الرقمية' },
  ];

  const transactions = [
    { id: 1, desc: 'رسم صيانة مارس', date: '2024-03-01', amount: -500 },
    { id: 2, desc: 'سداد نقدي', date: '2024-02-28', amount: 2000 },
    { id: 3, desc: 'اشتراك النادي', date: '2024-01-10', amount: -750 },
  ];

  const balance = -1500;

  return (
    <div className="space-y-6">
      {/* بطاقة الترحيب */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-400 text-sm mb-1">مرحباً بعودتك</p>
            <h1 className="text-2xl font-bold text-gray-800 mb-1">{user?.name}</h1>
            <p className="text-gray-400 text-sm">وحدة {user?.unitNumber}</p>
          </div>
          <div className="text-right bg-gray-50 rounded-2xl p-5">
            <p className="text-gray-400 text-xs mb-1">الرصيد الحالي</p>
            <p className={`text-2xl font-bold ${balance >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
              {balance.toLocaleString()} ج.م
            </p>
            <p className="text-xs text-gray-400 mt-1">{balance >= 0 ? 'دائن' : 'مدين'}</p>
          </div>
        </div>
      </div>

      {/* إجراءات سريعة */}
      <div className="grid grid-cols-3 gap-4">
        {quickActions.map((action, i) => (
          <Link key={i} to={action.to} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-emerald-200 transition-all duration-300">
            <span className="text-3xl block mb-3">{action.icon}</span>
            <h3 className="font-bold text-gray-700">{action.title}</h3>
            <p className="text-sm text-gray-400">{action.desc}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* QR Code */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <span>📱</span> رمز الدخول
          </h3>
          <div className="bg-gray-50 rounded-2xl p-6 text-center">
            <QRCodeSVG value={`MEMBER:${user?.id}:${user?.membershipNumber}:${Date.now()}`} size={140} level="H" />
            <p className="text-xs text-gray-400 mt-4">صالح حتى نهاية اليوم</p>
          </div>
        </div>

        {/* آخر المعاملات */}
        <div className="lg:col-span-3 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
            <span>💳</span> آخر المعاملات
          </h3>
          <div className="space-y-2">
            {transactions.map(t => (
              <div key={t.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${t.amount > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-500'}`}>
                    <span className="text-sm">{t.amount > 0 ? '↓' : '↑'}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700 text-sm">{t.desc}</p>
                    <p className="text-xs text-gray-400">{t.date}</p>
                  </div>
                </div>
                <span className={`font-bold text-sm ${t.amount > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                  {t.amount > 0 ? '+' : ''}{t.amount.toLocaleString()} ج.م
                </span>
              </div>
            ))}
          </div>
          <Link to="/member/expenses" className="block text-center text-emerald-600 font-medium text-sm mt-4 hover:text-emerald-700">
            عرض كل المعاملات ←
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;