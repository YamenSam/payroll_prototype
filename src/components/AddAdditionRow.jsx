import React from 'react'

const AddAdditionRow = ({ row, index, onChange, labels = true }) => {

  const handle = (field, value) => onChange(index, field, value);

  return (
    <div className="flex flex-row gap-0 text-center flex-1 w-full">
      <div className="flex flex-col text-center items-center flex-3 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">التعويض</label>}
        <input
          type="text"
          value={row.nameCol}
          onChange={(e) => onChange(index, "nameCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">الفروقات</label>}
        <input
          type="text"
          value={row.diffCol}
          onChange={(e) => onChange(index, "diffCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">النسبة</label>}
        <input
          type="text"
          value={row.ratCol}
          onChange={(e) => onChange(index, "ratCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">القرار</label>}
        <input
          type="text"
          value={row.decCol}
          onChange={(e) => onChange(index, "decCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">عدد الأشهر</label>}
        <select
          value={row.monCol}
          onChange={(e) => onChange(index, "monCol", e.target.value)}
          className="px-4 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full">
          <option value=""></option>
        </select>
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

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">رقم القرار</label>}
        <input
          type="text"
          value={row.decNoCol}
          onChange={(e) => onChange(index, "decNoCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">تاريخ القرار</label>}
        <input
          type="date"
          value={row.decDateCol}
          onChange={(e) => onChange(index, "decDateCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">المبلغ</label>}
        <input
          type="text"
          value={row.amountCol}
          onChange={(e) => onChange(index, "amountCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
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

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">إيقاف</label>}
        <input
          type="checkbox"
          checked={row.stopChk}
          onChange={(e) => onChange(index, "stopChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">تاريخ الإيقاف</label>}
        <input
          type="date"
          value={row.stopDateCol}
          onChange={(e) => onChange(index, "stopDateCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">حالي</label>}
        <input
          type="checkbox"
          checked={row.statChk}
          onChange={(e) => onChange(index, "statChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

    </div>
  )
}

export default AddAdditionRow