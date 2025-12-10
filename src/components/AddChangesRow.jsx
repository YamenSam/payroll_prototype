import React from 'react'

const AddChangesRow = ({row, index, onChange, labels = true}) => {
  const handle = (field, value) => onChange(index, field, value);

  return (
    <div className="flex flex-row gap-0 text-center flex-1 w-full">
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
        {labels && <label className="text-xs text-gray-500 pb-1.5">القيمة</label>}
        <input
          type="text"
          value={row.valCol}
          onChange={(e) => onChange(index, "valCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-3 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">التعويض المنحة المبدل عليه</label>}
        <input
          type="text"
          value={row.addCol}
          onChange={(e) => onChange(index, "addCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-3 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">سبب التبديل</label>}
        <select
          value={row.reasonCol}
          onChange={(e) => onChange(index, "reasonCol", e.target.value)}
          className="px-4 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full">
          <option value=""></option>
        </select>
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">من تاريخ</label>}
        <input
          type="date"
          value={row.stDateCol}
          onChange={(e) => onChange(index, "stDateCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-2 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">إلى تاريخ</label>}
        <input
          type="date"
          value={row.enDateCol}
          onChange={(e) => onChange(index, "enDateCol", e.target.value)}
          className="px-3 py-0.5 flex-1 text-sm border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all duration-200 text-center w-full"
        />
      </div>

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">القرار</label>}
        <input
          type="text"
          value={row.decCol}
          onChange={(e) => onChange(index, "decCol", e.target.value)}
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

      <div className="flex flex-col text-center items-center flex-1 w-full">
        {labels && <label className="text-xs text-gray-500 pb-1.5">نفذ</label>}
        <input
          type="checkbox"
          checked={row.execChk}
          onChange={(e) => onChange(index, "execChk", e.target.checked)}
          className="w-5 h-5 mx-3 my-auto flex-1"
        />
      </div>

    </div>
  )
}

export default AddChangesRow