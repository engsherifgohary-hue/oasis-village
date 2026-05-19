import React, { useState } from 'react';
import { useAuth } from '../../AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const SecurityGate = () => {
  const [scanResult, setScanResult] = useState(null);
  const [accessLog, setAccessLog] = useState([]);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const simulateScan = (type) => {
    let result;
    if (type === 'active') {
      result = { type: 'member', name: 'أحمد محمد', unitNumber: 'A-25', status: 'active', timestamp: new Date().toISOString() };
      toast.success('✅ مسموح بالدخول');
    } else if (type === 'suspended') {
      result = { type: 'member', name: 'عضو موقوف', unitNumber: 'B-12', status: 'suspended', timestamp: new Date().toISOString() };
      toast.error('⛔ ممنوع الدخول - متأخرات مالية');
    } else {
      result = { type: 'visitor', name: 'خالد عبدالله', hostName: 'أحمد محمد', hostUnit: 'A-25', status: 'valid', timestamp: new Date().toISOString() };
      toast.success('👤 زائر - مسموح بالدخول');
    }
    setScanResult(result);
    setAccessLog(prev => [result, ...prev].slice(0, 20));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">🚪 بوابة الأمن - قرية الإعلاميين</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-sm">{user?.name}</span>
          <button onClick={handleLogout} className="bg-red-600/20 text-red-400 px-4 py-2 rounded-xl hover:bg-red-600/30 transition">خروج</button>
        </div>
      </header>

      <div className="p-4 max-w-2xl mx-auto space-y-6">
        <div className="bg-gray-800 rounded-2xl p-6 text-center">
          <h2 className="text-lg font-bold mb-4">محاكاة مسح QR Code</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            <button onClick={() => simulateScan('active')} className="bg-green-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-700 transition">
              عضو فعال
            </button>
            <button onClick={() => simulateScan('suspended')} className="bg-red-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-red-700 transition">
              عضو موقوف
            </button>
            <button onClick={() => simulateScan('visitor')} className="bg-blue-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-blue-700 transition">
              زائر
            </button>
          </div>
        </div>

        {scanResult && (
          <div className={`rounded-2xl p-6 text-center ${scanResult.status === 'active' || scanResult.status === 'valid' ? 'bg-green-900/50 border-2 border-green-500' : 'bg-red-900/50 border-2 border-red-500'}`}>
            {scanResult.status === 'active' && (
              <>
                <p className="text-5xl mb-3">✅</p>
                <h2 className="text-2xl font-bold text-green-400 mb-4">مسموح بالدخول</h2>
                <p className="text-xl font-bold">{scanResult.name}</p>
                <p className="text-gray-300">وحدة: {scanResult.unitNumber}</p>
              </>
            )}
            {scanResult.status === 'suspended' && (
              <>
                <p className="text-5xl mb-3">⛔</p>
                <h2 className="text-2xl font-bold text-red-400 mb-4">ممنوع الدخول</h2>
                <p className="text-xl font-bold">{scanResult.name}</p>
                <p className="text-red-300 mt-2">عضوية موقوفة - متأخرات مالية</p>
              </>
            )}
            {scanResult.type === 'visitor' && (
              <>
                <p className="text-5xl mb-3">👤</p>
                <h2 className="text-2xl font-bold text-green-400 mb-4">زائر - مسموح بالدخول</h2>
                <p className="text-xl font-bold">{scanResult.name}</p>
                <p className="text-gray-300">ضيف: {scanResult.hostName}</p>
                <p className="text-gray-400">وحدة: {scanResult.hostUnit}</p>
              </>
            )}
            <button onClick={() => setScanResult(null)} className="mt-4 bg-white/20 text-white px-6 py-3 rounded-xl hover:bg-white/30 transition">مسح آخر</button>
          </div>
        )}

        <div className="bg-gray-800 rounded-2xl p-4">
          <h3 className="font-bold text-lg mb-3">آخر عمليات الدخول</h3>
          {accessLog.length === 0 ? (
            <p className="text-gray-500 text-center py-4">لا يوجد سجل</p>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {accessLog.map((log, i) => (
                <div key={i} className="bg-gray-700/50 rounded-xl p-3 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{log.name}</p>
                    <p className="text-sm text-gray-400">{log.type === 'member' ? 'عضو' : 'زائر'}{log.unitNumber && ` - وحدة ${log.unitNumber}`}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${log.status === 'active' || log.status === 'valid' ? 'bg-green-600/30 text-green-400' : 'bg-red-600/30 text-red-400'}`}>
                    {log.status === 'active' || log.status === 'valid' ? 'مسموح' : 'مرفوض'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SecurityGate;