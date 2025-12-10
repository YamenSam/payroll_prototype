import React from 'react'

const AddDeductionPayslipRow = ({ row, index, onChange, labels = true }) => {
  const handle = (field, value) => onChange(index, field, value);

  return (
    <div className="flex flex-row gap-0 text-center flex-3 w-full">
      <div className="flex flex-col text-center items-center flex-3 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">اسم الحسمية</label>}
        <input
          type="text"
          value={row.nameCol}
          onChange={(e) => onChange(index, "nameCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">الرصيد</label>}
        <input
          type="text"
          value={row.creditCol}
          onChange={(e) => onChange(index, "creditCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">المبلغ</label>}
        <input
          type="text"
          value={row.amountCol}
          onChange={(e) => onChange(index, "amountCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">يعرض</label>}
        <input
          type="checkbox"
          checked={row.showChk}
          onChange={(e) => onChange(index, "showChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">الاحتساب</label>}
        <input
          type="text"
          value={row.calcCol}
          onChange={(e) => onChange(index, "calcCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

    </div>
  )
}

export default AddDeductionPayslipRow