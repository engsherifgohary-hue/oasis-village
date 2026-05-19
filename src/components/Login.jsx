import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('الرجاء إدخال البريد وكلمة المرور');
      return;
    }
    setLoading(true);
    try {
      const user = await login(email, password);
      toast.success(`👋 مرحباً بك، ${user.name}`);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'security') navigate('/security');
      else navigate('/member');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* خلفية متحركة */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-300 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-fadeIn">
        {/* لوجو */}
<div className="text-center mb-8">
 <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl mb-4 shadow-2xl">
  <svg width="48" height="48" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* مبنى رئيسي */}
    <rect x="20" y="28" width="40" height="44" rx="2" fill="white" opacity="0.95"/>
    {/* شبابيك */}
    <rect x="26" y="34" width="8" height="8" rx="1" fill="#059669"/>
    <rect x="46" y="34" width="8" height="8" rx="1" fill="#059669"/>
    <rect x="26" y="48" width="8" height="8" rx="1" fill="#059669"/>
    <rect x="46" y="48" width="8" height="8" rx="1" fill="#059669"/>
    {/* باب */}
    <rect x="33" y="56" width="14" height="16" rx="2" fill="#059669"/>
    {/* سقف مثلث */}
    <polygon points="40,8 12,28 68,28" fill="white" opacity="0.9"/>
    {/* نجمة فوق */}
    <text x="40" y="22" textAnchor="middle" fontSize="10" fill="#059669" fontWeight="bold">★</text>
  </svg>
</div>
  <h1 className="text-3xl font-black text-white mb-2">قرية الإعلاميين</h1>
  <p className="text-emerald-200 text-lg">El-Elamyeen Village</p>
  <div className="mt-3 inline-block bg-white/10 backdrop-blur-sm rounded-full px-4 py-1">
    <p className="text-gray-300 text-sm">نظام الإدارة المتكامل</p>
  </div>
</div>
        {/* بطاقة تسجيل الدخول */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 card-hover">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">تسجيل الدخول</h2>
            <p className="text-gray-500 text-sm mt-1">أدخل بياناتك للوصول إلى لوحة التحكم</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 mb-2 font-medium">📧 البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-right outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all"
                placeholder="أدخل بريدك الإلكتروني"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2 font-medium">🔒 كلمة المرور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-2 border-gray-200 rounded-2xl px-4 py-4 text-right outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 transition-all"
                placeholder="أدخل كلمة المرور"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full gradient-emerald text-white py-4 rounded-2xl font-bold text-lg hover:opacity-90 transition-all transform hover:scale-[1.02] disabled:opacity-50 shadow-lg"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  جاري الدخول...
                </span>
              ) : (
                '🚀 دخول'
              )}
            </button>
          </form>

          {/* بيانات تجريبية */}
          <div className="mt-6 p-5 bg-gradient-to-r from-gray-50 to-emerald-50 rounded-2xl border border-emerald-100">
            <p className="font-bold text-gray-700 mb-3 text-center">🔑 بيانات تجريبية</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between bg-white rounded-xl p-2 px-3">
                <span className="text-gray-500">admin@village.com / 123456</span>
                <span>👑 مدير</span>
              </div>
              <div className="flex justify-between bg-white rounded-xl p-2 px-3">
                <span className="text-gray-500">member@village.com / 123456</span>
                <span>👤 عضو</span>
              </div>
              <div className="flex justify-between bg-white rounded-xl p-2 px-3">
                <span className="text-gray-500">security@village.com / 123456</span>
                <span>🛡️ أمن</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-400 text-sm mt-6">© 2024 واحة - قرية الإعلاميين. جميع الحقوق محفوظة.</p>
      </div>
    </div>
  );
};

export default Login;