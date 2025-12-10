import { Info } from 'lucide-react';
import React from 'react'

const AddDeductionRow = ({ row, index, onChange, showDet, labels = true }) => {

  const handle = (field, value) => onChange(index, field, value);

  return (
    <div className="flex flex-row gap-0 text-center flex-1 w-full">
      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">عرض</label>}
        <button
          onClick={() => showDet(index)}
          className="flex flex-col items-center justify-center py-1 cursor-pointer"
        >
          <Info className="w-5 h-5 text-blue-700" />
        </button>

        {/* <input
          type="checkbox"
          checked={row.det}
          onChange={(e) => onChange(index, "showChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        /> */}
      </div>
      <div className="flex flex-col text-center items-center flex-6 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">الحسمية</label>}
        <input
          type="text"
          value={row.nameCol}
          onChange={(e) => onChange(index, "nameCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300  focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">المبلغ المترتب</label>}
        <input
          type="text"
          value={row.amountCol}
          onChange={(e) => onChange(index, "amountCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300  focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">القسط</label>}
        <input
          type="text"
          value={row.instalCol}
          onChange={(e) => onChange(index, "instalCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300  focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">رقم القرار</label>}
        <input
          type="text"
          value={row.decNoCol}
          onChange={(e) => onChange(index, "decNoCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300  focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-4 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">تاريخ القرار</label>}
        <input
          type="date"
          value={row.decDateCol}
          onChange={(e) => onChange(index, "decDateCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300  focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">تحسم</label>}
        <input
          type="checkbox"
          checked={row.cutChk}
          onChange={(e) => onChange(index, "cutChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">عرض</label>}
        <input
          type="checkbox"
          checked={row.showChk}
          onChange={(e) => onChange(index, "showChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

    </div>
  )
}

export default AddDeductionRow