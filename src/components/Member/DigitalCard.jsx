import React, { useRef } from 'react';
import { useAuth } from '../../AuthContext';
import { QRCodeSVG } from 'qrcode.react';
import toast from 'react-hot-toast';

const DigitalCard = () => {
  const { user } = useAuth();
  const cardRef = useRef(null);

  const handleDownload = () => {
    toast.success('جاري تحميل البطاقة...');
  };

  const today = new Date().toLocaleDateString('ar-EG');
  const expiryDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('ar-EG');

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 text-right">بطاقة العضوية الرقمية</h1>

      <div ref={cardRef} className="bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-800 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <span className="text-3xl">🏝️</span>
          <div className="text-left">
            <p className="text-emerald-300 text-sm">El-Elamyeen Village</p>
            <p className="font-bold text-xl">واحة</p>
          </div>
        </div>

        <div className="bg-white/10 rounded-xl p-4 mb-4 text-right">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold">{user?.name}</span>
            <span className="text-emerald-200 text-sm">الاسم</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold">{user?.unitNumber || 'A-25'}</span>
            <span className="text-emerald-200 text-sm">رقم الوحدة</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold">{user?.membershipNumber || 'ELM-2024-001'}</span>
            <span className="text-emerald-200 text-sm">رقم العضوية</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">فعال</span>
            <span className="text-emerald-200 text-sm">الحالة</span>
          </div>
        </div>

        <div className="flex justify-center mb-3">
          <div className="bg-white p-3 rounded-xl">
            <QRCodeSVG value={`MEMBER:${user?.id}:${user?.membershipNumber}`} size={140} level="M" />
          </div>
        </div>

        <div className="flex justify-between text-xs text-emerald-200">
          <span>صالح حتى: {expiryDate}</span>
          <span>تاريخ الإصدار: {today}</span>
        </div>
      </div>

      <button onClick={handleDownload} className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition">
        تحميل البطاقة
      </button>
    </div>
  );
};

export default DigitalCard;