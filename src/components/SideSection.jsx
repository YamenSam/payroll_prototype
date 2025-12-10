import { useState } from "react";
import { ChevronDown, ChevronLeft } from "lucide-react";

const SideSection = () => {
  const [openCalc, setOpenCalc] = useState(false);
  const [openConfirm, setOpenConfirm] = useState(false);

  return (

    <aside
      className="min-w-[200px] sticky top-17 h-[calc(100vh-5rem)] bg-white border border-gray-200 rounded-xl p-3"
    >
      <div className="mt-6 space-y-4 px-1" dir="rtl">

        {/* Calculate Section */}
        <div className="border-r border-gray-300">
          <a href='/' className="w-full flex justify-between items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            تفاصيل الرواتب</a>
        </div>

        <div className="border-r border-gray-300">
          <a href='payslips' className="w-full flex justify-between items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
            قسائم الراتب</a>
        </div>

        <div className="border-r border-gray-300">
          <button
            onClick={() => setOpenCalc(!openCalc)}
            className="w-full flex justify-between items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <span>حساب الرواتب</span>
            {openCalc ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>

          {openCalc && (
            <div className="px-3 py-2 space-y-1 text-sm">
              <button className="w-full text-right py-1.5 hover:bg-gray-100 rounded">
                حساب الكل
              </button>
              <button className="w-full text-right py-1.5 hover:bg-gray-100 rounded">
                حساب جزء
              </button>
            </div>
          )}
        </div>

        {/* Confirm Section */}
        <div className="border-r border-gray-300">
          <button
            onClick={() => setOpenConfirm(!openConfirm)}
            className="w-full flex justify-between items-center px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <span>تثبيت الرواتب</span>
            {openConfirm ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>

          {openConfirm && (
            <div className="px-3 py-2 space-y-1 text-sm">
              <button className="w-full text-right py-1.5 hover:bg-gray-100 rounded">
                تثبيت الكل
              </button>
              <button className="w-full text-right py-1.5 hover:bg-gray-100 rounded">
                تثبيت جزء
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default SideSection;