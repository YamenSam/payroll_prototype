import React from 'react'

const AddDeductionDetails = ({ row, index, onChange, labels = true }) => {

  const handle = (field, value) => onChange(index, field, value);

  return (
    <div className="flex flex-row gap-0 text-center flex-1 w-full">
      
      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">الدفعة</label>}
        <input
          type="text"
          value={row.instalValCol}
          onChange={(e) => onChange(index, "instalValCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">الشهر</label>}
        <input
          type="text"
          value={row.monCol}
          onChange={(e) => onChange(index, "monCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">السنة</label>}
        <input
          type="text"
          value={row.yearCol}
          onChange={(e) => onChange(index, "yearCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">تاريخ الاحتساب</label>}
        <input
          type="date"
          value={row.calcDateCol}
          onChange={(e) => onChange(index, "calcDateCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">الإضبارة</label>}
        <input
          type="text"
          value={row.fileCol}
          onChange={(e) => onChange(index, "fileCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      

    </div>
  )
}

export default AddDeductionDetails