import React from 'react'

const PayslipGenInfo = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-6 mb-6 flex items-center gap-6">
      <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
        <img
          src="/profile.png"
          alt="Profile"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 flex gap-4 items-center">
        <div className="flex flex-col text-right flex-1">
          <label className="text-sm text-gray-500 pb-1.5">الرقم الذاتي</label>
          <input
            type="text"
            className="px-4 py-2 border border-gray-300 rounded-l shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
          />
        </div>

        <div className="flex flex-col text-right flex-3">
          <label className="text-sm text-gray-500 pb-1.5">الاسم الثلاثي</label>
          <input
            type="text"
            className="px-4 py-2 border border-gray-300 rounded-l shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
          />
        </div>

        <div className="flex flex-col text-right flex-1">
          <label className="text-sm text-gray-500 pb-1.5">السنة</label>
          <input
            type="text"
            className="px-4 py-2 border border-gray-300 rounded-l shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
          />
        </div>
        <div className="flex flex-col text-right flex-1">
          <label className="text-sm text-gray-500 pb-1.5">الشهر</label>
          <input
            type="text"
            className="px-4 py-2 border border-gray-300 rounded-l shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
          />
        </div>
      </div>
    </div>
  )
}

export default PayslipGenInfo