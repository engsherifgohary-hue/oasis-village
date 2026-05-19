import React from 'react';
import toast from 'react-hot-toast';

const Reports = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800 text-right">التقارير والإحصائيات</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-right">تقرير الإيرادات الشهرية</h3>
          <div className="space-y-3">
            {[
              { month: 'يناير 2024', amount: 45000 },
              { month: 'فبراير 2024', amount: 48000 },
              { month: 'مارس 2024', amount: 52000 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 rounded-xl p-4">
                <span className="font-bold text-green-600">{item.amount.toLocaleString()} ج.م</span>
                <span className="text-gray-600">{item.month}</span>
              </div>
            ))}
          </div>
          <button onClick={() => toast.success('جاري تحميل التقرير')} className="mt-4 w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition">
            تحميل تقرير PDF
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-right">أكثر الوحدات تأخراً</h3>
          <div className="space-y-3">
            {[
              { name: 'محمود خالد', unit: 'C-05', due: 3500 },
              { name: 'أحمد محمد', unit: 'A-25', due: 1500 },
              { name: 'عمرو سامي', unit: 'D-18', due: 800 },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-red-50 rounded-xl p-4">
                <span className="font-bold text-red-600">{item.due.toLocaleString()} ج.م</span>
                <div className="text-right">
                  <span className="text-gray-800">{item.name}</span>
                  <p className="text-sm text-gray-500">وحدة {item.unit}</p>
                </div>
              </div>
            ))}
          </div>
          <button onClick={() => toast.success('جاري إرسال إشعارات')} className="mt-4 w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-red-700 transition">
            إرسال إشعارات جماعية
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-right">إحصائيات الزوار</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-blue-600">45</p>
              <p className="text-sm text-gray-600">زائر هذا الشهر</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-green-600">12</p>
              <p className="text-sm text-gray-600">متوسط أسبوعي</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-purple-600">A-25</p>
              <p className="text-sm text-gray-600">أكثر وحدة زيارة</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-orange-600">الجمعة</p>
              <p className="text-sm text-gray-600">يوم الذروة</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 text-right">طرق الدفع</h3>
          <div className="space-y-3">
            {[
              { method: 'نقدي', percent: 45, color: 'bg-green-500' },
              { method: 'فودافون كاش', percent: 30, color: 'bg-yellow-500' },
              { method: 'تحويل بنكي', percent: 20, color: 'bg-blue-500' },
              { method: 'بطاقة ائتمان', percent: 5, color: 'bg-purple-500' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{item.percent}%</span>
                  <span className="text-gray-800">{item.method}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className={`h-3 rounded-full ${item.color}`} style={{ width: `${item.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;