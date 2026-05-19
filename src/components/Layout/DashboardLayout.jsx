import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../AuthContext';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const memberMenu = [
    { path: '/member', icon: '📊', label: 'لوحة المعلومات' },
    { path: '/member/card', icon: '💳', label: 'بطاقتي الرقمية' },
    { path: '/member/expenses', icon: '💰', label: 'المصروفات' },
    { path: '/member/visitors', icon: '👥', label: 'إدارة الزوار' },
  ];

  const adminMenu = [
    { path: '/admin', icon: '📊', label: 'لوحة التحكم' },
    { path: '/admin/members', icon: '👥', label: 'الأعضاء والوحدات' },
    { path: '/admin/expenses-config', icon: '⚙️', label: 'بنود المصروفات' },
    { path: '/admin/payments', icon: '💵', label: 'تسجيل المدفوعات' },
    { path: '/admin/reports', icon: '📈', label: 'التقارير' },
  ];

  const menuItems = role === 'admin' ? adminMenu : memberMenu;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 right-0 z-50 w-72 bg-white shadow-2xl transform transition-transform duration-300 lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-10 h-10 gradient-emerald rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">🎬</span>
              </div>
              <div>
                <h2 className="font-black text-gray-800 text-lg">قرية الإعلاميين</h2>
                <p className="text-gray-400 text-xs">El-Elamyeen Village</p>
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="p-4 mx-4 mt-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                {user?.name?.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">{user?.name}</p>
                <p className="text-emerald-600 text-xs">
                  {role === 'admin' ? '👑 مدير النظام' : `🏠 وحدة ${user?.unitNumber}`}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <p className="text-xs text-gray-400 font-bold mb-3 px-3">القائمة الرئيسية</p>
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-200' 
                    : 'text-gray-600 hover:bg-gray-100'
                  }
                `}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition font-medium"
            >
              <span className="text-xl">🚪</span>
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main Content */}
      <main className="flex-1 min-h-screen">
        {/* Top Bar */}
        <header className="bg-white shadow-sm sticky top-0 z-30 border-b">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16">
            <button className="lg:hidden text-gray-600 p-2 hover:bg-gray-100 rounded-xl" onClick={() => setSidebarOpen(true)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                {new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
            </div>
          </div>
        </header>
        <div className="p-4 lg:p-8 animate-fadeIn">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;