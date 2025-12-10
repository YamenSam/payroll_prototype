import React from 'react'

const AddAdditionPayslipRow = ({ row, index, onChange, labels = true }) => {

  const handle = (field, value) => onChange(index, field, value);

  return (
    <div className="flex flex-row gap-0 text-center flex-4 w-full">
      <div className="flex flex-col text-center items-center flex-3 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">البيان</label>}
        <input
          type="text"
          value={row.descCol}
          onChange={(e) => onChange(index, "descCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-xs border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">المبلغ المقرر</label>}
        <input
          type="text"
          value={row.amountCol}
          onChange={(e) => onChange(index, "amountCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-xs border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">تبديلات</label>}
        <input
          type="text"
          value={row.excCol}
          onChange={(e) => onChange(index, "excCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-xs border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">المستحق</label>}
        <input
          type="text"
          value={row.totAmountCol}
          onChange={(e) => onChange(index, "totAmountCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-xs border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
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
        {labels && <label className="text-xs text-gray-500 pb-1.5">متوقفة</label>}
        <input
          type="checkbox"
          checked={row.stopChk}
          onChange={(e) => onChange(index, "stopChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-3 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">تاريخ الإيقاف</label>}
        <input
          type="date"
          value={row.stopDateCol}
          onChange={(e) => onChange(index, "stopDateCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-xs border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">X</label>}
        <input
          type="checkbox"
          checked={row.stopAllChk}
          onChange={(e) => onChange(index, "stopAllChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

    </div>
  )
}

export default AddAdditionPayslipRow